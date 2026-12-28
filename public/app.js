var lg=0,Df=1,cg=2;var ea=1,hg=2,oo=3,gs=0,Bn=1,Tt=2,ta=0,lo=1,kl=2,Nf=3,Ff=4,ug=5;var na=100,dg=101,fg=102,pg=103,mg=104,gg=200,xg=201,bg=202,vg=203,Uf=204,Of=205,_g=206,yg=207,Sg=208,Mg=209,wg=210,Tg=211,Ag=212,Eg=213,Rg=214,gh=0,xh=1,bh=2,Wa=3,vh=4,_h=5,yh=6,Sh=7,Bf=0,Cg=1,Pg=2,Ui=0,kf=1,zf=2,Gf=3,zl=4,Vf=5,Hf=6,Wf=7,_f="attached",Ig="detached",qf=300,Vs=301,cr=302,Gl=303,Vl=304,Un=1e3,Ii=1001,qa=1002,Wt=1003,co=1004;var Hl=1005;var mn=1006,jh=1007;var Yn=1008;var pi=1009,Xf=1010,jf=1011,ho=1012,Kh=1013,$i=1014,wn=1015,En=1016,Yh=1017,Jh=1018,ia=1020,Kf=35902,Yf=35899,Jf=1021,Zf=1022,mi=1023,ds=1026,xs=1027,uo=1028,Zh=1029,hr=1030,$h=1031;var Qh=1033,Wl=33776,ql=33777,Xl=33778,jl=33779,eu=35840,tu=35841,nu=35842,iu=35843,su=36196,ru=37492,au=37496,ou=37488,lu=37489,Kl=37490,cu=37491,hu=37808,uu=37809,du=37810,fu=37811,pu=37812,mu=37813,gu=37814,xu=37815,bu=37816,vu=37817,_u=37818,yu=37819,Su=37820,Mu=37821,wu=36492,Tu=36494,Au=36495,Eu=36283,Ru=36284,Yl=36285,Cu=36286,Pu=2200,Jl=2201,Iu=2202,zr=2300,Gr=2301,ph=2302,yf=2303,Br=2400,kr=2401,ol=2402,Lu=2500,Lg=2501,$f=0,Zl=1,fo=2,Dg=3200;var Du=0,Ng=1,Qi="",Ot="srgb",ni="srgb-linear",ll="linear",Dt="srgb";var mh=7680;var Fg=519,Ug=512,Og=513,Bg=514,Qf=515,kg=516,zg=517,ep=518,tp=519,np=35044,ip=35048;var sp="300 es",Li=2e3,Xa=2001;function Ev(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Rv={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Rv.Float16Array=Float16Array);function Cv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ja(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Gg(){let i=ja("canvas");return i.style.display="block",i}var h0={},Ka=null;function cl(...i){let e="THREE."+i.shift();Ka?Ka("log",e,...i):console.log(e,...i)}function Vg(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ze(...i){i=Vg(i);let e="THREE."+i.shift();if(Ka)Ka("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Xe(...i){i=Vg(i);let e="THREE."+i.shift();if(Ka)Ka("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Di(...i){let e=i.join(" ");e in h0||(h0[e]=!0,ze(...i))}function Hg(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Wg={[gh]:gh,[bh]:yh,[vh]:vh,[Wa]:_h,[xh]:xh,[yh]:bh,[Sh]:Sh,[_h]:Wa},Xi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},jn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],u0=1234567,il=Math.PI/180,Vr=180/Math.PI;function es(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(jn[i&255]+jn[i>>8&255]+jn[i>>16&255]+jn[i>>24&255]+"-"+jn[e&255]+jn[e>>8&255]+"-"+jn[e>>16&15|64]+jn[e>>24&255]+"-"+jn[t&63|128]+jn[t>>8&255]+"-"+jn[t>>16&255]+jn[t>>24&255]+jn[n&255]+jn[n>>8&255]+jn[n>>16&255]+jn[n>>24&255]).toLowerCase()}function Ze(i,e,t){return Math.max(e,Math.min(t,i))}function rp(i,e){return(i%e+e)%e}function Pv(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Iv(i,e,t){return i!==e?(t-i)/(e-i):0}function sl(i,e,t){return(1-t)*i+t*e}function Lv(i,e,t,n){return sl(i,e,1-Math.exp(-t*n))}function Dv(i,e=1){return e-Math.abs(rp(i,e*2)-e)}function Nv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Fv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Uv(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Ov(i,e){return i+Math.random()*(e-i)}function Bv(i){return i*(.5-Math.random())}function kv(i){i!==void 0&&(u0=i);let e=u0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function zv(i){return i*il}function Gv(i){return i*Vr}function Vv(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Hv(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function $l(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Wv(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*f,o*h,o*c);break;default:ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Nu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ap(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Nu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function op(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Nu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Jn={DEG2RAD:il,RAD2DEG:Vr,generateUUID:es,clamp:Ze,euclideanModulo:rp,mapLinear:Pv,inverseLerp:Iv,lerp:sl,damp:Lv,pingpong:Dv,smoothstep:Nv,smootherstep:Fv,randInt:Uv,randFloat:Ov,randFloatSpread:Bv,seededRandom:kv,degToRad:zv,radToDeg:Gv,isPowerOfTwo:Vv,ceilPowerOfTwo:Hv,floorPowerOfTwo:$l,setQuaternionFromProperEuler:Wv,normalize:op,denormalize:ap},se=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],p=r[a+2],b=r[a+3];if(u!==b||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*b;m<0&&(d=-d,f=-f,p=-p,b=-b,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),y=Math.sin(v);g=Math.sin(g*v)/y,o=Math.sin(o*v)/y,l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+b*o}else{l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+b*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(d0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(d0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Hd.copy(this).projectOnVector(e),this.sub(Hd)}reflect(e){return this.sub(Hd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Hd=new R,d0=new wt,et=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],b=s[0],m=s[3],g=s[6],v=s[1],y=s[4],_=s[7],w=s[2],S=s[5],x=s[8];return r[0]=a*b+o*v+l*w,r[3]=a*m+o*y+l*S,r[6]=a*g+o*_+l*x,r[1]=c*b+h*v+u*w,r[4]=c*m+h*y+u*S,r[7]=c*g+h*_+u*x,r[2]=d*b+f*v+p*w,r[5]=d*m+f*y+p*S,r[8]=d*g+f*_+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=t*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/p;return e[0]=u*b,e[1]=(s*c-h*n)*b,e[2]=(o*n-s*a)*b,e[3]=d*b,e[4]=(h*t-s*l)*b,e[5]=(s*r-o*t)*b,e[6]=f*b,e[7]=(n*l-c*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Di("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wd.makeScale(e,t)),this}rotate(e){return Di("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wd.makeRotation(-e)),this}translate(e,t){return Di("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Wd=new et,f0=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),p0=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qv(){let i={enabled:!0,workingColorSpace:ni,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Dt&&(s.r=Ls(s.r),s.g=Ls(s.g),s.b=Ls(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Dt&&(s.r=Ha(s.r),s.g=Ha(s.g),s.b=Ha(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qi?ll:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ni]:{primaries:e,whitePoint:n,transfer:ll,toXYZ:f0,fromXYZ:p0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:e,whitePoint:n,transfer:Dt,toXYZ:f0,fromXYZ:p0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}}),i}var ft=qv();function Ls(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ha(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ea,Mh=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ea===void 0&&(Ea=ja("canvas")),Ea.width=e.width,Ea.height=e.height;let s=Ea.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ea}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ja("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ls(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ls(t[n]/255)*255):t[n]=Ls(t[n]);return{data:t,width:e.width,height:e.height}}else return ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Xv=0,Ya=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xv++}),this.uuid=es(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(qd(s[a].image)):r.push(qd(s[a]))}else r=qd(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function qd(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Mh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ze("Texture: Unable to serialize Texture."),{})}var jv=0,Xd=new R,gn=class i extends Xi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ii,s=Ii,r=mn,a=Yn,o=mi,l=pi,c=i.DEFAULT_ANISOTROPY,h=Qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jv++}),this.uuid=es(),this.name="",this.source=new Ya(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xd).x}get height(){return this.source.getSize(Xd).y}get depth(){return this.source.getSize(Xd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Un:e.x=e.x-Math.floor(e.x);break;case Ii:e.x=e.x<0?0:1;break;case qa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Un:e.y=e.y-Math.floor(e.y);break;case Ii:e.y=e.y<0?0:1;break;case qa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=qf;gn.DEFAULT_ANISOTROPY=1;var lt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ze(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],b=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-b)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+b)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,_=(f+1)/2,w=(g+1)/2,S=(h+d)/4,x=(u+b)/4,M=(p+m)/4;return y>_&&y>w?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=S/n,r=x/n):_>w?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=S/s,r=M/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=x/r,s=M/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(u-b)*(u-b)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-b)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wh=class extends Xi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new gn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:mn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ya(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},qt=class extends wh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},hl=class extends gn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Th=class extends gn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ge=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,u,d,f,p,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,f,p,b,m)}set(e,t,n,s,r,a,o,l,c,h,u,d,f,p,b,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=b,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ra.setFromMatrixColumn(e,0).length(),r=1/Ra.setFromMatrixColumn(e,1).length(),a=1/Ra.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,b=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-b*c,t[9]=-o*l,t[2]=b-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,b=c*u;t[0]=d+b*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=b+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,b=c*u;t[0]=d-b*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=b-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,b=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+b,t[1]=l*u,t[5]=b*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,b=o*c;t[0]=l*h,t[4]=b-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-b*u}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,b=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+b,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=b*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kv,e,Yv)}lookAt(e,t,n){let s=this.elements;return vi.subVectors(e,t),vi.lengthSq()===0&&(vi.z=1),vi.normalize(),Qs.crossVectors(n,vi),Qs.lengthSq()===0&&(Math.abs(n.z)===1?vi.x+=1e-4:vi.z+=1e-4,vi.normalize(),Qs.crossVectors(n,vi)),Qs.normalize(),Nc.crossVectors(vi,Qs),s[0]=Qs.x,s[4]=Nc.x,s[8]=vi.x,s[1]=Qs.y,s[5]=Nc.y,s[9]=vi.y,s[2]=Qs.z,s[6]=Nc.z,s[10]=vi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],b=n[6],m=n[10],g=n[14],v=n[3],y=n[7],_=n[11],w=n[15],S=s[0],x=s[4],M=s[8],C=s[12],E=s[1],P=s[5],I=s[9],D=s[13],F=s[2],O=s[6],V=s[10],N=s[14],H=s[3],G=s[7],K=s[11],oe=s[15];return r[0]=a*S+o*E+l*F+c*H,r[4]=a*x+o*P+l*O+c*G,r[8]=a*M+o*I+l*V+c*K,r[12]=a*C+o*D+l*N+c*oe,r[1]=h*S+u*E+d*F+f*H,r[5]=h*x+u*P+d*O+f*G,r[9]=h*M+u*I+d*V+f*K,r[13]=h*C+u*D+d*N+f*oe,r[2]=p*S+b*E+m*F+g*H,r[6]=p*x+b*P+m*O+g*G,r[10]=p*M+b*I+m*V+g*K,r[14]=p*C+b*D+m*N+g*oe,r[3]=v*S+y*E+_*F+w*H,r[7]=v*x+y*P+_*O+w*G,r[11]=v*M+y*I+_*V+w*K,r[15]=v*C+y*D+_*N+w*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],b=e[7],m=e[11],g=e[15],v=l*f-c*d,y=o*f-c*u,_=o*d-l*u,w=a*f-c*h,S=a*d-l*h,x=a*u-o*h;return t*(b*v-m*y+g*_)-n*(p*v-m*w+g*S)+s*(p*y-b*w+g*x)-r*(p*_-b*S+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],b=e[13],m=e[14],g=e[15],v=t*o-n*a,y=t*l-s*a,_=t*c-r*a,w=n*l-s*o,S=n*c-r*o,x=s*c-r*l,M=h*b-u*p,C=h*m-d*p,E=h*g-f*p,P=u*m-d*b,I=u*g-f*b,D=d*g-f*m,F=v*D-y*I+_*P+w*E-S*C+x*M;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/F;return e[0]=(o*D-l*I+c*P)*O,e[1]=(s*I-n*D-r*P)*O,e[2]=(b*x-m*S+g*w)*O,e[3]=(d*S-u*x-f*w)*O,e[4]=(l*E-a*D-c*C)*O,e[5]=(t*D-s*E+r*C)*O,e[6]=(m*_-p*x-g*y)*O,e[7]=(h*x-d*_+f*y)*O,e[8]=(a*I-o*E+c*M)*O,e[9]=(n*E-t*I-r*M)*O,e[10]=(p*S-b*_+g*v)*O,e[11]=(u*_-h*S-f*v)*O,e[12]=(o*C-a*P-l*M)*O,e[13]=(t*P-n*C+s*M)*O,e[14]=(b*y-p*w-m*v)*O,e[15]=(h*w-u*y+d*v)*O,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,b=a*h,m=a*u,g=o*u,v=l*c,y=l*h,_=l*u,w=n.x,S=n.y,x=n.z;return s[0]=(1-(b+g))*w,s[1]=(f+_)*w,s[2]=(p-y)*w,s[3]=0,s[4]=(f-_)*S,s[5]=(1-(d+g))*S,s[6]=(m+v)*S,s[7]=0,s[8]=(p+y)*x,s[9]=(m-v)*x,s[10]=(1-(d+b))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ra.set(s[0],s[1],s[2]).length(),o=Ra.set(s[4],s[5],s[6]).length(),l=Ra.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Vi.copy(this);let c=1/a,h=1/o,u=1/l;return Vi.elements[0]*=c,Vi.elements[1]*=c,Vi.elements[2]*=c,Vi.elements[4]*=h,Vi.elements[5]*=h,Vi.elements[6]*=h,Vi.elements[8]*=u,Vi.elements[9]*=u,Vi.elements[10]*=u,t.setFromRotationMatrix(Vi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Li,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,b;if(l)p=r/(a-r),b=a*r/(a-r);else if(o===Li)p=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===Xa)p=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Li,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),p,b;if(l)p=1/(a-r),b=a/(a-r);else if(o===Li)p=-2/(a-r),b=-(a+r)/(a-r);else if(o===Xa)p=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ra=new R,Vi=new Ge,Kv=new R(0,0,0),Yv=new R(1,1,1),Qs=new R,Nc=new R,vi=new R,m0=new Ge,g0=new wt,Sn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return m0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(m0,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return g0.setFromEuler(this),this.setFromQuaternion(g0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sn.DEFAULT_ORDER="XYZ";var ul=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Jv=0,x0=new R,Ca=new wt,As=new Ge,Fc=new R,Xo=new R,Zv=new R,$v=new wt,b0=new R(1,0,0),v0=new R(0,1,0),_0=new R(0,0,1),y0={type:"added"},Qv={type:"removed"},Pa={type:"childadded",child:null},jd={type:"childremoved",child:null},Kd=!0,Yd=!0,en=class i extends Xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jv++}),this.uuid=es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new R,t=new Sn,n=new wt,s=new R(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ge},normalMatrix:{value:new et}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=Kd,this.matrixWorldAutoUpdate=Yd,this.matrixWorldNeedsUpdate=!1,this.layers=new ul,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ca.setFromAxisAngle(e,t),this.quaternion.multiply(Ca),this}rotateOnWorldAxis(e,t){return Ca.setFromAxisAngle(e,t),this.quaternion.premultiply(Ca),this}rotateX(e){return this.rotateOnAxis(b0,e)}rotateY(e){return this.rotateOnAxis(v0,e)}rotateZ(e){return this.rotateOnAxis(_0,e)}translateOnAxis(e,t){return x0.copy(e).applyQuaternion(this.quaternion),this.position.add(x0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(b0,e)}translateY(e){return this.translateOnAxis(v0,e)}translateZ(e){return this.translateOnAxis(_0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(As.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Fc.copy(e):Fc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?As.lookAt(Xo,Fc,this.up):As.lookAt(Fc,Xo,this.up),this.quaternion.setFromRotationMatrix(As),s&&(As.extractRotation(s.matrixWorld),Ca.setFromRotationMatrix(As),this.quaternion.premultiply(Ca.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(y0),Pa.child=e,this.dispatchEvent(Pa),Pa.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Qv),jd.child=e,this.dispatchEvent(jd),jd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),As.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),As.multiply(e.parent.matrixWorld)),e.applyMatrix4(As),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(y0),Pa.child=e,this.dispatchEvent(Pa),Pa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xo,e,Zv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xo,$v,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Kd}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Kd=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Yd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Yd=e}};en.DEFAULT_UP=new R(0,1,0);var St=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},e1={type:"move"},Ja=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new St,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new St,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new St,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,n),g=this._getHandJoint(c,b);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(e1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new St;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},qg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hi={h:0,s:0,l:0},Dr={h:0,s:0,l:0};function Jd(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var De=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ft.workingColorSpace){if(e=rp(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Jd(a,r,e+1/3),this.g=Jd(a,r,e),this.b=Jd(a,r,e-1/3)}return ft.colorSpaceToWorking(this,s),this}setStyle(e,t=Ot){function n(r){r!==void 0&&parseFloat(r)<1&&ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ot){let n=qg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ls(e.r),this.g=Ls(e.g),this.b=Ls(e.b),this}copyLinearToSRGB(e){return this.r=Ha(e.r),this.g=Ha(e.g),this.b=Ha(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ot){return ft.workingToColorSpace(Kn.copy(this),e),Math.round(Ze(Kn.r*255,0,255))*65536+Math.round(Ze(Kn.g*255,0,255))*256+Math.round(Ze(Kn.b*255,0,255))}getHexString(e=Ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(Kn.copy(this),t);let n=Kn.r,s=Kn.g,r=Kn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(Kn.copy(this),t),e.r=Kn.r,e.g=Kn.g,e.b=Kn.b,e}getStyle(e=Ot){ft.workingToColorSpace(Kn.copy(this),e);let t=Kn.r,n=Kn.g,s=Kn.b;return e!==Ot?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Hi),this.setHSL(Hi.h+e,Hi.s+t,Hi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Hi),e.getHSL(Dr),Hi.s===0&&(Hi.h=Dr.h),Dr.s===0&&(Dr.h=Hi.h);let n=sl(Hi.h,Dr.h,t),s=sl(Hi.s,Dr.s,t),r=sl(Hi.l,Dr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kn=new De;De.NAMES=qg;var dl=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new De(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ji=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Wi=new R,Es=new R,Zd=new R,Rs=new R,Ia=new R,La=new R,S0=new R,$d=new R,Qd=new R,ef=new R,tf=new lt,nf=new lt,sf=new lt,fl=class i{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Wi.subVectors(e,t),s.cross(Wi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Wi.subVectors(s,t),Es.subVectors(n,t),Zd.subVectors(e,t);let a=Wi.dot(Wi),o=Wi.dot(Es),l=Wi.dot(Zd),c=Es.dot(Es),h=Es.dot(Zd),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Rs)===null?!1:Rs.x>=0&&Rs.y>=0&&Rs.x+Rs.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Rs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Rs.x),l.addScaledVector(a,Rs.y),l.addScaledVector(o,Rs.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return tf.setScalar(0),nf.setScalar(0),sf.setScalar(0),tf.fromBufferAttribute(e,t),nf.fromBufferAttribute(e,n),sf.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(tf,r.x),a.addScaledVector(nf,r.y),a.addScaledVector(sf,r.z),a}static isFrontFacing(e,t,n,s){return Wi.subVectors(n,t),Es.subVectors(e,t),Wi.cross(Es).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wi.subVectors(this.c,this.b),Es.subVectors(this.a,this.b),Wi.cross(Es).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ia.subVectors(s,n),La.subVectors(r,n),$d.subVectors(e,n);let l=Ia.dot($d),c=La.dot($d);if(l<=0&&c<=0)return t.copy(n);Qd.subVectors(e,s);let h=Ia.dot(Qd),u=La.dot(Qd);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Ia,a);ef.subVectors(e,r);let f=Ia.dot(ef),p=La.dot(ef);if(p>=0&&f<=p)return t.copy(r);let b=f*c-l*p;if(b<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(La,o);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return S0.subVectors(r,s),o=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(S0,o);let g=1/(m+b+d);return a=b*g,o=d*g,t.copy(n).addScaledVector(Ia,a).addScaledVector(La,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Mn=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(qi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(qi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=qi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,qi):qi.fromBufferAttribute(r,a),qi.applyMatrix4(e.matrixWorld),this.expandByPoint(qi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Uc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Uc.copy(n.boundingBox)),Uc.applyMatrix4(e.matrixWorld),this.union(Uc)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,qi),qi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(jo),Oc.subVectors(this.max,jo),Da.subVectors(e.a,jo),Na.subVectors(e.b,jo),Fa.subVectors(e.c,jo),!rf(t1,Da,Na,Fa,Oc)))return!1;er.subVectors(Na,Da),tr.subVectors(Fa,Na),Nr.subVectors(Da,Fa);let t=[0,-er.z,er.y,0,-tr.z,tr.y,0,-Nr.z,Nr.y,er.z,0,-er.x,tr.z,0,-tr.x,Nr.z,0,-Nr.x,-er.y,er.x,0,-tr.y,tr.x,0,-Nr.y,Nr.x,0];return rf(t,Da,Na,Fa,Oc)?(Bc.crossVectors(er,tr),t=[Bc.x,Bc.y,Bc.z],rf(t,Da,Na,Fa,Oc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Cs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Cs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Cs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Cs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Cs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Cs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Cs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Cs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Cs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Cs=[new R,new R,new R,new R,new R,new R,new R,new R],qi=new R,Uc=new Mn,Da=new R,Na=new R,Fa=new R,er=new R,tr=new R,Nr=new R,jo=new R,Oc=new R,Bc=new R,Fr=new R,t1=[1,0,0,0,1,0,0,0,1];function rf(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Fr.fromArray(i,r);let o=s.x*Math.abs(Fr.x)+s.y*Math.abs(Fr.y)+s.z*Math.abs(Fr.z),l=e.dot(Fr),c=t.dot(Fr),h=n.dot(Fr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var yn=new R,kc=new se,n1=0,Nt=class extends Xi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:n1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=np,this.updateRanges=[],this.gpuType=wn,this.version=0,this._normalizationScale=e!==void 0?Nu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)kc.fromBufferAttribute(this,t),kc.applyMatrix3(e),this.setXY(t,kc.x,kc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix3(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix4(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyNormalMatrix(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.transformDirection(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ap(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):op(e,this.array)}};var sr=class extends Nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Za=class extends Nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Le=class extends Nt{constructor(e,t,n){super(new Float32Array(e),t,n)}},i1=new Mn,Ko=new R,af=new R,Dn=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):i1.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ko.subVectors(e,this.center);let t=Ko.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ko,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(af.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ko.copy(e.center).add(af)),this.expandByPoint(Ko.copy(e.center).sub(af))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},s1=0,Pi=new Ge,of=new en,Ua=new R,_i=new Mn,Yo=new Mn,ls=new R,zc=new R,Gc=new R,bt=class i extends Xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:s1++}),this.uuid=es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ev(e)?Za:sr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new et().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Pi.makeRotationFromQuaternion(e),this.applyMatrix4(Pi),this}rotateX(e){return Pi.makeRotationX(e),this.applyMatrix4(Pi),this}rotateY(e){return Pi.makeRotationY(e),this.applyMatrix4(Pi),this}rotateZ(e){return Pi.makeRotationZ(e),this.applyMatrix4(Pi),this}translate(e,t,n){return Pi.makeTranslation(e,t,n),this.applyMatrix4(Pi),this}scale(e,t,n){return Pi.makeScale(e,t,n),this.applyMatrix4(Pi),this}lookAt(e){return of.lookAt(e),of.updateMatrix(),this.applyMatrix4(of.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ua).negate(),this.translate(Ua.x,Ua.y,Ua.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Le(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];_i.setFromBufferAttribute(r),this.morphTargetsRelative?(zc.addVectors(this.boundingBox.min,_i.min),Gc.addVectors(this.boundingBox.max,_i.max),this.boundingBox.expandByPoint(zc),this.boundingBox.expandByPoint(Gc)):(this.boundingBox.expandByPoint(_i.min),this.boundingBox.expandByPoint(_i.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){let n=this.boundingSphere.center;if(_i.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Yo.setFromBufferAttribute(o),this.morphTargetsRelative?(zc.addVectors(_i.min,Yo.min),Gc.addVectors(_i.max,Yo.max),_i.expandByPoint(zc),_i.expandByPoint(Gc)):(_i.expandByPoint(Yo.min),_i.expandByPoint(Yo.max))}_i.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)ls.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ls));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ls.fromBufferAttribute(o,c),l&&(Ua.fromBufferAttribute(e,c),ls.add(Ua)),s=Math.max(s,n.distanceToSquared(ls))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Nt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new R,l[C]=new R;let h=new R,u=new R,d=new R,f=new se,p=new se,b=new se,m=new R,g=new R;function v(C,E,P){c[C]=c[E]=c[P]=1,h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,E),d.fromBufferAttribute(n,P),f.fromBufferAttribute(r,C),p.fromBufferAttribute(r,E),b.fromBufferAttribute(r,P),u.sub(h),d.sub(h),p.sub(f),b.sub(f);let I=1/(p.x*b.y-b.x*p.y);isFinite(I)&&(m.copy(u).multiplyScalar(b.y).addScaledVector(d,-p.y).multiplyScalar(I),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-b.x).multiplyScalar(I),o[C].add(m),o[E].add(m),o[P].add(m),l[C].add(g),l[E].add(g),l[P].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,E=y.length;C<E;++C){let P=y[C],I=P.start,D=P.count;for(let F=I,O=Math.min(e.count,I+D);F<O;F+=3)v(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let _=new R,w=new R,S=new R,x=new R;function M(C){S.fromBufferAttribute(s,C),x.copy(S);let E=o[C];_.copy(E),_.sub(S.multiplyScalar(S.dot(E))).normalize(),_.lengthSq()===0&&(Math.abs(x.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(x,_).normalize()),w.crossVectors(x,E);let I=w.dot(l[C])<0?-1:1;a.setXYZW(C,_.x,_.y,_.z,I)}for(let C=0,E=n.count;C<E;++C)c[C]&&M(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Nt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new R,r=new R,a=new R,o=new R,l=new R,c=new R,h=new R,u=new R;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),b=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ls.fromBufferAttribute(e,t),ls.normalize(),e.setXYZ(t,ls.x,ls.y,ls.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let b=0,m=l.length;b<m;b++){o.isInterleavedBufferAttribute?f=l[b]*o.data.stride+o.offset:f=l[b]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new Nt(d,h,u)}if(this.index===null)return ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=np,this.updateRanges=[],this.version=0,this.uuid=es()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=M0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=M0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function M0(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=es()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var ti=new R,ui=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Nu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ti.fromBufferAttribute(this,t),ti.applyMatrix4(e),this.setXYZ(t,ti.x,ti.y,ti.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ti.fromBufferAttribute(this,t),ti.applyNormalMatrix(e),this.setXYZ(t,ti.x,ti.y,ti.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ti.fromBufferAttribute(this,t),ti.transformDirection(e),this.setXYZ(t,ti.x,ti.y,ti.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){cl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Nt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){cl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ap(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):op(e,this.data.array)}},lf=new R,r1=new R,a1=new et,yi=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=lf.subVectors(n,t).cross(r1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(lf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||a1.getNormalMatrix(e),s=this.coplanarPoint(lf).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},o1=0,di=class extends Xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:o1++}),this.uuid=es(),this.name="",this.type="Material",this.blending=lo,this.side=gs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uf,this.blendDst=Of,this.blendEquation=na,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=Wa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mh,this.stencilZFail=mh,this.stencilZPass=mh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new De().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new yi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new se().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new se().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Vc=new R,w0=new R,pl=class extends en{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(e){super.copy(e,!1);let t=e.levels;for(let n=0,s=t.length;n<s;n++){let r=t[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=e.autoUpdate,this.transition=e.transition,this}addLevel(e,t=0,n=0){t=Math.abs(t);let s=this.levels,r;for(r=0;r<s.length&&!(t<s[r].distance);r++);return s.splice(r,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let s=t.splice(n,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,s;for(n=1,s=t.length;n<s;n++){let r=t[n].distance;if(t[n].object.visible&&this.transition===!1&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){Vc.setFromMatrixPosition(this.matrixWorld);let s=e.ray.origin.distanceTo(Vc);this.getObjectForDistance(s).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){Vc.setFromMatrixPosition(e.matrixWorld),w0.setFromMatrixPosition(this.matrixWorld);let n=Vc.distanceTo(w0)/e.zoom;t[0].object.visible=!0;let s,r;for(s=1,r=t.length;s<r;s++){let a=t[s].distance;if(t[s].object.visible&&this.transition===!1&&(a-=a*t[s].hysteresis),n>=a)t[s-1].object.visible=!1,t[s].object.visible=!0;else break}if(this._currentLevel=s-1,this._transitionProgress=0,this.transition===!0&&s<r&&t[s].hysteresis>0){let a=t[s].distance,o=a*(1-Math.min(t[s].hysteresis,1));n>o&&(t[s].object.visible=!0,this._transitionProgress=(n-o)/(a-o),s++)}for(;s<r;s++)t[s].object.visible=!1}}toJSON(e){let t=super.toJSON(e);t.object.autoUpdate=this.autoUpdate,t.object.transition=this.transition,t.object.levels=[];let n=this.levels;for(let s=0,r=n.length;s<r;s++){let a=n[s];t.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return t}},Ps=new R,cf=new R,Hc=new R,Wc=new R,Wr=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ps)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ps.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ps.copy(this.origin).addScaledVector(this.direction,t),Ps.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){cf.copy(e).add(t).multiplyScalar(.5),Hc.copy(t).sub(e).normalize(),Wc.copy(this.origin).sub(cf);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Hc),o=Wc.dot(this.direction),l=-Wc.dot(Hc),c=Wc.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let b=1/h;u*=b,d*=b,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(cf).addScaledVector(Hc,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ps.subVectors(e.center,this.origin);let n=Ps.dot(this.direction),s=Ps.dot(Ps)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ps)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,b=t.y-a.y,m=t.z-a.z,g=n.x-a.x,v=n.y-a.y,y=n.z-a.z,_=Math.abs(l),w=Math.abs(c),S=Math.abs(h),x,M,C,E,P,I,D,F,O,V,N,H;if(_>=w&&_>=S?(C=l,I=u,O=p,H=g,l>=0?(x=c,M=h,E=d,P=f,D=b,F=m,V=v,N=y):(x=h,M=c,E=f,P=d,D=m,F=b,V=y,N=v)):w>=S?(C=c,I=d,O=b,H=v,c>=0?(x=h,M=l,E=f,P=u,D=m,F=p,V=y,N=g):(x=l,M=h,E=u,P=f,D=p,F=m,V=g,N=y)):(C=h,I=f,O=m,H=y,h>=0?(x=l,M=c,E=u,P=d,D=p,F=b,V=g,N=v):(x=c,M=l,E=d,P=u,D=b,F=p,V=v,N=g)),C===0)return null;let G=x/C,K=M/C,oe=1/C,$=E-G*I,pe=P-K*I,q=D-G*O,de=F-K*O,xe=V-G*H,me=N-K*H,ae=xe*de-me*q,Ae=$*me-pe*xe,ot=q*pe-de*$;if(s){if(ae<0||Ae<0||ot<0)return null}else if((ae<0||Ae<0||ot<0)&&(ae>0||Ae>0||ot>0))return null;let Ve=ae+Ae+ot;if(Ve===0)return null;let ct=oe*(ae*I+Ae*O+ot*H);return(Ve>0?ct<0:ct>0)?null:this.at(ct/Ve,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ii=class extends di{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=Bf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},T0=new Ge,Ur=new Wr,qc=new Dn,A0=new R,Xc=new R,jc=new R,Kc=new R,E0=new R,R0=new R,C0=new R,Yc=new se,Jc=new se,Zc=new se,hf=new lt,$c=new lt,P0=new R,Qc=new R,je=class extends en{constructor(e=new bt,t=new ii){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){$c.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(hf.fromBufferAttribute(a[c],t),o?$c.addScaledVector(hf,u):$c.addScaledVector(hf.sub(n),u))}n.add($c)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qc.copy(n.boundingSphere),qc.applyMatrix4(r),Ur.copy(e.ray).recast(e.near),!(qc.containsPoint(Ur.origin)===!1&&(Ur.intersectSphere(qc,A0)===null||Ur.origin.distanceToSquared(A0)>(e.far-e.near)**2))&&(T0.copy(r).invert(),Ur.copy(e.ray).applyMatrix4(T0),!(n.boundingBox!==null&&Ur.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ur)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,b=d.length;p<b;p++){let m=d[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,w=y;_<w;_+=3){let S=o.getX(_),x=o.getX(_+1),M=o.getX(_+2);s=eh(this,g,e,n,c,h,u,S,x,M),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let m=p,g=b;m<g;m+=3){let v=o.getX(m),y=o.getX(m+1),_=o.getX(m+2);s=eh(this,a,e,n,c,h,u,v,y,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,b=d.length;p<b;p++){let m=d[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,w=y;_<w;_+=3){let S=_,x=_+1,M=_+2;s=eh(this,g,e,n,c,h,u,S,x,M),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),b=Math.min(l.count,f.start+f.count);for(let m=p,g=b;m<g;m+=3){let v=m,y=m+1,_=m+2;s=eh(this,a,e,n,c,h,u,v,y,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function l1(i,e,t,n,s,r,a,o){let l;if(e.side===Bn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===gs,o),l===null)return null;Qc.copy(o),Qc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Qc);return c<t.near||c>t.far?null:{distance:c,point:Qc.clone(),object:i}}function eh(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Xc),i.getVertexAttribute("position",l,jc),i.getVertexAttribute("position",c,Kc);let h=l1(i,e,t,n,Xc,jc,Kc,P0);if(h){let u=new R;fl.getBarycoord(P0,Xc,jc,Kc,u),s&&(i.getVertexAttribute("uv",o,Yc),i.getVertexAttribute("uv",l,Jc),i.getVertexAttribute("uv",c,Zc),h.uv=new se().addScaledVector(Yc,u.x).addScaledVector(Jc,u.y).addScaledVector(Zc,u.z)),r&&(i.getVertexAttribute("uv1",o,Yc),i.getVertexAttribute("uv1",l,Jc),i.getVertexAttribute("uv1",c,Zc),h.uv1=new se().addScaledVector(Yc,u.x).addScaledVector(Jc,u.y).addScaledVector(Zc,u.z)),a&&(i.getVertexAttribute("normal",o,E0),i.getVertexAttribute("normal",l,R0),i.getVertexAttribute("normal",c,C0),h.normal=new R().addScaledVector(E0,u.x).addScaledVector(R0,u.y).addScaledVector(C0,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new R,materialIndex:0};fl.getNormal(Xc,jc,Kc,d.normal),h.face=d,h.barycoord=u}return h}var Jo=new lt,I0=new lt,L0=new lt,D0=new lt,Zo=new lt,th=new R,uf=new Dn,N0=new Ge,df=new Wr,ml=class extends je{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=_f,this.bindMatrix=new Ge,this.bindMatrixInverse=new Ge,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Mn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,th),this.boundingBox.expandByPoint(th)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Dn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,th),this.boundingSphere.expandByPoint(th)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uf.copy(this.boundingSphere),uf.applyMatrix4(s),e.ray.intersectsSphere(uf)!==!1&&(N0.copy(s).invert(),df.copy(e.ray).applyMatrix4(N0),!(this.boundingBox!==null&&df.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,df)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Zo.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Zo),n.x=Zo.x,n.y=Zo.y,n.z=Zo.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new lt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===_f?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ig?this.bindMatrixInverse.copy(this.bindMatrix).invert():ze("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;I0.fromBufferAttribute(s.attributes.skinIndex,e),L0.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Jo.copy(t),t.set(0,0,0,0)):(Jo.set(t.x,t.y,t.z,1),t.set(0,0,0)),Jo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=L0.getComponent(r);if(a!==0){let o=I0.getComponent(r);D0.copy(Jo).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(D0,a)}}return t.isVector4&&(t.w=Jo.w),t.applyMatrix4(this.bindMatrixInverse)}},$a=class extends en{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ds=class extends gn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Wt,h=Wt,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},F0=new Ge,c1=new Ge,gl=class i{constructor(e=[],t=[]){this.uuid=es(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ze("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ge)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ge;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:c1;F0.multiplyMatrices(o,t[r]),F0.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ds(t,e,e,mi,wn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(ze("Skeleton: No bone found with UUID:",r),a=new $a),this.bones.push(a),this.boneInverses.push(new Ge().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},On=class extends Nt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Oa=new Ge,U0=new Ge,nh=[],O0=new Mn,h1=new Ge,$o=new je,Qo=new Dn,qr=class extends je{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new On(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,h1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Mn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Oa),O0.copy(e.boundingBox).applyMatrix4(Oa),this.boundingBox.union(O0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Dn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Oa),Qo.copy(e.boundingSphere).applyMatrix4(Oa),this.boundingSphere.union(Qo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if($o.geometry=this.geometry,$o.material=this.material,$o.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qo.copy(this.boundingSphere),Qo.applyMatrix4(n),e.ray.intersectsSphere(Qo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Oa),U0.multiplyMatrices(n,Oa),$o.matrixWorld=U0,$o.raycast(e,nh);for(let a=0,o=nh.length;a<o;a++){let l=nh[a];l.instanceId=r,l.object=this,t.push(l)}nh.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new On(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ds(new Float32Array(s*this.count),s,this.count,uo,wn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Or=new Dn,u1=new se(.5,.5),ih=new R,Ki=class{constructor(e=new yi,t=new yi,n=new yi,s=new yi,r=new yi,a=new yi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Li,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],b=r[9],m=r[10],g=r[11],v=r[12],y=r[13],_=r[14],w=r[15];if(s[0].setComponents(c-a,f-h,g-p,w-v).normalize(),s[1].setComponents(c+a,f+h,g+p,w+v).normalize(),s[2].setComponents(c+o,f+u,g+b,w+y).normalize(),s[3].setComponents(c-o,f-u,g-b,w-y).normalize(),n)s[4].setComponents(l,d,m,_).normalize(),s[5].setComponents(c-l,f-d,g-m,w-_).normalize();else if(s[4].setComponents(c-l,f-d,g-m,w-_).normalize(),t===Li)s[5].setComponents(c+l,f+d,g+m,w+_).normalize();else if(t===Xa)s[5].setComponents(l,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Or.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Or.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Or)}intersectsSprite(e){Or.center.set(0,0,0);let t=u1.distanceTo(e.center);return Or.radius=.7071067811865476+t,Or.applyMatrix4(e.matrixWorld),this.intersectsSphere(Or)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ih.x=s.normal.x>0?e.max.x:e.min.x,ih.y=s.normal.y>0?e.max.y:e.min.y,ih.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ih)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},B0=new Ge,Ah=class i{constructor(){this.coordinateSystem=Li,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];B0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ki),n[s].setFromProjectionMatrix(B0,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ki),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Qa=class extends di{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new De(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Eh=new R,Rh=new R,k0=new Ge,el=new Wr,sh=new Dn,ff=new R,z0=new R,Xr=class extends en{constructor(e=new bt,t=new Qa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Eh.fromBufferAttribute(t,s-1),Rh.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Eh.distanceTo(Rh);e.setAttribute("lineDistance",new Le(n,1))}else ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sh.copy(n.boundingSphere),sh.applyMatrix4(s),sh.radius+=r,e.ray.intersectsSphere(sh)===!1)return;k0.copy(s).invert(),el.copy(e.ray).applyMatrix4(k0);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let b=f,m=p-1;b<m;b+=c){let g=h.getX(b),v=h.getX(b+1),y=rh(this,e,el,l,g,v,b);y&&t.push(y)}if(this.isLineLoop){let b=h.getX(p-1),m=h.getX(f),g=rh(this,e,el,l,b,m,p-1);g&&t.push(g)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let b=f,m=p-1;b<m;b+=c){let g=rh(this,e,el,l,b,b+1,b);g&&t.push(g)}if(this.isLineLoop){let b=rh(this,e,el,l,p-1,f,p-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function rh(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Eh.fromBufferAttribute(o,s),Rh.fromBufferAttribute(o,r),t.distanceSqToSegment(Eh,Rh,ff,z0)>n)return;ff.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ff);if(!(c<e.near||c>e.far))return{distance:c,point:z0.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var G0=new R,V0=new R,xl=class extends Xr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)G0.fromBufferAttribute(t,s),V0.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+G0.distanceTo(V0);e.setAttribute("lineDistance",new Le(n,1))}else ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},bl=class extends Xr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},rr=class extends di{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},H0=new Ge,Sf=new Wr,ah=new Dn,oh=new R,jr=class extends en{constructor(e=new bt,t=new rr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ah.copy(n.boundingSphere),ah.applyMatrix4(s),ah.radius+=r,e.ray.intersectsSphere(ah)===!1)return;H0.copy(s).invert(),Sf.copy(e.ray).applyMatrix4(H0);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,b=f;p<b;p++){let m=c.getX(p);oh.fromBufferAttribute(u,m),W0(oh,m,l,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,b=f;p<b;p++)oh.fromBufferAttribute(u,p),W0(oh,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function W0(i,e,t,n,s,r,a){let o=Sf.distanceSqToPoint(i);if(o<t){let l=new R;Sf.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var vl=class extends gn{constructor(e=[],t=Vs,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ns=class extends gn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Yi=class extends gn{constructor(e,t,n=$i,s,r,a,o=Wt,l=Wt,c,h=ds,u=1){if(h!==ds&&h!==xs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ya(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},_l=class extends Yi{constructor(e,t=$i,n=Vs,s,r,a=Wt,o=Wt,l,c=ds){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},yl=class extends gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},on=class i extends bt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Le(c,3)),this.setAttribute("normal",new Le(h,3)),this.setAttribute("uv",new Le(u,2));function p(b,m,g,v,y,_,w,S,x,M,C){let E=_/x,P=w/M,I=_/2,D=w/2,F=S/2,O=x+1,V=M+1,N=0,H=0,G=new R;for(let K=0;K<V;K++){let oe=K*P-D;for(let $=0;$<O;$++){let pe=$*E-I;G[b]=pe*v,G[m]=oe*y,G[g]=F,c.push(G.x,G.y,G.z),G[b]=0,G[m]=0,G[g]=S>0?1:-1,h.push(G.x,G.y,G.z),u.push($/x),u.push(1-K/M),N+=1}}for(let K=0;K<M;K++)for(let oe=0;oe<x;oe++){let $=d+oe+O*K,pe=d+oe+O*(K+1),q=d+(oe+1)+O*(K+1),de=d+(oe+1)+O*K;l.push($,pe,de),l.push(pe,q,de),H+=6}o.addGroup(f,H,C),f+=H,d+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Sl=class i extends bt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+r,b=s+1,m=new R,g=new R;for(let v=0;v<=p;v++){let y=0,_=0,w=0,S=0;if(v<=n){let C=v/n,E=C*Math.PI/2;_=-h-e*Math.cos(E),w=e*Math.sin(E),S=-e*Math.cos(E),y=C*u}else if(v<=n+r){let C=(v-n)/r;_=-h+C*t,w=e,S=0,y=u+C*d}else{let C=(v-n-r)/n,E=C*Math.PI/2;_=h+e*Math.sin(E),w=e*Math.cos(E),S=e*Math.sin(E),y=u+d+C*u}let x=Math.max(0,Math.min(1,y/f)),M=0;v===0?M=-.5/s:v===p&&(M=.5/s);for(let C=0;C<=s;C++){let E=C/s,P=E*Math.PI*2,I=Math.sin(P),D=Math.cos(P);g.x=-w*D,g.y=_,g.z=w*I,o.push(g.x,g.y,g.z),m.set(-w*D,S,w*I),m.normalize(),l.push(m.x,m.y,m.z),c.push(E+M,x)}if(v>0){let C=(v-1)*b;for(let E=0;E<s;E++){let P=C+E,I=C+E+1,D=v*b+E,F=v*b+E+1;a.push(P,I,D),a.push(I,F,D)}}}this.setIndex(a),this.setAttribute("position",new Le(o,3)),this.setAttribute("normal",new Le(l,3)),this.setAttribute("uv",new Le(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Kr=class i extends bt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new R,h=new se;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Le(a,3)),this.setAttribute("normal",new Le(o,3)),this.setAttribute("uv",new Le(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Yt=class i extends bt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,b=[],m=n/2,g=0;v(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Le(u,3)),this.setAttribute("normal",new Le(d,3)),this.setAttribute("uv",new Le(f,2));function v(){let _=new R,w=new R,S=0,x=(t-e)/n;for(let M=0;M<=r;M++){let C=[],E=M/r,P=E*(t-e)+e;for(let I=0;I<=s;I++){let D=I/s,F=D*l+o,O=Math.sin(F),V=Math.cos(F);w.x=P*O,w.y=-E*n+m,w.z=P*V,u.push(w.x,w.y,w.z),_.set(O,x,V).normalize(),d.push(_.x,_.y,_.z),f.push(D,1-E),C.push(p++)}b.push(C)}for(let M=0;M<s;M++)for(let C=0;C<r;C++){let E=b[C][M],P=b[C+1][M],I=b[C+1][M+1],D=b[C][M+1];(e>0||C!==0)&&(h.push(E,P,D),S+=3),(t>0||C!==r-1)&&(h.push(P,I,D),S+=3)}c.addGroup(g,S,0),g+=S}function y(_){let w=p,S=new se,x=new R,M=0,C=_===!0?e:t,E=_===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,m*E,0),d.push(0,E,0),f.push(.5,.5),p++;let P=p;for(let I=0;I<=s;I++){let F=I/s*l+o,O=Math.cos(F),V=Math.sin(F);x.x=C*V,x.y=m*E,x.z=C*O,u.push(x.x,x.y,x.z),d.push(0,E,0),S.x=O*.5+.5,S.y=V*.5*E+.5,f.push(S.x,S.y),p++}for(let I=0;I<s;I++){let D=w+I,F=P+I;_===!0?h.push(F,F+1,D):h.push(F+1,F,D),M+=3}c.addGroup(g,M,_===!0?1:2),g+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ml=class i extends Yt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Si=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new se:new R);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new R,s=[],r=[],a=[],o=new R,l=new Ge;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new R)}r[0]=new R,a[0]=new R;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Ze(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Ze(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},eo=class extends Si{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new se){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ch=class extends eo{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function lp(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var q0=new R,X0=new R,pf=new lp,mf=new lp,gf=new lp,Ph=class extends Si{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new R){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(X0.subVectors(s[0],s[1]).add(s[0]),c=X0);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(q0.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=q0),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),b=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);b<1e-4&&(b=1),p<1e-4&&(p=b),m<1e-4&&(m=b),pf.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,b,m),mf.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,b,m),gf.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,b,m)}else this.curveType==="catmullrom"&&(pf.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),mf.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),gf.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(pf.calc(l),mf.calc(l),gf.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new R().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function j0(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function d1(i,e){let t=1-i;return t*t*e}function f1(i,e){return 2*(1-i)*i*e}function p1(i,e){return i*i*e}function rl(i,e,t,n){return d1(i,e)+f1(i,t)+p1(i,n)}function m1(i,e){let t=1-i;return t*t*t*e}function g1(i,e){let t=1-i;return 3*t*t*i*e}function x1(i,e){return 3*(1-i)*i*i*e}function b1(i,e){return i*i*i*e}function al(i,e,t,n,s){return m1(i,e)+g1(i,t)+x1(i,n)+b1(i,s)}var wl=class extends Si{constructor(e=new se,t=new se,n=new se,s=new se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new se){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(al(e,s.x,r.x,a.x,o.x),al(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ih=class extends Si{constructor(e=new R,t=new R,n=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new R){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(al(e,s.x,r.x,a.x,o.x),al(e,s.y,r.y,a.y,o.y),al(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Tl=class extends Si{constructor(e=new se,t=new se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lh=class extends Si{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Al=class extends Si{constructor(e=new se,t=new se,n=new se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new se){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(rl(e,s.x,r.x,a.x),rl(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Dh=class extends Si{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(rl(e,s.x,r.x,a.x),rl(e,s.y,r.y,a.y),rl(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},El=class extends Si{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new se){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(j0(o,l.x,c.x,h.x,u.x),j0(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new se().fromArray(s))}return this}},Mf=Object.freeze({__proto__:null,ArcCurve:Ch,CatmullRomCurve3:Ph,CubicBezierCurve:wl,CubicBezierCurve3:Ih,EllipseCurve:eo,LineCurve:Tl,LineCurve3:Lh,QuadraticBezierCurve:Al,QuadraticBezierCurve3:Dh,SplineCurve:El}),Nh=class extends Si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Mf[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Mf[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Yr=class extends Nh{constructor(e){super(),this.type="Path",this.currentPoint=new se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Tl(this.currentPoint.clone(),new se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Al(this.currentPoint.clone(),new se(e,t),new se(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new wl(this.currentPoint.clone(),new se(e,t),new se(n,s),new se(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new El(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new eo(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},si=class extends Yr{constructor(e){super(e),this.uuid=es(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Yr().fromJSON(s))}return this}};function v1(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Xg(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=w1(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,u=l;for(let d=t;d<s;d+=t){let f=i[d],p=i[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Rl(r,a,t,o,l,c,0),a}function Xg(i,e,t,n,s){let r;if(s===F1(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=K0(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=K0(a/n|0,i[a],i[a+1],r);return r&&to(r,r.next)&&(Pl(r),r=r.next),r}function Jr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(to(t,t.next)||an(t.prev,t,t.next)===0)){if(Pl(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Rl(i,e,t,n,s,r,a){if(!i)return;!a&&r&&C1(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?y1(i,n,s,r):_1(i)){e.push(l.i,i.i,c.i),Pl(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=S1(Jr(i),e),Rl(i,e,t,n,s,r,2)):a===2&&M1(i,e,t,n,s,r):Rl(Jr(i),e,t,n,s,r,1);break}}}function _1(i){let e=i.prev,t=i,n=i.next;if(an(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&tl(s,o,r,l,a,c,p.x,p.y)&&an(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function y1(i,e,t,n){let s=i.prev,r=i,a=i.next;if(an(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),b=Math.max(o,l,c),m=Math.max(h,u,d),g=wf(f,p,e,t,n),v=wf(b,m,e,t,n),y=i.prevZ,_=i.nextZ;for(;y&&y.z>=g&&_&&_.z<=v;){if(y.x>=f&&y.x<=b&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&tl(o,h,l,u,c,d,y.x,y.y)&&an(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=f&&_.x<=b&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&tl(o,h,l,u,c,d,_.x,_.y)&&an(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=g;){if(y.x>=f&&y.x<=b&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&tl(o,h,l,u,c,d,y.x,y.y)&&an(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=f&&_.x<=b&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&tl(o,h,l,u,c,d,_.x,_.y)&&an(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function S1(i,e){let t=i;do{let n=t.prev,s=t.next.next;!to(n,s)&&Kg(n,t,t.next,s)&&Cl(n,s)&&Cl(s,n)&&(e.push(n.i,t.i,s.i),Pl(t),Pl(t.next),t=i=s),t=t.next}while(t!==i);return Jr(t)}function M1(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&L1(a,o)){let l=Yg(a,o);a=Jr(a,a.next),l=Jr(l,l.next),Rl(a,e,t,n,s,r,0),Rl(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function w1(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Xg(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(I1(c))}s.sort(T1);for(let r=0;r<s.length;r++)t=A1(s[r],t);return t}function T1(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function A1(i,e){let t=E1(i,e);if(!t)return e;let n=Yg(t,i);return Jr(n,n.next),Jr(t,t.next)}function E1(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(to(i,t))return t;do{if(to(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&jg(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Cl(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&R1(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function R1(i,e){return an(i.prev,i,e.prev)<0&&an(e.next,i,i.next)<0}function C1(i,e,t,n){let s=i;do s.z===0&&(s.z=wf(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,P1(s)}function P1(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function wf(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function I1(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function jg(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function tl(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&jg(i,e,t,n,s,r,a,o)}function L1(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!D1(i,e)&&(Cl(i,e)&&Cl(e,i)&&N1(i,e)&&(an(i.prev,i,e.prev)||an(i,e.prev,e))||to(i,e)&&an(i.prev,i,i.next)>0&&an(e.prev,e,e.next)>0)}function an(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function to(i,e){return i.x===e.x&&i.y===e.y}function Kg(i,e,t,n){let s=ch(an(i,e,t)),r=ch(an(i,e,n)),a=ch(an(t,n,i)),o=ch(an(t,n,e));return!!(s!==r&&a!==o||s===0&&lh(i,t,e)||r===0&&lh(i,n,e)||a===0&&lh(t,i,n)||o===0&&lh(t,e,n))}function lh(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ch(i){return i>0?1:i<0?-1:0}function D1(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Kg(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Cl(i,e){return an(i.prev,i,i.next)<0?an(i,e,i.next)>=0&&an(i,i.prev,e)>=0:an(i,e,i.prev)<0||an(i,i.next,e)<0}function N1(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Yg(i,e){let t=Tf(i.i,i.x,i.y),n=Tf(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function K0(i,e,t,n){let s=Tf(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Pl(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Tf(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function F1(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Af=class{static triangulate(e,t,n=2){return v1(e,t,n)}},hs=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Y0(e),J0(n,e);let a=e.length;t.forEach(Y0);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,J0(n,t[l]);let o=Af.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Y0(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function J0(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ar=class i extends bt{constructor(e=new si([new se(.5,.5),new se(-.5,.5),new se(-.5,-.5),new se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Le(s,3)),this.setAttribute("uv",new Le(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:U1,y,_=!1,w,S,x,M;if(g){y=g.getSpacedPoints(h),_=!0,d=!1;let z=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(h,z),S=new R,x=new R,M=new R}d||(m=0,f=0,p=0,b=0);let C=o.extractPoints(c),E=C.shape,P=C.holes;!hs.isClockWise(E)&&(E=E.reverse());for(let z=0,Z=P.length;z<Z;z++){let ie=P[z];hs.isClockWise(ie)&&(P[z]=ie.reverse())}function D(z){let ie=10000000000000001e-36,fe=z[0];for(let le=1;le<=z.length;le++){let Oe=le%z.length,Pe=z[Oe],st=Pe.x-fe.x,ht=Pe.y-fe.y,yt=st*st+ht*ht,k=Math.max(Math.abs(Pe.x),Math.abs(Pe.y),Math.abs(fe.x),Math.abs(fe.y)),vn=ie*k*k;if(yt<=vn){z.splice(Oe,1),le--;continue}fe=Pe}}D(E),P.forEach(D);let F=P.length,O=E;for(let z=0;z<F;z++){let Z=P[z];E=E.concat(Z)}function V(z,Z,ie){return Z||Xe("ExtrudeGeometry: vec does not exist"),z.clone().addScaledVector(Z,ie)}let N=E.length;function H(z,Z,ie){let fe,le,Oe,Pe=z.x-Z.x,st=z.y-Z.y,ht=ie.x-z.x,yt=ie.y-z.y,k=Pe*Pe+st*st,vn=Pe*yt-st*ht;if(Math.abs(vn)>Number.EPSILON){let gt=Math.sqrt(k),kt=Math.sqrt(ht*ht+yt*yt),be=Z.x-st/gt,hn=Z.y+Pe/gt,qe=ie.x-yt/kt,Je=ie.y+ht/kt,L=((qe-be)*yt-(Je-hn)*ht)/(Pe*yt-st*ht);fe=be+Pe*L-z.x,le=hn+st*L-z.y;let T=fe*fe+le*le;if(T<=2)return new se(fe,le);Oe=Math.sqrt(T/2)}else{let gt=!1;Pe>Number.EPSILON?ht>Number.EPSILON&&(gt=!0):Pe<-Number.EPSILON?ht<-Number.EPSILON&&(gt=!0):Math.sign(st)===Math.sign(yt)&&(gt=!0),gt?(fe=-st,le=Pe,Oe=Math.sqrt(k)):(fe=Pe,le=st,Oe=Math.sqrt(k/2))}return new se(fe/Oe,le/Oe)}let G=[];for(let z=0,Z=O.length,ie=Z-1,fe=z+1;z<Z;z++,ie++,fe++)ie===Z&&(ie=0),fe===Z&&(fe=0),G[z]=H(O[z],O[ie],O[fe]);let K=[],oe,$=G.concat();for(let z=0,Z=F;z<Z;z++){let ie=P[z];oe=[];for(let fe=0,le=ie.length,Oe=le-1,Pe=fe+1;fe<le;fe++,Oe++,Pe++)Oe===le&&(Oe=0),Pe===le&&(Pe=0),oe[fe]=H(ie[fe],ie[Oe],ie[Pe]);K.push(oe),$=$.concat(oe)}let pe;if(m===0)pe=hs.triangulateShape(O,P);else{let z=[],Z=[];for(let ie=0;ie<m;ie++){let fe=ie/m,le=f*Math.cos(fe*Math.PI/2),Oe=p*Math.sin(fe*Math.PI/2)+b;for(let Pe=0,st=O.length;Pe<st;Pe++){let ht=V(O[Pe],G[Pe],Oe);Ae(ht.x,ht.y,-le),fe===0&&z.push(ht)}for(let Pe=0,st=F;Pe<st;Pe++){let ht=P[Pe];oe=K[Pe];let yt=[];for(let k=0,vn=ht.length;k<vn;k++){let gt=V(ht[k],oe[k],Oe);Ae(gt.x,gt.y,-le),fe===0&&yt.push(gt)}fe===0&&Z.push(yt)}}pe=hs.triangulateShape(z,Z)}let q=pe.length,de=p+b;for(let z=0;z<N;z++){let Z=d?V(E[z],$[z],de):E[z];_?(x.copy(w.normals[0]).multiplyScalar(Z.x),S.copy(w.binormals[0]).multiplyScalar(Z.y),M.copy(y[0]).add(x).add(S),Ae(M.x,M.y,M.z)):Ae(Z.x,Z.y,0)}for(let z=1;z<=h;z++)for(let Z=0;Z<N;Z++){let ie=d?V(E[Z],$[Z],de):E[Z];_?(x.copy(w.normals[z]).multiplyScalar(ie.x),S.copy(w.binormals[z]).multiplyScalar(ie.y),M.copy(y[z]).add(x).add(S),Ae(M.x,M.y,M.z)):Ae(ie.x,ie.y,u/h*z)}for(let z=m-1;z>=0;z--){let Z=z/m,ie=f*Math.cos(Z*Math.PI/2),fe=p*Math.sin(Z*Math.PI/2)+b;for(let le=0,Oe=O.length;le<Oe;le++){let Pe=V(O[le],G[le],fe);Ae(Pe.x,Pe.y,u+ie)}for(let le=0,Oe=P.length;le<Oe;le++){let Pe=P[le];oe=K[le];for(let st=0,ht=Pe.length;st<ht;st++){let yt=V(Pe[st],oe[st],fe);_?Ae(yt.x,yt.y+y[h-1].y,y[h-1].x+ie):Ae(yt.x,yt.y,u+ie)}}}xe(),me();function xe(){let z=s.length/3;if(d){let Z=0,ie=N*Z;for(let fe=0;fe<q;fe++){let le=pe[fe];ot(le[2]+ie,le[1]+ie,le[0]+ie)}Z=h+m*2,ie=N*Z;for(let fe=0;fe<q;fe++){let le=pe[fe];ot(le[0]+ie,le[1]+ie,le[2]+ie)}}else{for(let Z=0;Z<q;Z++){let ie=pe[Z];ot(ie[2],ie[1],ie[0])}for(let Z=0;Z<q;Z++){let ie=pe[Z];ot(ie[0]+N*h,ie[1]+N*h,ie[2]+N*h)}}n.addGroup(z,s.length/3-z,0)}function me(){let z=s.length/3,Z=0;ae(O,Z),Z+=O.length;for(let ie=0,fe=P.length;ie<fe;ie++){let le=P[ie];ae(le,Z),Z+=le.length}n.addGroup(z,s.length/3-z,1)}function ae(z,Z){let ie=z.length;for(;--ie>=0;){let fe=ie,le=ie-1;le<0&&(le=z.length-1);for(let Oe=0,Pe=h+m*2;Oe<Pe;Oe++){let st=N*Oe,ht=N*(Oe+1),yt=Z+fe+st,k=Z+le+st,vn=Z+le+ht,gt=Z+fe+ht;Ve(yt,k,vn,gt)}}}function Ae(z,Z,ie){l.push(z),l.push(Z),l.push(ie)}function ot(z,Z,ie){ct(z),ct(Z),ct(ie);let fe=s.length/3,le=v.generateTopUV(n,s,fe-3,fe-2,fe-1);_t(le[0]),_t(le[1]),_t(le[2])}function Ve(z,Z,ie,fe){ct(z),ct(Z),ct(fe),ct(Z),ct(ie),ct(fe);let le=s.length/3,Oe=v.generateSideWallUV(n,s,le-6,le-3,le-2,le-1);_t(Oe[0]),_t(Oe[1]),_t(Oe[3]),_t(Oe[1]),_t(Oe[2]),_t(Oe[3])}function ct(z){s.push(l[z*3+0]),s.push(l[z*3+1]),s.push(l[z*3+2])}function _t(z){r.push(z.x),r.push(z.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return O1(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Mf[s.type]().fromJSON(s)),new i(n,e.options)}},U1={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new se(r,a),new se(o,l),new se(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],b=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new se(a,1-l),new se(c,1-u),new se(d,1-p),new se(b,1-g)]:[new se(o,1-l),new se(h,1-u),new se(f,1-p),new se(m,1-g)]}};function O1(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Zr=class i extends bt{constructor(e=[new se(0,-.5),new se(.5,0),new se(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Ze(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new R,d=new se,f=new R,p=new R,b=new R,m=0,g=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,f.x=g*1,f.y=-m,f.z=g*0,b.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:b.normalize(),l.push(b.x,b.y,b.z);break;default:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=b.x,f.y+=b.y,f.z+=b.z,f.normalize(),l.push(f.x,f.y,f.z),b.copy(p)}for(let v=0;v<=t;v++){let y=n+v*h*s,_=Math.sin(y),w=Math.cos(y);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*_,u.y=e[S].y,u.z=e[S].x*w,a.push(u.x,u.y,u.z),d.x=v/t,d.y=S/(e.length-1),o.push(d.x,d.y);let x=l[3*S+0]*_,M=l[3*S+1],C=l[3*S+0]*w;c.push(x,M,C)}}for(let v=0;v<t;v++)for(let y=0;y<e.length-1;y++){let _=y+v*e.length,w=_,S=_+e.length,x=_+e.length+1,M=_+1;r.push(w,S,M),r.push(x,M,S)}this.setIndex(r),this.setAttribute("position",new Le(a,3)),this.setAttribute("uv",new Le(o,2)),this.setAttribute("normal",new Le(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Ni=class i extends bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],b=[],m=[];for(let g=0;g<h;g++){let v=g*d-a;for(let y=0;y<c;y++){let _=y*u-r;p.push(_,-v,0),b.push(0,0,1),m.push(y/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let y=v+c*g,_=v+c*(g+1),w=v+1+c*(g+1),S=v+1+c*g;f.push(y,_,S),f.push(_,w,S)}this.setIndex(f),this.setAttribute("position",new Le(p,3)),this.setAttribute("normal",new Le(b,3)),this.setAttribute("uv",new Le(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},no=class i extends bt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/s,f=new R,p=new se;for(let b=0;b<=s;b++){for(let m=0;m<=n;m++){let g=r+m/n*a;f.x=u*Math.cos(g),f.y=u*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}u+=d}for(let b=0;b<s;b++){let m=b*(n+1);for(let g=0;g<n;g++){let v=g+m,y=v,_=v+n+1,w=v+n+2,S=v+1;o.push(y,_,S),o.push(_,w,S)}}this.setIndex(o),this.setAttribute("position",new Le(l,3)),this.setAttribute("normal",new Le(c,3)),this.setAttribute("uv",new Le(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},or=class i extends bt{constructor(e=new si([new se(0,.5),new se(-.5,-.5),new se(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Le(s,3)),this.setAttribute("normal",new Le(r,3)),this.setAttribute("uv",new Le(a,2));function c(h){let u=s.length/3,d=h.extractPoints(t),f=d.shape,p=d.holes;hs.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let v=p[m];hs.isClockWise(v)===!0&&(p[m]=v.reverse())}let b=hs.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let v=p[m];f=f.concat(v)}for(let m=0,g=f.length;m<g;m++){let v=f[m];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let m=0,g=b.length;m<g;m++){let v=b[m],y=v[0]+u,_=v[1]+u,w=v[2]+u;n.push(y,_,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return B1(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function B1(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Fs=class i extends bt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new R,d=new R,f=[],p=[],b=[],m=[];for(let g=0;g<=n;g++){let v=[],y=g/n,_=a+y*o,w=e*Math.cos(_),S=Math.sqrt(e*e-w*w),x=0;g===0&&a===0?x=.5/t:g===n&&l===Math.PI&&(x=-.5/t);for(let M=0;M<=t;M++){let C=M/t,E=s+C*r;u.x=-S*Math.cos(E),u.y=w,u.z=S*Math.sin(E),p.push(u.x,u.y,u.z),d.copy(u).normalize(),b.push(d.x,d.y,d.z),m.push(C+x,1-y),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){let y=h[g][v+1],_=h[g][v],w=h[g+1][v],S=h[g+1][v+1];(g!==0||a>0)&&f.push(y,_,S),(g!==n-1||l<Math.PI)&&f.push(_,w,S)}this.setIndex(f),this.setAttribute("position",new Le(p,3)),this.setAttribute("normal",new Le(b,3)),this.setAttribute("uv",new Le(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Il=class extends bt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,s=new R,r=new R;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start,f=u.count;for(let p=d,b=Math.min(o.count,d+f);p<b;p+=3)for(let m=0;m<3;m++){let g=o.getX(p+m),v=o.getX(p+(m+1)%3);s.fromBufferAttribute(a,g),r.fromBufferAttribute(a,v),Z0(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;s.fromBufferAttribute(a,h),r.fromBufferAttribute(a,u),Z0(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Le(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Z0(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)===!0||t.has(s)===!0?!1:(t.add(n),t.add(s),!0)}function sa(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if($0(s))s.isRenderTargetTexture?(ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if($0(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Zn(i){let e={};for(let t=0;t<i.length;t++){let n=sa(i[t]);for(let s in n)e[s]=n[s]}return e}function $0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function k1(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function cp(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}var bs={clone:sa,merge:Zn},z1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,G1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tn=class extends di{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=z1,this.fragmentShader=G1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sa(e.uniforms),this.uniformsGroups=k1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new De().setHex(s.value);break;case"v2":this.uniforms[n].value=new se().fromArray(s.value);break;case"v3":this.uniforms[n].value=new R().fromArray(s.value);break;case"v4":this.uniforms[n].value=new lt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new et().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ge().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Fh=class extends tn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Jt=class extends di{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Du,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},An=class extends Jt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new se(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new De(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new De(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new De(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Ze(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Di('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Di('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Uh=class extends di{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Oh=class extends di{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ir(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function nl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function V1(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Q0(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function H1(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var fs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Bh=class extends fs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Br,endingEnd:Br}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case kr:r=e,o=2*t-n;break;case ol:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case kr:a=e,l=2*n-t;break;case ol:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),b=p*p,m=b*p,g=-d*m+2*d*b-d*p,v=(1+d)*m+(-1.5-2*d)*b+(-.5+d)*p+1,y=(-1-f)*m+(1.5+f)*b+.5*p,_=f*m-f*b;for(let w=0;w!==o;++w)r[w]=g*a[h+w]+v*a[c+w]+y*a[l+w]+_*a[u+w];return r}},Ll=class extends fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},kh=class extends fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},zh=class extends fs{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(s-t),b=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*b+a[l+m]*p;return r}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let b=a[c+p],m=a[l+p],g=f*d+p*2,v=u[g],y=u[g+1],_=e*d+p*2,w=h[_],S=h[_+1],x=q1(n,t,v,w,s);r[p]=Jg(x,b,y,S,m)}return r}};function Jg(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function W1(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function q1(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Jg(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=W1(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var fi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ir(t,this.TimeBufferType),this.values=ir(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ir(e.times,Array),values:ir(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),nl(e.settings)&&(n.settings={inTangents:ir(e.settings.inTangents,Array),outTangents:ir(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new kh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Bh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new zh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case zr:t=this.InterpolantFactoryMethodDiscrete;break;case Gr:t=this.InterpolantFactoryMethodLinear;break;case ph:t=this.InterpolantFactoryMethodSmooth;break;case yf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zr;case this.InterpolantFactoryMethodLinear:return Gr;case this.InterpolantFactoryMethodSmooth:return ph;case this.InterpolantFactoryMethodBezier:return yf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;nl(this.settings)&&(eg(this.settings.inTangents,e),eg(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;nl(this.settings)&&(tg(this.settings.inTangents,e),tg(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Xe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Xe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Xe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Xe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Cv(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Xe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ph,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let b=t[u+p];if(b!==t[d+p]||b!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,nl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function eg(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function tg(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}fi.prototype.ValueTypeName="";fi.prototype.TimeBufferType=Float32Array;fi.prototype.ValueBufferType=Float32Array;fi.prototype.DefaultInterpolation=Gr;var Us=class extends fi{constructor(e,t,n){super(e,t,n)}};Us.prototype.ValueTypeName="bool";Us.prototype.ValueBufferType=Array;Us.prototype.DefaultInterpolation=zr;Us.prototype.InterpolantFactoryMethodLinear=void 0;Us.prototype.InterpolantFactoryMethodSmooth=void 0;var Dl=class extends fi{constructor(e,t,n,s){super(e,t,n,s)}};Dl.prototype.ValueTypeName="color";var Os=class extends fi{constructor(e,t,n,s){super(e,t,n,s)}};Os.prototype.ValueTypeName="number";var Gh=class extends fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)wt.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ji=class extends fi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Gh(this.times,this.values,this.getValueSize(),e)}};Ji.prototype.ValueTypeName="quaternion";Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Bs=class extends fi{constructor(e,t,n){super(e,t,n)}};Bs.prototype.ValueTypeName="string";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=zr;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends fi{constructor(e,t,n,s){super(e,t,n,s)}};ps.prototype.ValueTypeName="vector";var ks=class{constructor(e="",t=-1,n=[],s=Lu){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=es(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(j1(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(fi.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=V1(l);l=Q0(l,1,h),c=Q0(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Os(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function X1(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Os;case"vector":case"vector2":case"vector3":case"vector4":return ps;case"color":return Dl;case"quaternion":return Ji;case"bool":case"boolean":return Us;case"string":return Bs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function j1(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=X1(i.type);if(i.times===void 0){let n=[],s=[];H1(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),nl(i.settings)&&(t.settings={inTangents:ir(i.settings.inTangents,Float32Array),outTangents:ir(i.settings.outTangents,Float32Array)}),t}var us={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(ng(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!ng(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function ng(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Vh=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Zg=new Vh,ms=class{constructor(e){this.manager=e!==void 0?e:Zg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ms.DEFAULT_MATERIAL_NAME="__DEFAULT";var Is={},Ef=class extends Error{constructor(e,t){super(e),this.response=t}},io=class extends ms{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=us.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Is[e]!==void 0){Is[e].push({onLoad:t,onProgress:n,onError:s});return}Is[e]=[],Is[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&ze("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Is[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,b=0,m=new ReadableStream({start(g){v();function v(){u.read().then(({done:y,value:_})=>{if(y)g.close();else{b+=_.byteLength;let w=new ProgressEvent("progress",{lengthComputable:p,loaded:b,total:f});for(let S=0,x=h.length;S<x;S++){let M=h[S];M.onProgress&&M.onProgress(w)}g.enqueue(_),v()}},y=>{g.error(y)})}}});return new Response(m)}else throw new Ef(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{us.add(`file:${e}`,c);let h=Is[e];delete Is[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Is[e];if(h===void 0)throw this.manager.itemError(e),c;delete Is[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ba=new WeakMap,Hh=class extends ms{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=us.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=Ba.get(a);u===void 0&&(u=[],Ba.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=ja("img");function l(){h(),t&&t(this);let u=Ba.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Ba.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),us.remove(`image:${e}`);let d=Ba.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}Ba.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),us.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var $r=class extends ms{constructor(e){super(e)}load(e,t,n,s){let r=new gn,a=new Hh(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},so=class extends en{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var xf=new Ge,ig=new R,sg=new R,ro=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.mapType=pi,this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ki,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ig.setFromMatrixPosition(e.matrixWorld),t.position.copy(ig),sg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(sg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){xf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(xf,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Xa||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(xf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},hh=new R,uh=new wt,cs=new R,zs=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=Li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(hh,uh,cs),cs.x===1&&cs.y===1&&cs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hh,uh,cs.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(hh,uh,cs),cs.x===1&&cs.y===1&&cs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hh,uh,cs.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},nr=new R,rg=new se,ag=new se,pn=class extends zs{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Vr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(il*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vr*2*Math.atan(Math.tan(il*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){nr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(nr.x,nr.y).multiplyScalar(-e/nr.z),nr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(nr.x,nr.y).multiplyScalar(-e/nr.z)}getViewSize(e,t){return this.getViewBounds(e,rg,ag),t.subVectors(ag,rg)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(il*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Rf=class extends ro{constructor(){super(new pn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Vr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Nl=class extends so{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Rf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Cf=class extends ro{constructor(){super(new pn(90,1,.5,500)),this.isPointLightShadow=!0}},Fl=class extends so{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Cf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Zi=class extends zs{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Pf=class extends ro{constructor(){super(new Zi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qr=class extends so{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new Pf}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Gs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Fi=class extends bt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},lr=class extends Hr{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var bf=new WeakMap,Ul=class extends ms{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&ze("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&ze("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=us.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{bf.has(a)===!0?(s&&s(bf.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return us.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),bf.set(l,c),us.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});us.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ka=-90,za=1,ao=class extends en{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new pn(ka,za,e,t);s.layers=this.layers,this.add(s);let r=new pn(ka,za,e,t);r.layers=this.layers,this.add(r);let a=new pn(ka,za,e,t);a.layers=this.layers,this.add(a);let o=new pn(ka,za,e,t);o.layers=this.layers,this.add(o);let l=new pn(ka,za,e,t);l.layers=this.layers,this.add(l);let c=new pn(ka,za,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Li)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Xa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Wh=class extends pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var qh=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){wt.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let a=this._workIndex*r;wt.multiplyQuaternionsFlat(e,a,e,t,e,n),wt.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){let a=1-s;for(let o=0;o!==r;++o){let l=t+o;e[l]=e[l]*a+e[n+o]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*s}}},hp="\\[\\]\\.:\\/",K1=new RegExp("["+hp+"]","g"),up="[^"+hp+"]",Y1="[^"+hp.replace("\\.","")+"]",J1=/((?:WC+[\/:])*)/.source.replace("WC",up),Z1=/(WCOD+)?/.source.replace("WCOD",Y1),$1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",up),Q1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",up),e_=new RegExp("^"+J1+Z1+$1+Q1+"$"),t_=["material","materials","bones","map"],dh=["__proto__","constructor","prototype"],If=class{constructor(e,t,n){let s=n||Ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ut=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(K1,"")}static parseTrackName(e){let t=e_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);t_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(dh.includes(n)||dh.includes(t.objectIndex)||dh.includes(s)||dh.includes(r)){Xe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Xe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Xe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ut.Composite=If;Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray];Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Xh=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,a=r.length,o=new Array(a),l={endingStart:Br,endingEnd:Br};for(let c=0;c!==a;++c){let h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Jl,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Lg:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case Lu:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,a=n===Iu;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===Pu){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings,r=s.endingStart,a=s.endingEnd;if(n?(s.endingStart=kr,s.endingEnd=kr):(e?s.endingStart=this.zeroSlopeAtStart?kr:Br:s.endingStart=ol,t?s.endingEnd=this.zeroSlopeAtEnd?kr:Br:s.endingEnd=ol),s.endingStart!==r||s.endingEnd!==a){let o=this._interpolants;for(let l=0,c=o.length;l!==c;++l)o[l]._cachedIndex=0}}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=n,this}},n_=new Float32Array(1),Ol=class extends Xi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c.get(l);h===void 0&&(h=new Map,c.set(l,h));for(let u=0;u!==r;++u){let d=s[u],f=d.name,p=h.get(f);if(p!==void 0)++p.referenceCount,a[u]=p;else{if(p=a[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,f));continue}let b=t&&t._propertyBindings[u].binding.parsedPath;p=new qh(Ut.create(n,f,b),d.ValueTypeName,d.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,f),a[u]=p}o[u].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip.get(s);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,a=r.get(t);if(a===void 0)a={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,a);else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a.get(r),l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,d=(e._localRoot||this._root).uuid;u.delete(d),l.length===0&&a.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,a=s.get(t);a===void 0&&(a=new Map,s.set(t,a)),a.set(n,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a.get(s),l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),o.delete(r),o.size===0&&a.delete(s)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Ll(new Float32Array(2),new Float32Array(2),1,n_),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,a=typeof e=="string"?ks.findByName(s,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip.get(o),c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Lu),l!==void 0){let u=l.actionByRoot.get(r);if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new Xh(this,a,t,n);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?ks.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip.get(a);return o!==void 0&&o.actionByRoot.get(s)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s.get(n);if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}s.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a of n.values()){let o=a.actionByRoot.get(t);o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}let s=this._bindingsByRootAndName,r=s.get(t);if(r!==void 0)for(let a of r.values())a.restoreOriginalState(),this._removeInactiveBinding(a)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Lf=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var og=new R,fh=new R,Ga=new R,Va=new R,vf=new R,i_=new R,s_=new R,Bl=class{constructor(e=new R,t=new R){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){og.subVectors(e,this.start),fh.subVectors(this.end,this.start);let n=fh.dot(fh);if(n===0)return 0;let r=fh.dot(og)/n;return t&&(r=Ze(r,0,1)),r}closestPointToPoint(e,t,n){let s=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=i_,n=s_){let s=10000000000000001e-32,r,a,o=this.start,l=e.start,c=this.end,h=e.end;Ga.subVectors(c,o),Va.subVectors(h,l),vf.subVectors(o,l);let u=Ga.dot(Ga),d=Va.dot(Va),f=Va.dot(vf);if(u<=s&&d<=s)return t.copy(o),n.copy(l),t.distanceToSquared(n);if(u<=s)r=0,a=f/d,a=Ze(a,0,1);else{let p=Ga.dot(vf);if(d<=s)a=0,r=Ze(-p/u,0,1);else{let b=Ga.dot(Va),m=u*d-b*b;m!==0?r=Ze((b*f-p*d)/m,0,1):r=0,a=(b*r+f)/d,a<0?(a=0,r=Ze(-p/u,0,1)):a>1&&(a=1,r=Ze((b-p)/u,0,1))}}return t.copy(o).addScaledVector(Ga,r),n.copy(l).addScaledVector(Va,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function dp(i,e,t,n){let s=r_(n);switch(t){case Jf:return i*e;case uo:return i*e/s.components*s.byteLength;case Zh:return i*e/s.components*s.byteLength;case hr:return i*e*2/s.components*s.byteLength;case $h:return i*e*2/s.components*s.byteLength;case Zf:return i*e*3/s.components*s.byteLength;case mi:return i*e*4/s.components*s.byteLength;case Qh:return i*e*4/s.components*s.byteLength;case Wl:case ql:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xl:case jl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tu:case iu:return Math.max(i,16)*Math.max(e,8)/4;case eu:case nu:return Math.max(i,8)*Math.max(e,8)/2;case su:case ru:case ou:case lu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case au:case Kl:case cu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case hu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case uu:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case du:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case fu:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case pu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case mu:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case gu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case xu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case bu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case vu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case _u:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case yu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Su:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Mu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case wu:case Tu:case Au:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Eu:case Ru:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Yl:case Cu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function r_(i){switch(i){case pi:case Xf:return{byteLength:1,components:1};case ho:case jf:case En:return{byteLength:2,components:1};case Yh:case Jh:return{byteLength:2,components:4};case $i:case Kh:case wn:return{byteLength:4,components:1};case Kf:case Yf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function vx(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function o_(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){let b=d[f],m=d[p];m.start<=b.start+b.count+1?b.count=Math.max(b.count,m.start+m.count-b.start):(++f,d[f]=m)}d.length=f+1;for(let p=0,b=d.length;p<b;p++){let m=d[p];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var l_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,c_=`#ifdef USE_ALPHAHASH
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
#endif`,h_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,u_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,d_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,f_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,p_=`#ifdef USE_AOMAP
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
#endif`,m_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,g_=`#ifdef USE_BATCHING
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
#endif`,x_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,b_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,v_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,__=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,y_=`#ifdef USE_IRIDESCENCE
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
#endif`,S_=`#ifdef USE_BUMPMAP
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
#endif`,M_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,w_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,T_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,A_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,E_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,R_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,C_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,P_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,I_=`#define PI 3.141592653589793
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
} // validated`,L_=`vec3 transformedNormal = objectNormal;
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
#endif`,D_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,N_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,F_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,U_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,O_="gl_FragColor = linearToOutputTexel( gl_FragColor );",B_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,k_=`#ifdef USE_ENVMAP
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
#endif`,z_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,G_=`#ifdef USE_ENVMAP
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
#endif`,V_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,H_=`#ifdef USE_ENVMAP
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
#endif`,W_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,q_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,X_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,j_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,K_=`#ifdef USE_GRADIENTMAP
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
}`,Y_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,J_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Z_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Q_=`#ifdef USE_ANISOTROPY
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
#endif`,ey=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ty=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ny=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,iy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sy=`PhysicalMaterial material;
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
#endif`,ry=`uniform sampler2D dfgLUT;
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
}`,ay=`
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
#endif`,oy=`#if defined( RE_IndirectDiffuse )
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
#endif`,ly=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,hy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,uy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,py=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,my=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xy=`#if defined( USE_POINTS_UV )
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
#endif`,by=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_y=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yy=`#if defined( USE_MORPHCOLORS )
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
#endif`,Sy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,My=`#ifdef USE_MORPHTARGETS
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
#endif`,wy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ty=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ay=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ey=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ry=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Py=`#ifdef USE_NORMALMAP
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
#endif`,Iy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ly=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ny=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Uy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Oy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,By=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ky=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xy=`float getShadowMask() {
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
}`,jy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ky=`#ifdef USE_SKINNING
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
#endif`,Yy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jy=`#ifdef USE_SKINNING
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
#endif`,Zy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$y=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,eS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tS=`#ifdef USE_TRANSMISSION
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
#endif`,nS=`#ifdef USE_TRANSMISSION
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
#endif`,iS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,aS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,oS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lS=`uniform sampler2D t2D;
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
}`,cS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hS=`uniform float backgroundBlurriness;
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
}`,uS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fS=`#include <common>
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
}`,pS=`#if DEPTH_PACKING == 3200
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
}`,mS=`#define DISTANCE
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
}`,gS=`#define DISTANCE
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
}`,xS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vS=`uniform float scale;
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
}`,_S=`uniform vec3 diffuse;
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
}`,yS=`#include <common>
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
}`,SS=`uniform vec3 diffuse;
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
}`,MS=`#define LAMBERT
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
}`,wS=`#define LAMBERT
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
}`,TS=`#define MATCAP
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
}`,AS=`#define MATCAP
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
}`,ES=`#define NORMAL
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
}`,RS=`#define NORMAL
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
}`,CS=`#define PHONG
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
}`,PS=`#define PHONG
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
}`,IS=`#define STANDARD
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
}`,LS=`#define STANDARD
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
}`,DS=`#define TOON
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
}`,NS=`#define TOON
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
}`,FS=`uniform float size;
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
}`,US=`uniform vec3 diffuse;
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
}`,OS=`#include <common>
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
}`,BS=`uniform vec3 color;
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
}`,kS=`uniform float rotation;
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
}`,zS=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:l_,alphahash_pars_fragment:c_,alphamap_fragment:h_,alphamap_pars_fragment:u_,alphatest_fragment:d_,alphatest_pars_fragment:f_,aomap_fragment:p_,aomap_pars_fragment:m_,batching_pars_vertex:g_,batching_vertex:x_,begin_vertex:b_,beginnormal_vertex:v_,bsdfs:__,iridescence_fragment:y_,bumpmap_pars_fragment:S_,clipping_planes_fragment:M_,clipping_planes_pars_fragment:w_,clipping_planes_pars_vertex:T_,clipping_planes_vertex:A_,color_fragment:E_,color_pars_fragment:R_,color_pars_vertex:C_,color_vertex:P_,common:I_,defaultnormal_vertex:L_,displacementmap_pars_vertex:D_,displacementmap_vertex:N_,emissivemap_fragment:F_,emissivemap_pars_fragment:U_,colorspace_fragment:O_,colorspace_pars_fragment:B_,envmap_fragment:k_,envmap_common_pars_fragment:z_,envmap_pars_fragment:G_,envmap_pars_vertex:V_,envmap_physical_pars_fragment:Q_,envmap_vertex:H_,fog_vertex:W_,fog_pars_vertex:q_,fog_fragment:X_,fog_pars_fragment:j_,gradientmap_pars_fragment:K_,lightmap_pars_fragment:Y_,lights_lambert_fragment:J_,lights_lambert_pars_fragment:Z_,lights_pars_begin:$_,lights_toon_fragment:ey,lights_toon_pars_fragment:ty,lights_phong_fragment:ny,lights_phong_pars_fragment:iy,lights_physical_fragment:sy,lights_physical_pars_fragment:ry,lights_fragment_begin:ay,lights_fragment_maps:oy,lights_fragment_end:ly,lightprobes_pars_fragment:cy,logdepthbuf_fragment:hy,logdepthbuf_pars_fragment:uy,logdepthbuf_pars_vertex:dy,logdepthbuf_vertex:fy,map_fragment:py,map_pars_fragment:my,map_particle_fragment:gy,map_particle_pars_fragment:xy,metalnessmap_fragment:by,metalnessmap_pars_fragment:vy,morphinstance_vertex:_y,morphcolor_vertex:yy,morphnormal_vertex:Sy,morphtarget_pars_vertex:My,morphtarget_vertex:wy,normal_fragment_begin:Ty,normal_fragment_maps:Ay,normal_pars_fragment:Ey,normal_pars_vertex:Ry,normal_vertex:Cy,normalmap_pars_fragment:Py,clearcoat_normal_fragment_begin:Iy,clearcoat_normal_fragment_maps:Ly,clearcoat_pars_fragment:Dy,iridescence_pars_fragment:Ny,opaque_fragment:Fy,packing:Uy,premultiplied_alpha_fragment:Oy,project_vertex:By,dithering_fragment:ky,dithering_pars_fragment:zy,roughnessmap_fragment:Gy,roughnessmap_pars_fragment:Vy,shadowmap_pars_fragment:Hy,shadowmap_pars_vertex:Wy,shadowmap_vertex:qy,shadowmask_pars_fragment:Xy,skinbase_vertex:jy,skinning_pars_vertex:Ky,skinning_vertex:Yy,skinnormal_vertex:Jy,specularmap_fragment:Zy,specularmap_pars_fragment:$y,tonemapping_fragment:Qy,tonemapping_pars_fragment:eS,transmission_fragment:tS,transmission_pars_fragment:nS,uv_pars_fragment:iS,uv_pars_vertex:sS,uv_vertex:rS,worldpos_vertex:aS,background_vert:oS,background_frag:lS,backgroundCube_vert:cS,backgroundCube_frag:hS,cube_vert:uS,cube_frag:dS,depth_vert:fS,depth_frag:pS,distance_vert:mS,distance_frag:gS,equirect_vert:xS,equirect_frag:bS,linedashed_vert:vS,linedashed_frag:_S,meshbasic_vert:yS,meshbasic_frag:SS,meshlambert_vert:MS,meshlambert_frag:wS,meshmatcap_vert:TS,meshmatcap_frag:AS,meshnormal_vert:ES,meshnormal_frag:RS,meshphong_vert:CS,meshphong_frag:PS,meshphysical_vert:IS,meshphysical_frag:LS,meshtoon_vert:DS,meshtoon_frag:NS,points_vert:FS,points_frag:US,shadow_vert:OS,shadow_frag:BS,sprite_vert:kS,sprite_frag:zS},tc=class extends qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new vl(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new on(5,5,5),r=new tn({name:"CubemapFromEquirect",uniforms:sa(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bn,blending:ta});r.uniforms.tEquirect.value=t;let a=new je(s,r),o=t.minFilter;return t.minFilter===Yn&&(t.minFilter=mn),new ao(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Ou=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ao(1,10,null),this._boxMesh=new je(new on(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Vs||e.mapping===cr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$g(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$g(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Bu(i,e,t){return new tc(i,{minFilter:Yn,generateMipmaps:e,type:En,colorSpace:ni,depthBuffer:t})}function mo(i,e,t){return new tn({name:i,uniforms:e,vertexShader:tt.cube_vert,fragmentShader:t,side:Bn,blending:ta,depthTest:!1,depthWrite:!1})}function $g(i){return mo(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Qg(i){return mo(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var GS=256,ex=256,VS=512,mp=class{constructor(e){this._cubeMapGenerator=new Ou(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max($l(6/r),16),GS),o=Math.min(2*a,ex),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Bu(a,!1,!1),n.texture.minFilter=mn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=HS());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Vs||e.mapping===cr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max($l(s),ex),VS);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Bu(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function HS(){return mo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ye={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},ri={basic:{uniforms:Zn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:Zn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new De(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:Zn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:Zn([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:Zn([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new De(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:Zn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:Zn([ye.points,ye.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:Zn([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:Zn([ye.common,ye.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:Zn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:Zn([ye.sprite,ye.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:Zn([ye.common,ye.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:Zn([ye.lights,ye.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};ri.physical={uniforms:Zn([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var Fu={r:0,b:0,g:0},WS=new Ge,_x=new et;_x.set(-1,0,0,0,1,0,0,0,1);function qS(i,e,t,n,s,r){let a=new De(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function b(w){let S=w.isScene===!0?w.background:null;if(S&&S.isTexture){let x=S.mapping;(x===Vs||x===cr||x===Gl||x===Vl)&&w.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(w):S=e.get(S)}return S}function m(w){let S=w.background,x=f.get(w);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(w,x));let M=w.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==M){let C=S.image;if(!(C&&(S.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new mp(i)),x.renderTarget=p.fromTexture(S,M,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=M}return x.renderTarget.texture}function g(w){let S=!1,x=b(w);x===null?y(a,o):x&&x.isColor&&(y(x,1),S=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(w,S){let x=b(S);x&&x.isCubeTexture?(c===void 0&&(c=new je(new on(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:sa(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,C,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(WS.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(_x),c.material.toneMapped=ft.getTransfer(x.colorSpace)!==Dt,(h!==x||u!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new je(new Ni(2,2),new tn({name:"BackgroundMaterial",uniforms:sa(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:gs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ft.getTransfer(x.colorSpace)!==Dt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function y(w,S){w.getRGB(Fu,cp(i)),t.buffers.color.setClear(Fu.r,Fu.g,Fu.b,S,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(w,S=1){a.set(w),o=S,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,y(a,o)},render:g,addToRenderList:v,dispose:_}}function XS(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(P,I,D,F,O){let V=!1,N=u(P,F,D,I);r!==N&&(r=N,c(r.object)),V=f(P,F,D,O),V&&p(P,F,D,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,_(P,I,D,F),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function u(P,I,D,F){let O=F.wireframe===!0,V=n[I.id];V===void 0&&(V={},n[I.id]=V);let N=P.isInstancedMesh===!0?P.id:0,H=V[N];H===void 0&&(H={},V[N]=H);let G=H[D.id];G===void 0&&(G={},H[D.id]=G);let K=G[O];return K===void 0&&(K=d(l()),G[O]=K),K}function d(P){let I=[],D=[],F=[];for(let O=0;O<t;O++)I[O]=0,D[O]=0,F[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:D,attributeDivisors:F,object:P,attributes:{},index:null}}function f(P,I,D,F){let O=r.attributes,V=I.attributes,N=0,H=D.getAttributes();for(let G in H)if(H[G].location>=0){let oe=O[G],$=V[G];if($===void 0&&(G==="instanceMatrix"&&P.instanceMatrix&&($=P.instanceMatrix),G==="instanceColor"&&P.instanceColor&&($=P.instanceColor)),oe===void 0||oe.attribute!==$||$&&oe.data!==$.data)return!0;N++}return r.attributesNum!==N||r.index!==F}function p(P,I,D,F){let O={},V=I.attributes,N=0,H=D.getAttributes();for(let G in H)if(H[G].location>=0){let oe=V[G];oe===void 0&&(G==="instanceMatrix"&&P.instanceMatrix&&(oe=P.instanceMatrix),G==="instanceColor"&&P.instanceColor&&(oe=P.instanceColor));let $={};$.attribute=oe,oe&&oe.data&&($.data=oe.data),O[G]=$,N++}r.attributes=O,r.attributesNum=N,r.index=F}function b(){let P=r.newAttributes;for(let I=0,D=P.length;I<D;I++)P[I]=0}function m(P){g(P,0)}function g(P,I){let D=r.newAttributes,F=r.enabledAttributes,O=r.attributeDivisors;D[P]=1,F[P]===0&&(i.enableVertexAttribArray(P),F[P]=1),O[P]!==I&&(i.vertexAttribDivisor(P,I),O[P]=I)}function v(){let P=r.newAttributes,I=r.enabledAttributes;for(let D=0,F=I.length;D<F;D++)I[D]!==P[D]&&(i.disableVertexAttribArray(D),I[D]=0)}function y(P,I,D,F,O,V,N){N===!0?i.vertexAttribIPointer(P,I,D,O,V):i.vertexAttribPointer(P,I,D,F,O,V)}function _(P,I,D,F){b();let O=F.attributes,V=D.getAttributes(),N=I.defaultAttributeValues;for(let H in V){let G=V[H];if(G.location>=0){let K=O[H];if(K===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(K=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(K=P.instanceColor)),K!==void 0){let oe=K.normalized,$=K.itemSize,pe=e.get(K);if(pe===void 0)continue;let q=pe.buffer,de=pe.type,xe=pe.bytesPerElement,me=de===i.INT||de===i.UNSIGNED_INT||K.gpuType===Kh;if(K.isInterleavedBufferAttribute){let ae=K.data,Ae=ae.isInterleavedBuffer===!0?ae.stride:ae.itemSize,ot=K.offset;if(ae.isInstancedInterleavedBuffer||ae.isInstancedBufferAttribute){for(let Ve=0;Ve<G.locationSize;Ve++)g(G.location+Ve,ae.meshPerAttribute);P.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Ve=0;Ve<G.locationSize;Ve++)m(G.location+Ve);i.bindBuffer(i.ARRAY_BUFFER,q);for(let Ve=0;Ve<G.locationSize;Ve++)y(G.location+Ve,$/G.locationSize,de,oe,Ae*xe,(ot+$/G.locationSize*Ve)*xe,me)}else{if(K.isInstancedBufferAttribute){for(let ae=0;ae<G.locationSize;ae++)g(G.location+ae,K.meshPerAttribute);P.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ae=0;ae<G.locationSize;ae++)m(G.location+ae);i.bindBuffer(i.ARRAY_BUFFER,q);for(let ae=0;ae<G.locationSize;ae++)y(G.location+ae,$/G.locationSize,de,oe,$*xe,$/G.locationSize*ae*xe,me)}}else if(N!==void 0){let oe=N[H];if(oe!==void 0)switch(oe.length){case 2:i.vertexAttrib2fv(G.location,oe);break;case 3:i.vertexAttrib3fv(G.location,oe);break;case 4:i.vertexAttrib4fv(G.location,oe);break;default:i.vertexAttrib1fv(G.location,oe)}}}}v()}function w(){C();for(let P in n){let I=n[P];for(let D in I){let F=I[D];for(let O in F){let V=F[O];for(let N in V)h(V[N].object),delete V[N];delete F[O]}}delete n[P]}}function S(P){if(n[P.id]===void 0)return;let I=n[P.id];for(let D in I){let F=I[D];for(let O in F){let V=F[O];for(let N in V)h(V[N].object),delete V[N];delete F[O]}}delete n[P.id]}function x(P){for(let I in n){let D=n[I];for(let F in D){let O=D[F];if(O[P.id]===void 0)continue;let V=O[P.id];for(let N in V)h(V[N].object),delete V[N];delete O[P.id]}}}function M(P){for(let I in n){let D=n[I],F=P.isInstancedMesh===!0?P.id:0,O=D[F];if(O!==void 0){for(let V in O){let N=O[V];for(let H in N)h(N[H].object),delete N[H];delete O[V]}delete D[F],Object.keys(D).length===0&&delete n[I]}}}function C(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:b,enableAttribute:m,disableUnusedAttributes:v}}function jS(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function KS(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==mi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let M=x===En&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==pi&&x!==wn&&!M&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(ze("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:b,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,maxSamples:w,samples:S}}function YS(i){let e=this,t=null,n=0,s=!1,r=!1,a=new yi,o=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,b=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,y=v*4,_=g.clippingState||null;l.value=_,_=h(p,d,y,f);for(let w=0;w!==y;++w)_[w]=t[w];g.clippingState=_,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let b=u!==null?u.length:0,m=null;if(b!==0){if(m=l.value,p!==!0||m===null){let g=f+b*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let y=0,_=f;y!==b;++y,_+=4)a.copy(u[y]).applyMatrix4(v,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}var tx=256,JS=3,ZS=20,yx=256,Sx=16,$S=3,QS=new R,eM=new De,ur=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ou(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=QS}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor(eM));let m=new ao(n,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=b,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(tx,$l(e))}_fromTexture(e,t){e.mapping===Vs||e.mapping===cr?this._setSize(e.image.length===0?tx:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Bu(e,!1,!1),n=Math.log2(e)-JS;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Bu(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=tM(),this._integrationMaterial=nM());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Sx);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-$S)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(yx*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=iM());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function tM(){return mo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${yx}u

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
	`)}function nM(){return mo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Sx}},`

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
	`)}function iM(){return mo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ZS}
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
	`)}function sM(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Gl||f===Vl)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let b=new tc(p.height);return b.fromEquirectangularTexture(i,d),e.set(d,b),d.addEventListener("dispose",c),o(b.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Gl||f===Vl,b=f===Vs||f===cr;if(p||b){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new ur(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return p&&v&&v.height>0||b&&v&&l(v)?(n===null&&(n=new ur(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===Gl?d.mapping=Vs:f===Vl&&(d.mapping=cr),d}function l(d){let f=0,p=6;for(let b=0;b<p;b++)d[b]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function rM(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Di("WebGLRenderer: "+n+" extension not supported."),s}}}function aM(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let b=r.get(p);b&&(e.remove(b),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function h(p){let b=p.attributes;for(let m in b)e.update(b[m],i.ARRAY_BUFFER)}function u(p){let b=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=b!==null?b.count:m.count-1,y=m.count>=65535?Za:sr,_=new y(Math.ceil(v/3)*6,1),w=_.array;if(b!==null){let x=b.array;g=b.version;for(let M=0,C=0;M<v;M+=3){let E=x[M+0],P=x[M+1],I=x[M+2];w[C++]=E,w[C++]=P,w[C++]=P,w[C++]=I,w[C++]=I,w[C++]=E}}else{g=m.version;for(let x=0,M=0;x<v;x+=3){let C=x+0,E=x+1,P=x+2;w[M++]=C,w[M++]=E,w[M++]=E,w[M++]=P,w[M++]=P,w[M++]=C}}_.version=g;let S=r.get(p);S&&e.remove(S),r.set(p,_)}function d(p){let b=r.get(p);if(b){let m=p.index;m!==null&&b.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let b=s[p].deref();b!==void 0&&l(b)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function oM(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let b=0;for(let m=0;m<f;m++)b+=d[m];t.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function lM(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Xe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function cM(i,e,t){let n=new WeakMap,s=new lt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let C=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],y=0;f===!0&&(y=1),p===!0&&(y=2),b===!0&&(y=3);let _=o.attributes.position.count*y,w=1;_>e.maxTextureSize&&(w=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let S=new Float32Array(_*w*4*u),x=new hl(S,_,w,u);x.type=wn,x.needsUpdate=!0;let M=y*4;for(let E=0;E<u;E++){let P=m[E],I=g[E],D=v[E],F=_*w*4*E;for(let O=0;O<P.count;O++){let V=O*M;f===!0&&(s.fromBufferAttribute(P,O),S[F+V+0]=s.x,S[F+V+1]=s.y,S[F+V+2]=s.z,S[F+V+3]=0),p===!0&&(s.fromBufferAttribute(I,O),S[F+V+4]=s.x,S[F+V+5]=s.y,S[F+V+6]=s.z,S[F+V+7]=0),b===!0&&(s.fromBufferAttribute(D,O),S[F+V+8]=s.x,S[F+V+9]=s.y,S[F+V+10]=s.z,S[F+V+11]=D.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new se(_,w)},n.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let b=0;b<c.length;b++)f+=c[b];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function hM(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var uM={[kf]:"LINEAR_TONE_MAPPING",[zf]:"REINHARD_TONE_MAPPING",[Gf]:"CINEON_TONE_MAPPING",[zl]:"ACES_FILMIC_TONE_MAPPING",[Hf]:"AGX_TONE_MAPPING",[Wf]:"NEUTRAL_TONE_MAPPING",[Vf]:"CUSTOM_TONE_MAPPING"};function dM(i,e,t,n,s,r){let a=new qt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new bt;h.setAttribute("position",new Le([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Le([0,2,0,0,2,0],2));let u=new Fh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new je(h,u),f=new Zi(-1,1,1,-1,0,1),p=null,b=null,m=!1,g,v=null,y=[],_=!1,w=performance.now();this.setSize=function(S,x){a.setSize(S,x),o!==null&&o.setSize(S,x),l!==null&&l.setSize(S,x);for(let M=0;M<y.length;M++){let C=y[M];C.setSize&&C.setSize(S,x)}},this.setEffects=function(S){y=S,_=y.length>0&&y[0].isRenderPass===!0;let x=a.width,M=a.height;y.length>0&&o===null&&(o=new qt(x,M,{type:En,depthBuffer:!1,stencilBuffer:!1}),l=new qt(x,M,{type:En,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&y.some(E=>E.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new Yi(x,M),r===!0&&(c.format=xs,c.type=ia)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let E=0;E<y.length;E++){let P=y[E];P.setSize&&P.setSize(x,M),C&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(S,x){if(m||S.toneMapping===Ui&&y.length===0)return!1;if(v=x,x!==null){let M=x.width,C=x.height;(a.width!==M||a.height!==C)&&this.setSize(M,C)}return _===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=Ui,!0},this.hasRenderPass=function(){return _},this.end=function(S){S.toneMapping=g,m=!0;let x=performance.now(),M=(x-w)/1e3;w=x;let C=a,E=o;for(let P=0;P<y.length;P++){let I=y[P];I.enabled!==!1&&(I.render(S,E,C,M),I.needsSwap!==!1&&(C=E,E=E===o?l:o))}if(p!==S.outputColorSpace||b!==S.toneMapping){p=S.outputColorSpace,b=S.toneMapping,u.defines={},ft.getTransfer(p)===Dt&&(u.defines.SRGB_TRANSFER="");let P=uM[b];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,S.setRenderTarget(v),S.render(d,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Mx=new gn,wx=new Yi(1,1),Tx=new _l(1),Ax=new hl,Ex=new Th,Rx=new vl,nx=[],ix=[],sx=new Float32Array(16),rx=new Float32Array(9),ax=new Float32Array(4);function go(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=nx[s];if(r===void 0&&(r=new Float32Array(s),nx[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Rn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Cn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function zu(i,e){let t=ix[e];t===void 0&&(t=new Int32Array(e),ix[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function fM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function pM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rn(t,e))return;i.uniform2fv(this.addr,e),Cn(t,e)}}function mM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rn(t,e))return;i.uniform3fv(this.addr,e),Cn(t,e)}}function gM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rn(t,e))return;i.uniform4fv(this.addr,e),Cn(t,e)}}function xM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Cn(t,e)}else{if(Rn(t,n))return;ax.set(n),i.uniformMatrix2fv(this.addr,!1,ax),Cn(t,n)}}function bM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Cn(t,e)}else{if(Rn(t,n))return;rx.set(n),i.uniformMatrix3fv(this.addr,!1,rx),Cn(t,n)}}function vM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Cn(t,e)}else{if(Rn(t,n))return;sx.set(n),i.uniformMatrix4fv(this.addr,!1,sx),Cn(t,n)}}function _M(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function yM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rn(t,e))return;i.uniform2iv(this.addr,e),Cn(t,e)}}function SM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rn(t,e))return;i.uniform3iv(this.addr,e),Cn(t,e)}}function MM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rn(t,e))return;i.uniform4iv(this.addr,e),Cn(t,e)}}function wM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function TM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rn(t,e))return;i.uniform2uiv(this.addr,e),Cn(t,e)}}function AM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rn(t,e))return;i.uniform3uiv(this.addr,e),Cn(t,e)}}function EM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rn(t,e))return;i.uniform4uiv(this.addr,e),Cn(t,e)}}function Gu(i){return i.version===0&&(i.compareFunction=tp,i.needsUpdate=!0),i}function RM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Gu(wx):r=Mx,t.setTexture2D(e||r,s)}function CM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ex,s)}function PM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Gu(Tx):r=Rx,t.setTextureCube(e||r,s)}function IM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ax,s)}function LM(i){switch(i){case 5126:return fM;case 35664:return pM;case 35665:return mM;case 35666:return gM;case 35674:return xM;case 35675:return bM;case 35676:return vM;case 5124:case 35670:return _M;case 35667:case 35671:return yM;case 35668:case 35672:return SM;case 35669:case 35673:return MM;case 5125:return wM;case 36294:return TM;case 36295:return AM;case 36296:return EM;case 35678:case 36198:case 36298:case 36306:case 35682:return RM;case 35679:case 36299:case 36307:return CM;case 35680:case 36300:case 36308:case 36293:return PM;case 36289:case 36303:case 36311:case 36292:return IM}}function DM(i,e){i.uniform1fv(this.addr,e)}function NM(i,e){let t=go(e,this.size,2);i.uniform2fv(this.addr,t)}function FM(i,e){let t=go(e,this.size,3);i.uniform3fv(this.addr,t)}function UM(i,e){let t=go(e,this.size,4);i.uniform4fv(this.addr,t)}function OM(i,e){let t=go(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function BM(i,e){let t=go(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function kM(i,e){let t=go(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function zM(i,e){i.uniform1iv(this.addr,e)}function GM(i,e){i.uniform2iv(this.addr,e)}function VM(i,e){i.uniform3iv(this.addr,e)}function HM(i,e){i.uniform4iv(this.addr,e)}function WM(i,e){i.uniform1uiv(this.addr,e)}function qM(i,e){i.uniform2uiv(this.addr,e)}function XM(i,e){i.uniform3uiv(this.addr,e)}function jM(i,e){i.uniform4uiv(this.addr,e)}function KM(i,e,t){let n=this.cache,s=e.length,r=zu(t,s);Rn(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Gu(wx):a=Mx;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function YM(i,e,t){let n=this.cache,s=e.length,r=zu(t,s);Rn(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ex,r[a])}function JM(i,e,t){let n=this.cache,s=e.length,r=zu(t,s);Rn(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Gu(Tx):a=Rx;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function ZM(i,e,t){let n=this.cache,s=e.length,r=zu(t,s);Rn(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Ax,r[a])}function $M(i){switch(i){case 5126:return DM;case 35664:return NM;case 35665:return FM;case 35666:return UM;case 35674:return OM;case 35675:return BM;case 35676:return kM;case 5124:case 35670:return zM;case 35667:case 35671:return GM;case 35668:case 35672:return VM;case 35669:case 35673:return HM;case 5125:return WM;case 36294:return qM;case 36295:return XM;case 36296:return jM;case 35678:case 36198:case 36298:case 36306:case 35682:return KM;case 35679:case 36299:case 36307:return YM;case 35680:case 36300:case 36308:case 36293:return JM;case 36289:case 36303:case 36311:case 36292:return ZM}}var gp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=LM(t.type)}},xp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$M(t.type)}},bp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},fp=/(\w+)(\])?(\[|\.)?/g;function ox(i,e){i.seq.push(e),i.map[e.id]=e}function QM(i,e,t){let n=i.name,s=n.length;for(fp.lastIndex=0;;){let r=fp.exec(n),a=fp.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ox(t,c===void 0?new gp(o,i,e):new xp(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new bp(o),ox(t,u)),t=u}}}var po=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);QM(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function lx(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var ew=37297,tw=0;function nw(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var cx=new et;function iw(i){ft._getMatrix(cx,ft.workingColorSpace,i);let e=`mat3( ${cx.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(i)){case ll:return[e,"LinearTransferOETF"];case Dt:return[e,"sRGBTransferOETF"];default:return ze("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function hx(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+nw(i.getShaderSource(e),o)}else return r}function sw(i,e){let t=iw(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var rw={[kf]:"Linear",[zf]:"Reinhard",[Gf]:"Cineon",[zl]:"ACESFilmic",[Hf]:"AgX",[Wf]:"Neutral",[Vf]:"Custom"};function aw(i,e){let t=rw[e];return t===void 0?(ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Uu=new R;function ow(){ft.getLuminanceCoefficients(Uu);let i=Uu.x.toFixed(4),e=Uu.y.toFixed(4),t=Uu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lw(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ec).join(`
`)}function cw(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function hw(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ec(i){return i!==""}function ux(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function dx(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var uw=/^[ \t]*#include +<([\w\d./]+)>/gm;function vp(i){return i.replace(uw,dw)}function dw(i,e){let t=tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return vp(t)}var fw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fx(i){return i.replace(fw,pw)}function pw(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function px(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var mw={[ea]:"SHADOWMAP_TYPE_PCF",[oo]:"SHADOWMAP_TYPE_VSM"};function gw(i){return mw[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var xw={[cr]:"ENVMAP_MODE_REFRACTION"};function bw(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":xw[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var vw={[Bf]:"ENVMAP_BLENDING_MULTIPLY",[Cg]:"ENVMAP_BLENDING_MIX",[Pg]:"ENVMAP_BLENDING_ADD"};function _w(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":vw[i.combine]||"ENVMAP_BLENDING_NONE"}function yw(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=gw(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=bw(t),u=_w(t),d=lw(t),f=cw(r),p=s.createProgram(),b,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ec).join(`
`),b.length>0&&(b+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ec).join(`
`),m.length>0&&(m+=`
`)):(b=[px(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ec).join(`
`),m=[px(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ui?"#define TONE_MAPPING":"",t.toneMapping!==Ui?tt.tonemapping_pars_fragment:"",t.toneMapping!==Ui?aw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,sw("linearToOutputTexel",t.outputColorSpace),ow(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ec).join(`
`)),a=vp(a),a=ux(a,t),a=dx(a,t),o=vp(o),o=ux(o,t),o=dx(o,t),a=fx(a),o=fx(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,b=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,m=["#define varying in",t.glslVersion===sp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===sp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+b+a,y=g+m+o,_=lx(s,s.VERTEX_SHADER,v),w=lx(s,s.FRAGMENT_SHADER,y);s.attachShader(p,_),s.attachShader(p,w),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(E){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(p)||"",I=s.getShaderInfoLog(_)||"",D=s.getShaderInfoLog(w)||"",F=P.trim(),O=I.trim(),V=D.trim(),N=!0,H=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,_,w);else{let G=hx(s,_,"vertex"),K=hx(s,w,"fragment");Xe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+F+`
`+G+`
`+K)}else F!==""?ze("WebGLProgram: Program Info Log:",F):(O===""||V==="")&&(H=!1);H&&(E.diagnostics={runnable:N,programLog:F,vertexShader:{log:O,prefix:b},fragmentShader:{log:V,prefix:m}})}s.deleteShader(_),s.deleteShader(w),x=new po(s,p),M=hw(s,p)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,ew)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=tw++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=w,this}var Sw=0,_p=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new yp(e),t.set(e,n)),n}},yp=class{constructor(e){this.id=Sw++,this.code=e,this.usedTimes=0}};function Mw(i){return i===hr||i===Kl||i===Yl}function ww(i,e,t,n,s,r){let a=new ul,o=new _p,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,M,C,E,P,I){let D=E.fog,F=P.geometry,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,N=e.get(x.envMap||O,V),H=d[x.type],G=n.precision;x.precision!==null&&(G=n.getMaxPrecision(x.precision),G!==x.precision&&ze("WebGLProgram.getParameters:",x.precision,"not supported, using",G,"instead."));let K=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,oe=K!==void 0?K.length:0,$=0;F.morphAttributes.position!==void 0&&($=1),F.morphAttributes.normal!==void 0&&($=2),F.morphAttributes.color!==void 0&&($=3);let pe,q,de,xe;if(H){let Re=ri[H];pe=Re.vertexShader,q=Re.fragmentShader}else{pe=x.vertexShader,q=x.fragmentShader;let Re=o.getVertexShaderStage(x),dt=o.getFragmentShaderStage(x);o.update(x,Re,dt),de=Re.id,xe=dt.id}let me=i.getRenderTarget(),ae=i.state.buffers.depth.getReversed(),Ae=P.isInstancedMesh===!0,ot=P.isBatchedMesh===!0,Ve=!!x.map,ct=!!x.matcap,_t=!!N,z=_t&&N.isPMREMTexture===!0,Z=!!x.aoMap,ie=!!x.lightMap,fe=!!x.bumpMap&&x.wireframe===!1,le=!!x.normalMap,Oe=!!x.displacementMap,Pe=!!x.emissiveMap,st=!!x.metalnessMap,ht=!!x.roughnessMap,yt=x.anisotropy>0,k=x.clearcoat>0,vn=x.diffuseRoughness>0,gt=x.dispersion>0,kt=x.retroreflectivity>0,be=x.iridescence>0,hn=x.sheen>0,qe=x.transmission>0,Je=yt&&!!x.anisotropyMap,L=k&&!!x.clearcoatMap,T=k&&!!x.clearcoatNormalMap,X=k&&!!x.clearcoatRoughnessMap,ce=vn&&!!x.diffuseRoughnessMap,re=be&&!!x.iridescenceMap,ve=be&&!!x.iridescenceThicknessMap,Se=hn&&!!x.sheenColorMap,te=hn&&!!x.sheenRoughnessMap,ne=!!x.specularMap,_e=!!x.specularColorMap,Ne=!!x.specularIntensityMap,U=qe&&!!x.transmissionMap,Q=qe&&!!x.thicknessMap,he=!!x.gradientMap,ge=!!x.alphaMap,Te=x.alphaTest>0,Ee=!!x.alphaHash,Ke=!!x.extensions,ue=Ui;x.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(ue=i.toneMapping);let ut=z?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,ke={shaderID:H,shaderType:x.type,shaderName:x.name,vertexShader:pe,fragmentShader:q,defines:x.defines,customVertexShaderID:de,customFragmentShaderID:xe,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:G,batching:ot,batchingColor:ot&&P._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&P.instanceColor!==null,instancingMorph:Ae&&P.morphTexture!==null,outputColorSpace:me===null?i.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ve,matcap:ct,envMap:_t,envMapMode:_t&&N.mapping,envMapPMREM:z,envMapMaxLod:z?ut.length-1:null,envMapSize:z?ut[0].width:null,aoMap:Z,lightMap:ie,bumpMap:fe,normalMap:le,displacementMap:Oe,emissiveMap:Pe,normalMapObjectSpace:le&&x.normalMapType===Ng,normalMapTangentSpace:le&&x.normalMapType===Du,packedNormalMap:le&&x.normalMapType===Du&&Mw(x.normalMap.format),metalnessMap:st,roughnessMap:ht,anisotropy:yt,anisotropyMap:Je,clearcoat:k,clearcoatMap:L,clearcoatNormalMap:T,clearcoatRoughnessMap:X,diffuseRoughness:vn,diffuseRoughnessMap:ce,dispersion:gt,retroreflection:kt,iridescence:be,iridescenceMap:re,iridescenceThicknessMap:ve,sheen:hn,sheenColorMap:Se,sheenRoughnessMap:te,specularMap:ne,specularColorMap:_e,specularIntensityMap:Ne,transmission:qe,transmissionMap:U,thicknessMap:Q,gradientMap:he,opaque:x.transparent===!1&&x.blending===lo&&x.alphaToCoverage===!1,alphaMap:ge,alphaTest:Te,alphaHash:Ee,combine:x.combine,mapUv:Ve&&f(x.map.channel),aoMapUv:Z&&f(x.aoMap.channel),lightMapUv:ie&&f(x.lightMap.channel),bumpMapUv:fe&&f(x.bumpMap.channel),normalMapUv:le&&f(x.normalMap.channel),displacementMapUv:Oe&&f(x.displacementMap.channel),emissiveMapUv:Pe&&f(x.emissiveMap.channel),metalnessMapUv:st&&f(x.metalnessMap.channel),roughnessMapUv:ht&&f(x.roughnessMap.channel),anisotropyMapUv:Je&&f(x.anisotropyMap.channel),clearcoatMapUv:L&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:re&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:te&&f(x.sheenRoughnessMap.channel),specularMapUv:ne&&f(x.specularMap.channel),specularColorMapUv:_e&&f(x.specularColorMap.channel),specularIntensityMapUv:Ne&&f(x.specularIntensityMap.channel),transmissionMapUv:U&&f(x.transmissionMap.channel),thicknessMapUv:Q&&f(x.thicknessMap.channel),alphaMapUv:ge&&f(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(le||yt),vertexNormals:!!F.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!F.attributes.uv&&(Ve||ge),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||F.attributes.normal===void 0&&le===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ae,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:$,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(Re=>Re.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ue,decodeVideoTexture:Ve&&x.map.isVideoTexture===!0&&ft.getTransfer(x.map.colorSpace)===Dt,decodeVideoTextureEmissive:Pe&&x.emissiveMap.isVideoTexture===!0&&ft.getTransfer(x.emissiveMap.colorSpace)===Dt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Tt,flipSided:x.side===Bn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ke&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&x.extensions.multiDraw===!0||ot)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ke.vertexUv1s=l.has(1),ke.vertexUv2s=l.has(2),ke.vertexUv3s=l.has(3),l.clear(),ke}function b(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)M.push(C),M.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(m(M,x),g(M,x)),M.push(x.customProgramCacheKey),M.join()}function m(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function g(x,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let M=d[x.type],C;if(M){let E=ri[M];C=bs.clone(E.uniforms)}else C=x.uniforms;return C}function y(x,M){let C=h.get(M);return C!==void 0?++C.usedTimes:(C=new yw(i,M,x,s),c.push(C),h.set(M,C)),C}function _(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){o.remove(x)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:b,getUniforms:v,acquireProgram:y,releaseProgram:_,releaseShaderCache:w,programs:c,dispose:S}}function Tw(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Aw(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function mx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function gx(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,b,m,g){let v=i[e];return v===void 0?(v={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:b,renderOrder:d.renderOrder,z:m,group:g},i[e]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=p,v.materialVariant=a(d),v.groupOrder=b,v.renderOrder=d.renderOrder,v.z=m,v.group=g),e++,v}function l(d,f,p,b,m,g,v){v.reversedDepth===!0&&(m=-m);let y=o(d,f,p,b,m,g);p.transmission>0?n.push(y):p.transparent===!0?s.push(y):t.push(y)}function c(d,f,p,b,m,g){let v=o(d,f,p,b,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function h(d,f){t.length>1&&t.sort(d||Aw),n.length>1&&n.sort(f||mx),s.length>1&&s.sort(f||mx)}function u(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Ew(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new gx,i.set(n,[a])):s>=r.length?(a=new gx,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Rw(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new R,color:new De};break;case"SpotLight":t={position:new R,direction:new R,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new R,halfWidth:new R,halfHeight:new R};break}return i[e.id]=t,t}}}function Cw(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Pw=0;function Iw(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Lw(i){let e=new Rw,t=Cw(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new R,r=new Ge,a=new Ge;function o(c){let h=0,u=0,d=0,f=0,p=0,b=0,m=0,g=0,v=0,y=0,_=0,w=0,S=0,x=0,M=0,C=0;c.sort(Iw);for(let P=0,I=c.length;P<I;P++){let D=c[P],F=D.color,O=D.intensity,V=D.distance,N=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===hr?N=D.shadow.map.texture:N=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=F.r*O,u+=F.g*O,d+=F.b*O;else if(D.isSunLight){let H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let G=D.shadow,K=t.get(D);K.shadowIntensity=G.intensity,K.shadowBias=G.bias,K.shadowNormalBias=G.normalBias,K.shadowRadius=G.radius,K.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[p]=K,n.sunShadowMap[p]=N;let oe=G.getViewportCount();for(let $=0;$<oe;$++)n.sunShadowMatrix[b+$]=G.getMatrix($),n.sunShadowCascade[b+$]=G._cascadeData[$];b+=oe,p++}n.sun[f]=H,f++}else if(D.isDirectionalLight){let H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let G=D.shadow,K=t.get(D);K.shadowIntensity=G.intensity,K.shadowBias=G.bias,K.shadowNormalBias=G.normalBias,K.shadowRadius=G.radius,K.shadowMapSize=G.mapSize,n.directionalShadow[m]=K,n.directionalShadowMap[m]=N,n.directionalShadowMatrix[m]=D.shadow.matrix,w++}n.directional[m]=H,m++}else if(D.isSpotLight){let H=e.get(D);H.position.setFromMatrixPosition(D.matrixWorld),H.color.copy(F).multiplyScalar(O),H.distance=V,H.coneCos=Math.cos(D.angle),H.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),H.decay=D.decay,n.spot[v]=H;let G=D.shadow;if(D.map&&(n.spotLightMap[M]=D.map,M++,G.updateMatrices(D),D.castShadow&&C++),n.spotLightMatrix[v]=G.matrix,D.castShadow){let K=t.get(D);K.shadowIntensity=G.intensity,K.shadowBias=G.bias,K.shadowNormalBias=G.normalBias,K.shadowRadius=G.radius,K.shadowMapSize=G.mapSize,n.spotShadow[v]=K,n.spotShadowMap[v]=N,x++}v++}else if(D.isRectAreaLight){let H=e.get(D);H.color.copy(F).multiplyScalar(O),H.halfWidth.set(D.width*.5,0,0),H.halfHeight.set(0,D.height*.5,0),n.rectArea[y]=H,y++}else if(D.isPointLight){let H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),H.distance=D.distance,H.decay=D.decay,D.castShadow){let G=D.shadow,K=t.get(D);K.shadowIntensity=G.intensity,K.shadowBias=G.bias,K.shadowNormalBias=G.normalBias,K.shadowRadius=G.radius,K.shadowMapSize=G.mapSize,K.shadowCameraNear=G.camera.near,K.shadowCameraFar=G.camera.far,n.pointShadow[g]=K,n.pointShadowMap[g]=N,n.pointShadowMatrix[g]=D.shadow.matrix,S++}n.point[g]=H,g++}else if(D.isHemisphereLight){let H=e.get(D);H.skyColor.copy(D.color).multiplyScalar(O),H.groundColor.copy(D.groundColor).multiplyScalar(O),n.hemi[_]=H,_++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ye.LTC_FLOAT_1,n.rectAreaLTC2=ye.LTC_FLOAT_2):(n.rectAreaLTC1=ye.LTC_HALF_1,n.rectAreaLTC2=ye.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let E=n.hash;(E.sunLength!==f||E.directionalLength!==m||E.pointLength!==g||E.spotLength!==v||E.rectAreaLength!==y||E.hemiLength!==_||E.numSunShadows!==p||E.numDirectionalShadows!==w||E.numPointShadows!==S||E.numSpotShadows!==x||E.numSpotMaps!==M)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=y,n.point.length=g,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-C,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=C,E.sunLength=f,E.directionalLength=m,E.pointLength=g,E.spotLength=v,E.rectAreaLength=y,E.hemiLength=_,E.numSunShadows=p,E.numDirectionalShadows=w,E.numPointShadows=S,E.numSpotShadows=x,E.numSpotMaps=M,n.version=Pw++)}function l(c,h){let u=0,d=0,f=0,p=0,b=0,m=0,g=h.matrixWorldInverse;for(let v=0,y=c.length;v<y;v++){let _=c[v];if(_.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(g),u++}else if(_.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),d++}else if(_.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let w=n.rectArea[b];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),b++}else if(_.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function xx(i){let e=new Lw(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Dw(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new xx(i),e.set(s,[o])):r>=a.length?(o=new xx(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Nw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fw=`uniform sampler2D shadow_pass;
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
}`,Uw=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],Ow=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],bx=new Ge,Ql=new R,pp=new R;function Bw(i,e,t){let n=new Ki,s=new se,r=new se,a=new lt,o=new Uh,l=new Oh,c={},h=t.maxTextureSize,u={[gs]:Bn,[Bn]:gs,[Tt]:Tt},d=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:Nw,fragmentShader:Fw}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new bt;p.setAttribute("position",new Nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new je(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ea;let g=this.type;this.render=function(S,x,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===hg&&(ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ea);let C=i.getRenderTarget(),E=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),I=i.state;I.setBlending(ta),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let D=g!==this.type;D&&x.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(O=>O.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,O=S.length;F<O;F++){let V=S[F],N=V.shadow;if(N===void 0){ze("WebGLShadowMap:",V,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let H=N.getFrameExtents();s.multiply(H),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,N.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=G,N.map===null||D===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===oo){if(V.isPointLight){ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new qt(s.x,s.y,{format:hr,type:En,minFilter:mn,magFilter:mn,generateMipmaps:!1}),N.map.texture.name=V.name+".shadowMap",N.map.depthTexture=new Yi(s.x,s.y,wn),N.map.depthTexture.name=V.name+".shadowMapDepth",N.map.depthTexture.format=ds,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Wt,N.map.depthTexture.magFilter=Wt}else V.isPointLight?(N.map=new tc(s.x),N.map.depthTexture=new _l(s.x,$i)):(N.map=new qt(s.x,s.y),N.map.depthTexture=new Yi(s.x,s.y,$i)),N.map.depthTexture.name=V.name+".shadowMap",N.map.depthTexture.format=ds,this.type===ea?(N.map.depthTexture.compareFunction=G?ep:Qf,N.map.depthTexture.minFilter=mn,N.map.depthTexture.magFilter=mn):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Wt,N.map.depthTexture.magFilter=Wt);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let K=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();V.isPointLight!==!0&&N.updateMatrices(V,M);let oe=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:M.layers;for(let $=0;$<K;$++){let pe=N.getCamera($);if(V.isPointLight){let q=N.camera,de=N.matrix,xe=V.distance||q.far;xe!==q.far&&(q.far=xe,q.updateProjectionMatrix()),Ql.setFromMatrixPosition(V.matrixWorld),q.position.copy(Ql),pp.copy(q.position),pp.add(Uw[$]),q.up.copy(Ow[$]),q.lookAt(pp),q.updateMatrixWorld(),de.makeTranslation(-Ql.x,-Ql.y,-Ql.z),bx.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),N._frustum.setFromProjectionMatrix(bx,q.coordinateSystem,q.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,$),i.clear();else{$===0&&(i.setRenderTarget(N.map),i.clear());let q=N.getViewport($);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),I.viewport(a)}n=N.getFrustum($),_(x,M,pe,V,oe,this.type)}N.isPointLightShadow!==!0&&this.type===oo&&v(N,M),N.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(C,E,P)};function v(S,x){let M=e.update(b);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new qt(s.x,s.y,{format:hr,type:En}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,M,d,b,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,M,f,b,null)}function y(S,x,M,C){let E=null,P=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)E=P;else if(E=M.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let I=E.uuid,D=x.uuid,F=c[I];F===void 0&&(F={},c[I]=F);let O=F[D];O===void 0&&(O=E.clone(),F[D]=O,x.addEventListener("dispose",w)),E=O}if(E.visible=x.visible,E.wireframe=x.wireframe,C===oo?E.side=x.shadowSide!==null?x.shadowSide:x.side:E.side=x.shadowSide!==null?x.shadowSide:u[x.side],E.alphaMap=x.alphaMap,E.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,E.map=x.map,E.clipShadows=x.clipShadows,E.clippingPlanes=x.clippingPlanes,E.clipIntersection=x.clipIntersection,E.displacementMap=x.displacementMap,E.displacementScale=x.displacementScale,E.displacementBias=x.displacementBias,E.wireframeLinewidth=x.wireframeLinewidth,E.linewidth=x.linewidth,M.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let I=i.properties.get(E);I.light=M}return E}function _(S,x,M,C,E,P){if(S.visible===!1)return;if(S.layers.test(E)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&P===oo)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let F=e.update(S),O=S.material;if(Array.isArray(O)){let V=F.groups;for(let N=0,H=V.length;N<H;N++){let G=V[N],K=O[G.materialIndex];if(K&&K.visible){let oe=y(S,K,C,P);S.onBeforeShadow(i,S,x,M,F,oe,G),i.renderBufferDirect(M,null,F,oe,S,G),S.onAfterShadow(i,S,x,M,F,oe,G)}}}else if(O.visible){let V=y(S,O,C,P);S.onBeforeShadow(i,S,x,M,F,V,null),i.renderBufferDirect(M,null,F,V,S,null),S.onAfterShadow(i,S,x,M,F,V,null)}}let D=S.children;for(let F=0,O=D.length;F<O;F++)_(D[F],x,M,C,E,P)}function w(S){S.target.removeEventListener("dispose",w);for(let M in c){let C=c[M],E=S.target.uuid;E in C&&(C[E].dispose(),delete C[E])}}}function kw(i,e){function t(){let U=!1,Q=new lt,he=null,ge=new lt(0,0,0,0);return{setMask:function(Te){he!==Te&&!U&&(i.colorMask(Te,Te,Te,Te),he=Te)},setLocked:function(Te){U=Te},setClear:function(Te,Ee,Ke,ue,ut){ut===!0&&(Te*=ue,Ee*=ue,Ke*=ue),Q.set(Te,Ee,Ke,ue),ge.equals(Q)===!1&&(i.clearColor(Te,Ee,Ke,ue),ge.copy(Q))},reset:function(){U=!1,he=null,ge.set(-1,0,0,0)}}}function n(){let U=!1,Q=!1,he=null,ge=null,Te=null;return{setReversed:function(Ee){if(Q!==Ee){let Ke=e.get("EXT_clip_control");Ee?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT),Q=Ee;let ue=Te;Te=null,this.setClear(ue)}},getReversed:function(){return Q},setTest:function(Ee){Ee?ae(i.DEPTH_TEST):Ae(i.DEPTH_TEST)},setMask:function(Ee){he!==Ee&&!U&&(i.depthMask(Ee),he=Ee)},setFunc:function(Ee){if(Q&&(Ee=Wg[Ee]),ge!==Ee){switch(Ee){case gh:i.depthFunc(i.NEVER);break;case xh:i.depthFunc(i.ALWAYS);break;case bh:i.depthFunc(i.LESS);break;case Wa:i.depthFunc(i.LEQUAL);break;case vh:i.depthFunc(i.EQUAL);break;case _h:i.depthFunc(i.GEQUAL);break;case yh:i.depthFunc(i.GREATER);break;case Sh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ge=Ee}},setLocked:function(Ee){U=Ee},setClear:function(Ee){Te!==Ee&&(Te=Ee,Q&&(Ee=1-Ee),i.clearDepth(Ee))},reset:function(){U=!1,he=null,ge=null,Te=null,Q=!1}}}function s(){let U=!1,Q=null,he=null,ge=null,Te=null,Ee=null,Ke=null,ue=null,ut=null;return{setTest:function(ke){U||(ke?ae(i.STENCIL_TEST):Ae(i.STENCIL_TEST))},setMask:function(ke){Q!==ke&&!U&&(i.stencilMask(ke),Q=ke)},setFunc:function(ke,Re,dt){(he!==ke||ge!==Re||Te!==dt)&&(i.stencilFunc(ke,Re,dt),he=ke,ge=Re,Te=dt)},setOp:function(ke,Re,dt){(Ee!==ke||Ke!==Re||ue!==dt)&&(i.stencilOp(ke,Re,dt),Ee=ke,Ke=Re,ue=dt)},setLocked:function(ke){U=ke},setClear:function(ke){ut!==ke&&(i.clearStencil(ke),ut=ke)},reset:function(){U=!1,Q=null,he=null,ge=null,Te=null,Ee=null,Ke=null,ue=null,ut=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],b=null,m=!1,g=null,v=null,y=null,_=null,w=null,S=null,x=null,M=new De(0,0,0),C=0,E=!1,P=null,I=null,D=null,F=null,O=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,H=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(G)[1]),N=H>=1):G.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),N=H>=2);let K=null,oe={},$=i.getParameter(i.SCISSOR_BOX),pe=i.getParameter(i.VIEWPORT),q=new lt().fromArray($),de=new lt().fromArray(pe);function xe(U,Q,he,ge){let Te=new Uint8Array(4),Ee=i.createTexture();i.bindTexture(U,Ee),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ke=0;Ke<he;Ke++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,ge,0,i.RGBA,i.UNSIGNED_BYTE,Te):i.texImage2D(Q+Ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Te);return Ee}let me={};me[i.TEXTURE_2D]=xe(i.TEXTURE_2D,i.TEXTURE_2D,1),me[i.TEXTURE_CUBE_MAP]=xe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[i.TEXTURE_2D_ARRAY]=xe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),me[i.TEXTURE_3D]=xe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ae(i.DEPTH_TEST),a.setFunc(Wa),le(!1),Oe(Df),ae(i.CULL_FACE),ie(ta);function ae(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Ae(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function ot(U,Q){return U===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===Q&&d[i.READ_FRAMEBUFFER]===Q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Q),d[i.DRAW_FRAMEBUFFER]=Q,d[i.READ_FRAMEBUFFER]=Q,!0):d[U]===Q?!1:(i.bindFramebuffer(U,Q),d[U]=Q,!0)}function Ve(U){return U===i.FRAMEBUFFER&&(U=i.DRAW_FRAMEBUFFER),d[U]||null}function ct(U,Q){let he=p,ge=!1;if(U){he=f.get(Q),he===void 0&&(he=[],f.set(Q,he));let Te=U.textures;if(he.length!==Te.length||he[0]!==i.COLOR_ATTACHMENT0){for(let Ee=0,Ke=Te.length;Ee<Ke;Ee++)he[Ee]=i.COLOR_ATTACHMENT0+Ee;he.length=Te.length,ge=!0}}else he[0]!==i.BACK&&(he[0]=i.BACK,ge=!0);ge&&i.drawBuffers(he)}function _t(U){return b!==U?(i.useProgram(U),b=U,!0):!1}let z={[na]:i.FUNC_ADD,[dg]:i.FUNC_SUBTRACT,[fg]:i.FUNC_REVERSE_SUBTRACT};z[pg]=i.MIN,z[mg]=i.MAX;let Z={[gg]:i.ZERO,[xg]:i.ONE,[bg]:i.SRC_COLOR,[Uf]:i.SRC_ALPHA,[wg]:i.SRC_ALPHA_SATURATE,[Sg]:i.DST_COLOR,[_g]:i.DST_ALPHA,[vg]:i.ONE_MINUS_SRC_COLOR,[Of]:i.ONE_MINUS_SRC_ALPHA,[Mg]:i.ONE_MINUS_DST_COLOR,[yg]:i.ONE_MINUS_DST_ALPHA,[Tg]:i.CONSTANT_COLOR,[Ag]:i.ONE_MINUS_CONSTANT_COLOR,[Eg]:i.CONSTANT_ALPHA,[Rg]:i.ONE_MINUS_CONSTANT_ALPHA};function ie(U,Q,he,ge,Te,Ee,Ke,ue,ut,ke){if(U===ta){m===!0&&(Ae(i.BLEND),m=!1);return}if(m===!1&&(ae(i.BLEND),m=!0),U!==ug){if(U!==g||ke!==E){if((v!==na||w!==na)&&(i.blendEquation(i.FUNC_ADD),v=na,w=na),ke)switch(U){case lo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kl:i.blendFunc(i.ONE,i.ONE);break;case Nf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ff:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Xe("WebGLState: Invalid blending: ",U);break}else switch(U){case lo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Nf:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ff:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",U);break}y=null,_=null,S=null,x=null,M.set(0,0,0),C=0,g=U,E=ke}return}Te=Te||Q,Ee=Ee||he,Ke=Ke||ge,(Q!==v||Te!==w)&&(i.blendEquationSeparate(z[Q],z[Te]),v=Q,w=Te),(he!==y||ge!==_||Ee!==S||Ke!==x)&&(i.blendFuncSeparate(Z[he],Z[ge],Z[Ee],Z[Ke]),y=he,_=ge,S=Ee,x=Ke),(ue.equals(M)===!1||ut!==C)&&(i.blendColor(ue.r,ue.g,ue.b,ut),M.copy(ue),C=ut),g=U,E=!1}function fe(U,Q){U.side===Tt?Ae(i.CULL_FACE):ae(i.CULL_FACE);let he=U.side===Bn;Q&&(he=!he),le(he),U.blending===lo&&U.transparent===!1?ie(ta):ie(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let ge=U.stencilWrite;o.setTest(ge),ge&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),st(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):Ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function le(U){P!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),P=U)}function Oe(U){U!==lg?(ae(i.CULL_FACE),U!==I&&(U===Df?i.cullFace(i.BACK):U===cg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ae(i.CULL_FACE),I=U}function Pe(U){U!==D&&(N&&i.lineWidth(U),D=U)}function st(U,Q,he){U?(ae(i.POLYGON_OFFSET_FILL),(F!==Q||O!==he)&&(F=Q,O=he,a.getReversed()&&(Q=-Q,he=-he),i.polygonOffset(Q,he))):Ae(i.POLYGON_OFFSET_FILL)}function ht(U){U?ae(i.SCISSOR_TEST):Ae(i.SCISSOR_TEST)}function yt(U){U===void 0&&(U=i.TEXTURE0+V-1),K!==U&&(i.activeTexture(U),K=U)}function k(U,Q,he){he===void 0&&(K===null?he=i.TEXTURE0+V-1:he=K);let ge=oe[he];ge===void 0&&(ge={type:void 0,texture:void 0},oe[he]=ge),(ge.type!==U||ge.texture!==Q)&&(K!==he&&(i.activeTexture(he),K=he),i.bindTexture(U,Q||me[U]),ge.type=U,ge.texture=Q)}function vn(){let U=oe[K];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function gt(){try{i.compressedTexImage2D(...arguments)}catch(U){Xe("WebGLState:",U)}}function kt(){try{i.compressedTexImage3D(...arguments)}catch(U){Xe("WebGLState:",U)}}function be(){try{i.texSubImage2D(...arguments)}catch(U){Xe("WebGLState:",U)}}function hn(){try{i.texSubImage3D(...arguments)}catch(U){Xe("WebGLState:",U)}}function qe(){try{i.compressedTexSubImage2D(...arguments)}catch(U){Xe("WebGLState:",U)}}function Je(){try{i.compressedTexSubImage3D(...arguments)}catch(U){Xe("WebGLState:",U)}}function L(){try{i.texStorage2D(...arguments)}catch(U){Xe("WebGLState:",U)}}function T(){try{i.texStorage3D(...arguments)}catch(U){Xe("WebGLState:",U)}}function X(){try{i.texImage2D(...arguments)}catch(U){Xe("WebGLState:",U)}}function ce(){try{i.texImage3D(...arguments)}catch(U){Xe("WebGLState:",U)}}function re(U){return u[U]!==void 0?u[U]:i.getParameter(U)}function ve(U,Q){u[U]!==Q&&(i.pixelStorei(U,Q),u[U]=Q)}function Se(U){q.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),q.copy(U))}function te(U){de.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),de.copy(U))}function ne(U,Q){let he=c.get(Q);he===void 0&&(he=new WeakMap,c.set(Q,he));let ge=he.get(U);ge===void 0&&(ge=i.getUniformBlockIndex(Q,U.name),i.uniformBlockBinding(Q,ge,ge),he.set(U,ge))}function _e(U,Q,he){let Te=c.get(Q).get(U);l[Te]!==he&&(i.bindBufferBase(i.UNIFORM_BUFFER,Te,he),l[Te]=he)}function Ne(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},K=null,oe={},d={},l={},f=new WeakMap,p=[],b=null,m=!1,g=null,v=null,y=null,_=null,w=null,S=null,x=null,M=new De(0,0,0),C=0,E=!1,P=null,I=null,D=null,F=null,O=null,q.set(0,0,i.canvas.width,i.canvas.height),de.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ae,disable:Ae,bindFramebuffer:ot,getBoundFramebuffer:Ve,drawBuffers:ct,useProgram:_t,setBlending:ie,setMaterial:fe,setFlipSided:le,setCullFace:Oe,setLineWidth:Pe,setPolygonOffset:st,setScissorTest:ht,activeTexture:yt,bindTexture:k,unbindTexture:vn,compressedTexImage2D:gt,compressedTexImage3D:kt,texImage2D:X,texImage3D:ce,pixelStorei:ve,getParameter:re,updateUBOMapping:ne,uniformBlockBinding:_e,texStorage2D:L,texStorage3D:T,texSubImage2D:be,texSubImage3D:hn,compressedTexSubImage2D:qe,compressedTexSubImage3D:Je,scissor:Se,viewport:te,reset:Ne}}function zw(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new se,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,b=new FinalizationRegistry(L=>p.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,T){return m?new OffscreenCanvas(L,T):ja("canvas")}function v(L,T,X){let ce=1,re=Je(L);if((re.width>X||re.height>X)&&(ce=X/Math.max(re.width,re.height)),ce<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let ve=Math.floor(ce*re.width),Se=Math.floor(ce*re.height);d===void 0&&(d=g(ve,Se));let te=T?g(ve,Se):d;return te.width=ve,te.height=Se,te.getContext("2d").drawImage(L,0,0,ve,Se),ze("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+ve+"x"+Se+")."),te}else return"data"in L&&ze("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),L;return L}function y(L){return L.type===wn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function _(L){i.generateMipmap(L)}function w(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(L,T,X,ce,re,ve=!1){if(L!==null){if(i[L]!==void 0)return i[L];ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Se;ce&&(Se=e.get("EXT_texture_norm16"),Se||ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=T;if(T===i.RED&&(X===i.FLOAT&&(te=i.R32F),X===i.HALF_FLOAT&&(te=i.R16F),X===i.UNSIGNED_BYTE&&(te=i.R8),X===i.UNSIGNED_SHORT&&Se&&(te=Se.R16_EXT),X===i.SHORT&&Se&&(te=Se.R16_SNORM_EXT)),T===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(te=i.R8UI),X===i.UNSIGNED_SHORT&&(te=i.R16UI),X===i.UNSIGNED_INT&&(te=i.R32UI),X===i.BYTE&&(te=i.R8I),X===i.SHORT&&(te=i.R16I),X===i.INT&&(te=i.R32I)),T===i.RG&&(X===i.FLOAT&&(te=i.RG32F),X===i.HALF_FLOAT&&(te=i.RG16F),X===i.UNSIGNED_BYTE&&(te=i.RG8),X===i.UNSIGNED_SHORT&&Se&&(te=Se.RG16_EXT),X===i.SHORT&&Se&&(te=Se.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(te=i.RG8UI),X===i.UNSIGNED_SHORT&&(te=i.RG16UI),X===i.UNSIGNED_INT&&(te=i.RG32UI),X===i.BYTE&&(te=i.RG8I),X===i.SHORT&&(te=i.RG16I),X===i.INT&&(te=i.RG32I)),T===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(te=i.RGB8UI),X===i.UNSIGNED_SHORT&&(te=i.RGB16UI),X===i.UNSIGNED_INT&&(te=i.RGB32UI),X===i.BYTE&&(te=i.RGB8I),X===i.SHORT&&(te=i.RGB16I),X===i.INT&&(te=i.RGB32I)),T===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),X===i.UNSIGNED_INT&&(te=i.RGBA32UI),X===i.BYTE&&(te=i.RGBA8I),X===i.SHORT&&(te=i.RGBA16I),X===i.INT&&(te=i.RGBA32I)),T===i.RGB&&(X===i.UNSIGNED_SHORT&&Se&&(te=Se.RGB16_EXT),X===i.SHORT&&Se&&(te=Se.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(te=i.R11F_G11F_B10F)),T===i.RGBA){let ne=ve?ll:ft.getTransfer(re);X===i.FLOAT&&(te=i.RGBA32F),X===i.HALF_FLOAT&&(te=i.RGBA16F),X===i.UNSIGNED_BYTE&&(te=ne===Dt?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&Se&&(te=Se.RGBA16_EXT),X===i.SHORT&&Se&&(te=Se.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function x(L,T){let X;return L?T===null||T===$i||T===ia?X=i.DEPTH24_STENCIL8:T===wn?X=i.DEPTH32F_STENCIL8:T===ho&&(X=i.DEPTH24_STENCIL8,ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===$i||T===ia?X=i.DEPTH_COMPONENT24:T===wn?X=i.DEPTH_COMPONENT32F:T===ho&&(X=i.DEPTH_COMPONENT16),X}function M(L,T){return y(L)===!0||L.isFramebufferTexture&&L.minFilter!==Wt&&L.minFilter!==mn?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function C(L){let T=new WeakRef(L);n.get(L).__ref=T,p.add(T),b.register(L,T,T)}function E(L){let T=n.get(L).__ref;T!==void 0&&(p.delete(T),b.unregister(T))}function P(L){D(L.target)}function I(L){F(L.target)}function D(L){L.removeEventListener("dispose",P),E(L),V(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&u.delete(L)}function F(L){L.removeEventListener("dispose",I),E(L),H(L)}function O(){for(let L of p){let T=L.deref();T!==void 0&&(T.isRenderTarget===!0?F(T):D(T))}p.clear(),u.clear()}function V(L){let T=n.get(L);if(T.__webglInit===void 0)return;let X=L.source,ce=f.get(X);if(ce){let re=ce[T.__cacheKey];re.usedTimes--,re.usedTimes===0&&N(L),Object.keys(ce).length===0&&f.delete(X)}n.remove(L)}function N(L){let T=n.get(L);i.deleteTexture(T.__webglTexture);let X=L.source,ce=f.get(X);delete ce[T.__cacheKey],a.memory.textures--}function H(L){let T=n.get(L);T.__depthDisposeCallback&&T.__depthDisposeCallback();let X=L.depthTexture;if(X&&X.renderTarget===L&&D(X),L.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(T.__webglFramebuffer[re]))for(let ve=0;ve<T.__webglFramebuffer[re].length;ve++)i.deleteFramebuffer(T.__webglFramebuffer[re][ve]);else i.deleteFramebuffer(T.__webglFramebuffer[re]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[re])}else{if(Array.isArray(T.__webglFramebuffer))for(let re=0;re<T.__webglFramebuffer.length;re++)i.deleteFramebuffer(T.__webglFramebuffer[re]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let re=0;re<T.__webglColorRenderbuffer.length;re++)T.__webglColorRenderbuffer[re]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[re]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ce=L.textures;for(let re=0,ve=ce.length;re<ve;re++){let Se=n.get(ce[re]);Se.__webglTexture&&(i.deleteTexture(Se.__webglTexture),a.memory.textures--),n.remove(ce[re])}n.remove(L)}let G=0;function K(){G=0}function oe(){return G}function $(L){G=L}function pe(){let L=G;return L>=s.maxTextures&&ze("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,L}function q(L){let T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.mipmapsAutoUpdate),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function de(L,T){let X=n.get(L);if(L.isVideoTexture&&hn(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&X.__version!==L.version){let ce=L.image;if(ce===null)ze("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)ze("WebGLRenderer: Texture marked for update but image is incomplete");else{ie(X,L,T);return}}else L.isExternalTexture&&(X.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+T)}function xe(L,T){let X=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){ie(X,L,T);return}else L.isExternalTexture&&(X.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+T)}function me(L,T){let X=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){ie(X,L,T);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+T)}function ae(L,T){let X=n.get(L);if(L.version>0&&X.__version!==L.version){fe(X,L,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+T)}let Ae={[Un]:i.REPEAT,[Ii]:i.CLAMP_TO_EDGE,[qa]:i.MIRRORED_REPEAT},ot={[Wt]:i.NEAREST,[co]:i.NEAREST_MIPMAP_NEAREST,[Hl]:i.NEAREST_MIPMAP_LINEAR,[mn]:i.LINEAR,[jh]:i.LINEAR_MIPMAP_NEAREST,[Yn]:i.LINEAR_MIPMAP_LINEAR},Ve={[Ug]:i.NEVER,[tp]:i.ALWAYS,[Og]:i.LESS,[Qf]:i.LEQUAL,[Bg]:i.EQUAL,[ep]:i.GEQUAL,[kg]:i.GREATER,[zg]:i.NOTEQUAL};function ct(L,T){let X=T.magFilter,ce=T.minFilter;if(T.type===wn&&T.format!==ds&&T.format!==xs&&e.has("OES_texture_float_linear")===!1&&((X!==Wt||ce!==Wt&&ce!==co)&&Di("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=Wt,ce=ce!==Wt&&ce!==mn&&T.mipmaps.length>0?co:Wt),i.texParameteri(L,i.TEXTURE_WRAP_S,Ae[T.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,Ae[T.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,Ae[T.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,ot[X]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,ot[ce]),T.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,Ve[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Wt||T.minFilter!==Hl&&T.minFilter!==Yn||T.type===wn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let re=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function _t(L,T){let X=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",P),C(T));let ce=T.source,re=f.get(ce);re===void 0&&(re={},f.set(ce,re));let ve=q(T);if(ve!==L.__cacheKey){re[ve]===void 0&&(re[ve]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),re[ve].usedTimes++;let Se=re[L.__cacheKey];Se!==void 0&&(re[L.__cacheKey].usedTimes--,Se.usedTimes===0&&N(T)),L.__cacheKey=ve,L.__webglTexture=re[ve].texture}return X}function z(L,T,X){return Math.floor(Math.floor(L/X)/T)}function Z(L,T,X,ce){let ve=L.updateRanges;if(ve.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,X,ce,T.data);else{ve.sort((Ne,U)=>Ne.start-U.start);let Se=0;for(let Ne=1;Ne<ve.length;Ne++){let U=ve[Se],Q=ve[Ne],he=U.start+U.count,ge=z(Q.start,T.width,4),Te=z(U.start,T.width,4);Q.start<=he+1&&ge===Te&&z(Q.start+Q.count-1,T.width,4)===ge?U.count=Math.max(U.count,Q.start+Q.count-U.start):(++Se,ve[Se]=Q)}ve.length=Se+1;let te=t.getParameter(i.UNPACK_ROW_LENGTH),ne=t.getParameter(i.UNPACK_SKIP_PIXELS),_e=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Ne=0,U=ve.length;Ne<U;Ne++){let Q=ve[Ne],he=Math.floor(Q.start/4),ge=Math.ceil(Q.count/4),Te=he%T.width,Ee=Math.floor(he/T.width),Ke=ge,ue=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Te),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ee),t.texSubImage2D(i.TEXTURE_2D,0,Te,Ee,Ke,ue,X,ce,T.data)}L.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,te),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(i.UNPACK_SKIP_ROWS,_e)}}function ie(L,T,X){let ce=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ce=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ce=i.TEXTURE_3D);let re=_t(L,T),ve=T.source;t.bindTexture(ce,L.__webglTexture,i.TEXTURE0+X);let Se=n.get(ve);if(ve.version!==Se.__version||re===!0){if(t.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ue=ft.getPrimaries(ft.workingColorSpace),ut=T.colorSpace===Qi?null:ft.getPrimaries(T.colorSpace),ke=T.colorSpace===Qi||ue===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let ne=v(T.image,!1,s.maxTextureSize);ne=qe(T,ne);let _e=r.convert(T.format,T.colorSpace),Ne=r.convert(T.type),U=S(T.internalFormat,_e,Ne,T.normalized,T.colorSpace,T.isVideoTexture);ct(ce,T);let Q,he=T.mipmaps,ge=T.isVideoTexture!==!0,Te=Se.__version===void 0||re===!0,Ee=ve.dataReady,Ke=M(T,ne);if(T.isDepthTexture)U=x(T.format===xs,T.type),Te&&(ge?t.texStorage2D(i.TEXTURE_2D,1,U,ne.width,ne.height):t.texImage2D(i.TEXTURE_2D,0,U,ne.width,ne.height,0,_e,Ne,null));else if(T.isDataTexture)if(he.length>0){ge&&Te&&t.texStorage2D(i.TEXTURE_2D,Ke,U,he[0].width,he[0].height);for(let ue=0,ut=he.length;ue<ut;ue++)Q=he[ue],ge?Ee&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,Q.width,Q.height,_e,Ne,Q.data):t.texImage2D(i.TEXTURE_2D,ue,U,Q.width,Q.height,0,_e,Ne,Q.data);T.generateMipmaps=!1}else ge?(Te&&t.texStorage2D(i.TEXTURE_2D,Ke,U,ne.width,ne.height),Ee&&Z(T,ne,_e,Ne)):t.texImage2D(i.TEXTURE_2D,0,U,ne.width,ne.height,0,_e,Ne,ne.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ge&&Te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ke,U,he[0].width,he[0].height,ne.depth);for(let ue=0,ut=he.length;ue<ut;ue++)if(Q=he[ue],T.format!==mi)if(_e!==null)if(ge){if(Ee)if(T.layerUpdates.size>0){let ke=dp(Q.width,Q.height,T.format,T.type);for(let Re of T.layerUpdates){let dt=Q.data.subarray(Re*ke/Q.data.BYTES_PER_ELEMENT,(Re+1)*ke/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,Re,Q.width,Q.height,1,_e,dt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,Q.width,Q.height,ne.depth,_e,Q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,U,Q.width,Q.height,ne.depth,0,Q.data,0,0);else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?Ee&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,Q.width,Q.height,ne.depth,_e,Ne,Q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,U,Q.width,Q.height,ne.depth,0,_e,Ne,Q.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ge&&Te&&t.texStorage2D(i.TEXTURE_2D,Ke,U,he[0].width,he[0].height);for(let ue=0,ut=he.length;ue<ut;ue++)Q=he[ue],T.format!==mi?_e!==null?ge?Ee&&t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,Q.width,Q.height,_e,Q.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,U,Q.width,Q.height,0,Q.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?Ee&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,Q.width,Q.height,_e,Ne,Q.data):t.texImage2D(i.TEXTURE_2D,ue,U,Q.width,Q.height,0,_e,Ne,Q.data)}else if(T.isDataArrayTexture)if(ge){if(Te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ke,U,ne.width,ne.height,ne.depth),Ee)if(T.layerUpdates.size>0){let ue=dp(ne.width,ne.height,T.format,T.type);for(let ut of T.layerUpdates){let ke=ne.data.subarray(ut*ue/ne.data.BYTES_PER_ELEMENT,(ut+1)*ue/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ut,ne.width,ne.height,1,_e,Ne,ke)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,_e,Ne,ne.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,U,ne.width,ne.height,ne.depth,0,_e,Ne,ne.data);else if(T.isData3DTexture)ge?(Te&&t.texStorage3D(i.TEXTURE_3D,Ke,U,ne.width,ne.height,ne.depth),Ee&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,_e,Ne,ne.data)):t.texImage3D(i.TEXTURE_3D,0,U,ne.width,ne.height,ne.depth,0,_e,Ne,ne.data);else if(T.isFramebufferTexture){if(Te)if(ge)t.texStorage2D(i.TEXTURE_2D,Ke,U,ne.width,ne.height);else{let ue=ne.width,ut=ne.height;for(let ke=0;ke<Ke;ke++)t.texImage2D(i.TEXTURE_2D,ke,U,ue,ut,0,_e,Ne,null),ue>>=1,ut>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ue=i.canvas;if(ue.getAttribute("content")!=="drawable"&&ue.setAttribute("content","drawable"),ne.hasAttribute("drawable")||ne.setAttribute("drawable",""),ne.parentNode!==ue){ue.appendChild(ne),u.add(T),ue.onpaint=dt=>{let _n=dt.changedElements;for(let zi of u)_n.includes(zi.image)&&(zi.needsUpdate=!0)},ue.requestPaint();return}let ut;try{ut=ue.getElementImageDefaultSize(ne)}catch(dt){if(dt.name!=="InvalidStateError")throw dt;ue.requestPaint();return}let ke=Math.ceil(ut.width),Re=Math.ceil(ut.height);if(ke===0||Re===0)return;(Te||L.__width!==ke||L.__height!==Re)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ke,Re,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=ke,L.__height=Re),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ne,{width:ke,height:Re}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(he.length>0){if(ge&&Te){let ue=Je(he[0]);t.texStorage2D(i.TEXTURE_2D,Ke,U,ue.width,ue.height)}for(let ue=0,ut=he.length;ue<ut;ue++)Q=he[ue],ge?Ee&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,_e,Ne,Q):t.texImage2D(i.TEXTURE_2D,ue,U,_e,Ne,Q);T.generateMipmaps=!1}else if(ge){if(Te){let ue=Je(ne);t.texStorage2D(i.TEXTURE_2D,Ke,U,ue.width,ue.height)}Ee&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,_e,Ne,ne)}else t.texImage2D(i.TEXTURE_2D,0,U,_e,Ne,ne);y(T)&&T.mipmapsAutoUpdate===!0&&_(ce),Se.__version=ve.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function fe(L,T,X){if(T.image.length!==6)return;let ce=_t(L,T),re=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+X);let ve=n.get(re);if(re.version!==ve.__version||ce===!0){t.activeTexture(i.TEXTURE0+X);let Se=ft.getPrimaries(ft.workingColorSpace),te=T.colorSpace===Qi?null:ft.getPrimaries(T.colorSpace),ne=T.colorSpace===Qi||Se===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let _e=T.isCompressedTexture||T.image[0].isCompressedTexture,Ne=T.image[0]&&T.image[0].isDataTexture,U=[];for(let Re=0;Re<6;Re++)!_e&&!Ne?U[Re]=v(T.image[Re],!0,s.maxCubemapSize):U[Re]=Ne?T.image[Re].image:T.image[Re],U[Re]=qe(T,U[Re]);let Q=U[0],he=r.convert(T.format,T.colorSpace),ge=r.convert(T.type),Te=S(T.internalFormat,he,ge,T.normalized,T.colorSpace),Ee=T.isVideoTexture!==!0,Ke=ve.__version===void 0||ce===!0,ue=re.dataReady,ut=M(T,Q);ct(i.TEXTURE_CUBE_MAP,T);let ke;if(T.isDepthTexture){if(Te=x(T.format===xs,T.type),Ke)if(Ee)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Te,Q.width,Q.height);else for(let Re=0;Re<6;Re++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Te,Q.width,Q.height,0,he,ge,null)}else if(_e){Ee&&Ke&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ut,Te,Q.width,Q.height);for(let Re=0;Re<6;Re++){ke=U[Re].mipmaps;for(let dt=0;dt<ke.length;dt++){let _n=ke[dt];T.format!==mi?he!==null?Ee?ue&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,dt,0,0,_n.width,_n.height,he,_n.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,dt,Te,_n.width,_n.height,0,_n.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,dt,0,0,_n.width,_n.height,he,ge,_n.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,dt,Te,_n.width,_n.height,0,he,ge,_n.data)}}}else{if(ke=T.mipmaps,Ee&&Ke){ke.length>0&&ut++;let Re=Je(U[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ut,Te,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(Ne){Ee?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,U[Re].width,U[Re].height,he,ge,U[Re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Te,U[Re].width,U[Re].height,0,he,ge,U[Re].data);for(let dt=0;dt<ke.length;dt++){let zi=ke[dt].image[Re].image;Ee?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,dt+1,0,0,zi.width,zi.height,he,ge,zi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,dt+1,Te,zi.width,zi.height,0,he,ge,zi.data)}}else{Ee?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,he,ge,U[Re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Te,he,ge,U[Re]);for(let dt=0;dt<ke.length;dt++){let _n=ke[dt];Ee?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,dt+1,0,0,he,ge,_n.image[Re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,dt+1,Te,he,ge,_n.image[Re])}}}y(T)&&T.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),ve.__version=re.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function le(L,T,X,ce,re,ve){let Se=r.convert(X.format,X.colorSpace),te=r.convert(X.type),ne=S(X.internalFormat,Se,te,X.normalized,X.colorSpace),_e=n.get(T),Ne=n.get(X);if(Ne.__renderTarget=T,!_e.__hasExternalTextures){let U=Math.max(1,T.width>>ve),Q=Math.max(1,T.height>>ve);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,ve,ne,U,Q,T.depth,0,Se,te,null):t.texImage2D(re,ve,ne,U,Q,0,Se,te,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),be(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,re,Ne.__webglTexture,0,kt(T)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ce,re,Ne.__webglTexture,ve),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Oe(L,T,X){if(i.bindRenderbuffer(i.RENDERBUFFER,L),T.depthBuffer){let ce=T.depthTexture,re=ce&&ce.isDepthTexture?ce.type:null,ve=x(T.stencilBuffer,re),Se=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;be(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,kt(T),ve,T.width,T.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,kt(T),ve,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ve,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,L)}else{let ce=T.textures;for(let re=0;re<ce.length;re++){let ve=ce[re],Se=r.convert(ve.format,ve.colorSpace),te=r.convert(ve.type),ne=S(ve.internalFormat,Se,te,ve.normalized,ve.colorSpace);be(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,kt(T),ne,T.width,T.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,kt(T),ne,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ne,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pe(L,T,X){let ce=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=n.get(T.depthTexture);re.__renderTarget=T;let ve=ce?T.depthTexture.image[0]:T.depthTexture.image;(!re.__webglTexture||ve.width!==T.width||ve.height!==T.height)&&(ve.width=T.width,ve.height=T.height,T.depthTexture.needsUpdate=!0),ce?ae(T.depthTexture,0):de(T.depthTexture,0);let Se=re.__webglTexture,te=kt(T),ne=ce?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,_e=T.depthTexture.format===xs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===ds)be(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,ne,Se,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,_e,ne,Se,0);else if(T.depthTexture.format===xs)be(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,ne,Se,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,_e,ne,Se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function st(L){let T=n.get(L),X=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){let ce=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ce){let re=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ce.removeEventListener("dispose",re)};ce.addEventListener("dispose",re),T.__depthDisposeCallback=re}T.__boundDepthTexture=ce}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if(X)for(let ce=0;ce<6;ce++)Pe(T.__webglFramebuffer[ce],L,ce);else L.texture.mipmaps.length>0?Pe(T.__webglFramebuffer[0],L,0):Pe(T.__webglFramebuffer,L,0);else if(X){T.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ce]),T.__webglDepthbuffer[ce]===void 0)T.__webglDepthbuffer[ce]=i.createRenderbuffer(),Oe(T.__webglDepthbuffer[ce],L,!1);else{let re=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=T.__webglDepthbuffer[ce];i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,ve)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Oe(T.__webglDepthbuffer,L,!1);else{let re=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,ve)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(L,T,X){let ce=n.get(L);T!==void 0&&le(ce.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&st(L)}function yt(L){let T=L.texture,X=n.get(L),ce=n.get(T);L.addEventListener("dispose",I),C(L);let re=L.textures,ve=L.isWebGLCubeRenderTarget===!0,Se=re.length>1;if(Se||(ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture()),ce.__version=T.version,a.memory.textures++),ve){X.__webglFramebuffer=[];for(let te=0;te<6;te++)if(T.mipmaps.length>0){X.__webglFramebuffer[te]=[];for(let ne=0;ne<T.mipmaps.length;ne++)X.__webglFramebuffer[te][ne]=i.createFramebuffer()}else X.__webglFramebuffer[te]=i.createFramebuffer()}else{if(T.mipmaps.length>0){X.__webglFramebuffer=[];for(let te=0;te<T.mipmaps.length;te++)X.__webglFramebuffer[te]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Se)for(let te=0,ne=re.length;te<ne;te++){let _e=n.get(re[te]);_e.__webglTexture===void 0&&(_e.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&be(L)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let te=0;te<re.length;te++){let ne=re[te];X.__webglColorRenderbuffer[te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[te]);let _e=r.convert(ne.format,ne.colorSpace),Ne=r.convert(ne.type),U=S(ne.internalFormat,_e,Ne,ne.normalized,ne.colorSpace,L.isXRRenderTarget===!0),Q=kt(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,U,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,X.__webglColorRenderbuffer[te])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),Oe(X.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ve){t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture),ct(i.TEXTURE_CUBE_MAP,T);for(let te=0;te<6;te++)if(T.mipmaps.length>0)for(let ne=0;ne<T.mipmaps.length;ne++)le(X.__webglFramebuffer[te][ne],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,ne);else le(X.__webglFramebuffer[te],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);y(T)?_(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Se){for(let te=0,ne=re.length;te<ne;te++){let _e=re[te],Ne=n.get(_e),U=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(U=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(U,Ne.__webglTexture),ct(U,_e),le(X.__webglFramebuffer,L,_e,i.COLOR_ATTACHMENT0+te,U,0),y(_e)&&_(U)}t.unbindTexture()}else{let te=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(te=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,ce.__webglTexture),ct(te,T),T.mipmaps.length>0)for(let ne=0;ne<T.mipmaps.length;ne++)le(X.__webglFramebuffer[ne],L,T,i.COLOR_ATTACHMENT0,te,ne);else le(X.__webglFramebuffer,L,T,i.COLOR_ATTACHMENT0,te,0);y(T)?_(te):T.mipmaps.length>0&&i.texParameteri(te,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&st(L)}function k(L){let T=L.textures;for(let X=0,ce=T.length;X<ce;X++){let re=T[X];if(y(re)&&re.mipmapsAutoUpdate===!0){let ve=w(L),Se=n.get(re).__webglTexture;t.bindTexture(ve,Se),_(ve),t.unbindTexture()}}}let vn=[];function gt(L){if(L.samples>0){if(be(L)===!1){let T=L.textures,X=L.width,ce=L.height,re=i.COLOR_BUFFER_BIT,ve=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=n.get(L),te=T.length>1;if(te)for(let _e=0;_e<T.length;_e++)t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let _e=0;_e<T.length;_e++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Se.__webglColorRenderbuffer[_e]);let Ne=n.get(T[_e]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ne,0)}i.blitFramebuffer(0,0,X,ce,0,0,X,ce,re,i.NEAREST),l===!0&&(vn.length=0,vn.push(i.COLOR_ATTACHMENT0+_e),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&vn.push(ve),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,vn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),te)for(let _e=0;_e<T.length;_e++){t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,Se.__webglColorRenderbuffer[_e]);let Ne=n.get(T[_e]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,Ne,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let T=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function kt(L){return Math.min(s.maxSamples,L.samples)}function be(L){let T=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function hn(L){let T=a.render.frame;h.get(L)!==T&&(h.set(L,T),L.update())}function qe(L,T){let X=L.colorSpace,ce=L.format,re=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||X!==ni&&X!==Qi&&(ft.getTransfer(X)===Dt?(ce!==mi||re!==pi)&&ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",X)),T}function Je(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=pe,this.resetTextureUnits=K,this.getTextureUnits=oe,this.setTextureUnits=$,this.setTexture2D=de,this.setTexture2DArray=xe,this.setTexture3D=me,this.setTextureCube=ae,this.rebindTextures=ht,this.setupRenderTarget=yt,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=le,this.useMultisampledRTT=be,this.dispose=O}function Gw(i,e){function t(n,s=Qi){let r,a=ft.getTransfer(s);if(n===pi)return i.UNSIGNED_BYTE;if(n===Yh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Jh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Kf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Yf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Xf)return i.BYTE;if(n===jf)return i.SHORT;if(n===ho)return i.UNSIGNED_SHORT;if(n===Kh)return i.INT;if(n===$i)return i.UNSIGNED_INT;if(n===wn)return i.FLOAT;if(n===En)return i.HALF_FLOAT;if(n===Jf)return i.ALPHA;if(n===Zf)return i.RGB;if(n===mi)return i.RGBA;if(n===ds)return i.DEPTH_COMPONENT;if(n===xs)return i.DEPTH_STENCIL;if(n===uo)return i.RED;if(n===Zh)return i.RED_INTEGER;if(n===hr)return i.RG;if(n===$h)return i.RG_INTEGER;if(n===Qh)return i.RGBA_INTEGER;if(n===Wl||n===ql||n===Xl||n===jl)if(a===Dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Wl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ql)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===jl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Wl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ql)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===jl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===eu||n===tu||n===nu||n===iu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===eu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===tu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===nu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===iu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===su||n===ru||n===au||n===ou||n===lu||n===Kl||n===cu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===su||n===ru)return a===Dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===au)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ou)return r.COMPRESSED_R11_EAC;if(n===lu)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Kl)return r.COMPRESSED_RG11_EAC;if(n===cu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===hu||n===uu||n===du||n===fu||n===pu||n===mu||n===gu||n===xu||n===bu||n===vu||n===_u||n===yu||n===Su||n===Mu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===hu)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===uu)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===du)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fu)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pu)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===mu)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gu)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xu)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bu)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vu)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_u)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yu)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Su)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Mu)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wu||n===Tu||n===Au)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===wu)return a===Dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Au)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Eu||n===Ru||n===Yl||n===Cu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Eu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ru)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Yl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ia?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Vw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hw=`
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

}`,Sp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new yl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new tn({vertexShader:Vw,fragmentShader:Hw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new je(new Ni(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mp=class extends Xi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,b=typeof XRWebGLBinding<"u",m=new Sp,g={},v=t.getContextAttributes(),y=null,_=null,w=[],S=[],x=new se,M=null,C=null,E=new pn;E.viewport=new lt;let P=new pn;P.viewport=new lt;let I=[E,P],D=new Wh,F=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let de=w[q];return de===void 0&&(de=new Ja,w[q]=de),de.getTargetRaySpace()},this.getControllerGrip=function(q){let de=w[q];return de===void 0&&(de=new Ja,w[q]=de),de.getGripSpace()},this.getHand=function(q){let de=w[q];return de===void 0&&(de=new Ja,w[q]=de),de.getHandSpace()};function V(q){let de=S.indexOf(q.inputSource);if(de===-1)return;let xe=w[de];xe!==void 0&&(xe.update(q.inputSource,q.frame,c||a),xe.dispatchEvent({type:q.type,data:q.inputSource}))}function N(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",H);for(let q=0;q<w.length;q++){let de=S[q];de!==null&&(S[q]=null,w[q].disconnect(de))}F=null,O=null,m.reset();for(let q in g)delete g[q];if(e.setRenderTarget(y),f=null,d=null,u=null,s=null,_=null,pe.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(x.width,x.height,!1),C!==null){let q=C.camera;q.fov=C.fov,q.zoom=C.zoom,q.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&b&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",N),s.addEventListener("inputsourceschange",H),v.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(x),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,me=null,ae=null;v.depth&&(ae=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=v.stencil?xs:ds,me=v.stencil?ia:$i);let Ae={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ae),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new qt(d.textureWidth,d.textureHeight,{format:mi,type:pi,depthTexture:new Yi(d.textureWidth,d.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let xe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,xe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new qt(f.framebufferWidth,f.framebufferHeight,{format:mi,type:pi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),pe.setContext(s),pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(q){for(let de=0;de<q.removed.length;de++){let xe=q.removed[de],me=S.indexOf(xe);me>=0&&(S[me]=null,w[me].disconnect(xe))}for(let de=0;de<q.added.length;de++){let xe=q.added[de],me=S.indexOf(xe);if(me===-1){for(let Ae=0;Ae<w.length;Ae++)if(Ae>=S.length){S.push(xe),me=Ae;break}else if(S[Ae]===null){S[Ae]=xe,me=Ae;break}if(me===-1)break}let ae=w[me];ae&&ae.connect(xe)}}function G(q,de){de===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(de.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let de=q.near,xe=q.far;m.texture!==null&&(m.depthNear>0&&(de=m.depthNear),m.depthFar>0&&(xe=m.depthFar)),D.near=P.near=E.near=de,D.far=P.far=E.far=xe,(F!==D.near||O!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),F=D.near,O=D.far),D.layers.mask=q.layers.mask|6,E.layers.mask=D.layers.mask&-5,P.layers.mask=D.layers.mask&-3;let me=q.parent,ae=D.cameras;G(D,me);for(let Ae=0;Ae<ae.length;Ae++)G(ae[Ae],me);D.projectionMatrix.copy(E.projectionMatrix),D.projectionMatrixInverse.copy(E.projectionMatrixInverse),C===null&&q.isPerspectiveCamera&&(C={camera:q,fov:q.fov,zoom:q.zoom}),K(q,D,me)};function K(q,de,xe){xe===null?q.matrix.copy(de.matrixWorld):(q.matrix.copy(xe.matrixWorld),q.matrix.invert(),q.matrix.multiply(de.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(de.projectionMatrix),q.projectionMatrixInverse.copy(de.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Vr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(q){return g[q]};let oe=null;function $(q,de){if(h=de.getViewerPose(c||a),p=de,h!==null){let xe=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let me=!1;xe.length!==D.cameras.length&&(D.cameras.length=0,me=!0);for(let Ve=0;Ve<xe.length;Ve++){let ct=xe[Ve],_t=null;if(f!==null)_t=f.getViewport(ct);else{let Z=u.getViewSubImage(d,ct);_t=Z.viewport,Ve===0&&(e.setRenderTargetTextures(_,Z.colorTexture,Z.depthStencilTexture),e.setRenderTarget(_))}let z=I[Ve];z===void 0&&(z=new pn,z.layers.enable(Ve),z.viewport=new lt,I[Ve]=z),z.matrix.fromArray(ct.transform.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale),z.projectionMatrix.fromArray(ct.projectionMatrix),z.projectionMatrixInverse.copy(z.projectionMatrix).invert(),z.viewport.set(_t.x,_t.y,_t.width,_t.height),Ve===0&&(D.matrix.copy(z.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),me===!0&&D.cameras.push(z)}let ae=s.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){u=n.getBinding();let Ve=u.getDepthInformation(xe[0]);Ve&&Ve.isValid&&Ve.texture&&m.init(Ve,s.renderState)}if(ae&&ae.includes("camera-access")&&b){e.state.unbindTexture(),u=n.getBinding();for(let Ve=0;Ve<xe.length;Ve++){let ct=xe[Ve].camera;if(ct){let _t=g[ct];_t||(_t=new yl,g[ct]=_t);let z=u.getCameraImage(ct);_t.sourceTexture=z}}}}for(let xe=0;xe<w.length;xe++){let me=S[xe],ae=w[xe];me!==null&&ae!==void 0&&ae.update(me,de,c||a)}oe&&oe(q,de),de.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:de}),p=null}let pe=new vx;pe.setAnimationLoop($),this.setAnimationLoop=function(q){oe=q},this.dispose=function(){}}},Ww=new Ge,Cx=new et;Cx.set(-1,0,0,0,1,0,0,0,1);function qw(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,cp(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,y,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),b(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,y):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Bn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Bn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=e.get(g),y=v.envMap,_=v.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(Ww.makeRotationFromEuler(_)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Cx),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,y){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=y*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Bn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function b(m,g){let v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Xw(i,e,t,n){let s={},r={};function a(v,y){let _=y.program;n.uniformBlockBinding(v,_,s[v.id])}function o(v,y){let _=s[v.id];_===void 0&&(p(v),_=l(v),s[v.id]=_,v.addEventListener("dispose",m));let w=y.program;n.updateUBOMapping(v,w);let S=e.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){let y=i.createBuffer(),_=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,_,w),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(v){let y=s[v.id],_=v.uniforms,w=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let S=0,x=_.length;S<x;S++){let M=_[S];if(Array.isArray(M))for(let C=0,E=M.length;C<E;C++)h(M[C],S,C,w);else h(M,S,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,y,_,w){if(d(v,y,_,w)===!0){let S=v.__offset,x=v.value;if(Array.isArray(x)){let M=0;for(let C=0;C<x.length;C++){let E=x[C],P=b(E,!0);u(E,v.__data,M),M+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,v.__data)}}function u(v,y,_){typeof v=="number"||typeof v=="boolean"?y[_]=v:v.isMatrix3?(y[_]=v.elements[0],y[_+1]=v.elements[1],y[_+2]=v.elements[2],y[_+3]=0,y[_+4]=v.elements[3],y[_+5]=v.elements[4],y[_+6]=v.elements[5],y[_+7]=0,y[_+8]=v.elements[6],y[_+9]=v.elements[7],y[_+10]=v.elements[8],y[_+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-_),_):v.toArray(y,_)}function d(v,y,_,w){let S=v.value,x=y+"_"+_;if(Array.isArray(S)){w[x]===void 0&&(w[x]=[]);let M=w[x],C=!1;for(let E=0;E<S.length;E++)f(S[E],M,E)===!0&&(C=!0);return C}return f(S,w,x)}function f(v,y,_){if(y[_]===void 0)return typeof v=="number"||typeof v=="boolean"?y[_]=v:ArrayBuffer.isView(v)?y[_]=v.slice():y[_]=v.clone(),!0;{let w=y[_];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return y[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function p(v){let y=v.uniforms,_=0,w=16;for(let x=0,M=y.length;x<M;x++){let C=Array.isArray(y[x])?y[x]:[y[x]];for(let E=0,P=C.length;E<P;E++){let I=C[E],D=Array.isArray(I.value)?I.value:[I.value],F=Array.isArray(y[x])||Array.isArray(I.value),O=_;for(let N=0,H=D.length;N<H;N++){let G=D[N],K=b(G,F),oe=_%w,$=oe%K.boundary,pe=oe+$;_+=$,pe!==0&&w-pe<K.storage&&(_+=w-pe),N===0&&(O=_),_+=K.storage}let V=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new V((_-O)/Float32Array.BYTES_PER_ELEMENT),I.__offset=O}}let S=_%w;return S>0&&(_+=w-S),v.__size=_,v.__cache={},this}function b(v,y){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):ze("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(v){let y=v.target;y.removeEventListener("dispose",m),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}var jw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vs=null;function Kw(){return vs===null&&(vs=new Ds(jw,16,16,hr,En),vs.name="DFG_LUT",vs.minFilter=mn,vs.magFilter=mn,vs.wrapS=Ii,vs.wrapT=Ii,vs.generateMipmaps=!1,vs.needsUpdate=!0),vs}var ku=class{constructor(e={}){let{canvas:t=Gg(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=pi}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let b=f,m=new Set([Qh,$h,Zh]),g=new Set([pi,$i,ho,ia,Yh,Jh]),v=new Uint32Array(4),y=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,S=null,x=[],M=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,P=!1,I=null,D=null,F=null,O=null;this._outputColorSpace=Ot;let V=0,N=0,H=null,G=-1,K=null,oe=new lt,$=new lt,pe=null,q=new De(0),de=0,xe=t.width,me=t.height,ae=1,Ae=null,ot=null,Ve=new lt(0,0,xe,me),ct=new lt(0,0,xe,me),_t=!1,z=new Ki,Z=new Ah,ie=!1,fe=!1,le=new Ge,Oe=new R,Pe=new lt,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ht=!1;function yt(){return H===null?ae:1}let k=n;function vn(A,B){return t.getContext(A,B)}let gt,kt,be,hn,qe,Je,L,T,X,ce,re,ve,Se,te,ne,_e,Ne,U,Q,he,ge,Te,Ee;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ut,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",Re,!1),k===null){let B="webgl2";if(k=vn(B,A),k===null)throw vn(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ke()}catch(A){throw t.removeEventListener("webglcontextlost",ut,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),Xe("WebGLRenderer: "+A.message),A}function Ke(){gt=new rM(k),gt.init(),ge=new Gw(k,gt),kt=new KS(k,gt,e,ge),be=new kw(k,gt),kt.reversedDepthBuffer&&d&&be.buffers.depth.setReversed(!0),D=k.createFramebuffer(),F=k.createFramebuffer(),O=k.createFramebuffer(),hn=new lM(k),qe=new Tw,Je=new zw(k,gt,be,qe,kt,ge,hn),L=new sM(E),T=new o_(k),Te=new XS(k,T),X=new aM(k,T,hn,Te),ce=new hM(k,X,T,Te,hn),U=new cM(k,kt,Je),ne=new YS(qe),re=new ww(E,L,gt,kt,Te,ne),ve=new qw(E,qe),Se=new Ew,te=new Dw(gt),Ne=new qS(E,L,be,ce,p,l),_e=new Bw(E,ce,kt),Ee=new Xw(k,hn,kt,be),Q=new jS(k,gt,hn),he=new oM(k,gt,hn),hn.programs=re.programs,E.capabilities=kt,E.extensions=gt,E.properties=qe,E.renderLists=Se,E.shadowMap=_e,E.state=be,E.info=hn}b!==pi&&(C=new dM(b,t.width,t.height,o,s,r));let ue=new Mp(E,k);this.xr=ue,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let A=gt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=gt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(A){A===void 0||A===ae||(ae=A,this.setSize(xe,me,!1))},this.getSize=function(A){return A.set(xe,me)},this.setSize=function(A,B,J=!0){if(ue.isPresenting){ze("WebGLRenderer: Can't change size while VR device is presenting.");return}xe=A,me=B,t.width=Math.floor(A*ae),t.height=Math.floor(B*ae),J===!0&&(t.style.width=A+"px",t.style.height=B+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(xe*ae,me*ae).floor()},this.setDrawingBufferSize=function(A,B,J){xe=A,me=B,ae=J,t.width=Math.floor(A*J),t.height=Math.floor(B*J),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,A,B)},this.setEffects=function(A){if(b===pi){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let B=0;B<A.length;B++)if(A[B].isOutputPass===!0){ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(oe)},this.getViewport=function(A){return A.copy(Ve)},this.setViewport=function(A,B,J,j){A.isVector4?Ve.set(A.x,A.y,A.z,A.w):Ve.set(A,B,J,j),be.viewport(oe.copy(Ve).multiplyScalar(yt()).round())},this.getScissor=function(A){return A.copy(ct)},this.setScissor=function(A,B,J,j){A.isVector4?ct.set(A.x,A.y,A.z,A.w):ct.set(A,B,J,j),be.scissor($.copy(ct).multiplyScalar(yt()).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(A){be.setScissorTest(_t=A)},this.setOpaqueSort=function(A){Ae=A},this.setTransparentSort=function(A){ot=A},this.getClearColor=function(A){return A.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(A=!0,B=!0,J=!0){let j=0;if(A){let Y=!1;if(H!==null){let Me=H.texture.format;Y=m.has(Me)}if(Y){let Me=H.texture.type,Fe=g.has(Me),we=Ne.getClearColor(),Ce=Ne.getClearAlpha(),We=we.r,Ye=we.g,Mt=we.b;Fe?(v[0]=We,v[1]=Ye,v[2]=Mt,v[3]=Ce,k.clearBufferuiv(k.COLOR,0,v)):(y[0]=We,y[1]=Ye,y[2]=Mt,y[3]=Ce,k.clearBufferiv(k.COLOR,0,y))}else j|=k.COLOR_BUFFER_BIT}B&&(j|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(j|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&k.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),I=A},this.dispose=function(){t.removeEventListener("webglcontextlost",ut,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),C!==null&&C.dispose(),Ne.dispose(),Se.dispose(),te.dispose(),Je.dispose(),qe.dispose(),L.dispose(),ce.dispose(),X.dispose(),Te.dispose(),Ee.dispose(),re.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",e0),ue.removeEventListener("sessionend",t0),Pr.stop()};function ut(A){A.preventDefault(),cl("WebGLRenderer: Context Lost."),P=!0}function ke(){cl("WebGLRenderer: Context Restored."),P=!1;let A=hn.autoReset,B=_e.enabled,J=_e.autoUpdate,j=_e.needsUpdate,Y=_e.type;Ke(),hn.autoReset=A,_e.enabled=B,_e.autoUpdate=J,_e.needsUpdate=j,_e.type=Y}function Re(A){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function dt(A){let B=A.target;B.removeEventListener("dispose",dt),_n(B)}function _n(A){zi(A),qe.remove(A)}function zi(A){let B=qe.get(A).programs;B!==void 0&&(B.forEach(function(J){re.releaseProgram(J)}),(A.isShaderMaterial||A.isNodeMaterial)&&re.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,J,j,Y,Me){B===null&&(B=st);let Fe=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,we=wv(A,B,J,j,Y);be.setMaterial(j,Fe);let Ce=J.index,We=1;if(j.wireframe===!0){if(Ce=X.getWireframeAttribute(J),Ce===void 0)return;We=2}let Ye=J.drawRange,Mt=J.attributes.position,Be=Ye.start*We,xt=(Ye.start+Ye.count)*We;Me!==null&&(Be=Math.max(Be,Me.start*We),xt=Math.min(xt,(Me.start+Me.count)*We)),Ce!==null?(Be=Math.max(Be,0),xt=Math.min(xt,Ce.count)):Mt!=null&&(Be=Math.max(Be,0),xt=Math.min(xt,Mt.count));let un=xt-Be;if(un<0||un===1/0)return;Te.setup(Y,j,we,J,Ce);let Ht,zt=Q;if(Ce!==null&&(Ht=T.get(Ce),zt=he,zt.setIndex(Ht)),Y.isMesh)j.wireframe===!0?(be.setLineWidth(j.wireframeLinewidth*yt()),zt.setMode(k.LINES)):zt.setMode(k.TRIANGLES);else if(Y.isLine){let qn=j.linewidth;qn===void 0&&(qn=1),be.setLineWidth(qn*yt()),Y.isLineSegments?zt.setMode(k.LINES):Y.isLineLoop?zt.setMode(k.LINE_LOOP):zt.setMode(k.LINE_STRIP)}else Y.isPoints?zt.setMode(k.POINTS):Y.isSprite&&zt.setMode(k.TRIANGLES);if(Y.isBatchedMesh)if(gt.get("WEBGL_multi_draw"))zt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let qn=Y._multiDrawStarts,Ue=Y._multiDrawCounts,ei=Y._multiDrawCount,Lt=Ce?T.get(Ce).bytesPerElement:1,Ir=qe.get(j).currentProgram.getUniforms();for(let Xn=0;Xn<ei;Xn++)Ir.setValue(k,"_gl_DrawID",Xn),zt.render(qn[Xn]/Lt,Ue[Xn])}else if(Y.isInstancedMesh)zt.renderInstances(Be,un,Y.count);else if(J.isInstancedBufferGeometry){let qn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ue=Math.min(J.instanceCount,qn);zt.renderInstances(Be,un,Ue)}else zt.render(Be,un)};function Qm(A,B,J,j){I!==null&&A.isNodeMaterial&&I.setObject(j,A),ie===!0&&ne.setState(A,J,!1),A.transparent===!0&&A.side===Tt&&A.forceSinglePass===!1?(A.side=Bn,A.needsUpdate=!0,qo(A,B,j),A.side=gs,A.needsUpdate=!0,qo(A,B,j),A.side=Tt):qo(A,B,j)}this.compile=function(A,B,J=null){J===null&&(J=A),I!==null&&I.renderStart(A,B,J),S=te.get(J),S.init(B),M.push(S),J.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),A!==J&&A.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),S.setupLights(),I!==null&&I.updateLights(S.state.lightsArray),fe=this.localClippingEnabled,ie=ne.init(this.clippingPlanes,fe),ie===!0&&ne.setGlobalState(this.clippingPlanes,B),I!==null&&_e.render(S.state.shadowsArray,J,B);let j=new Set;return A.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Me=Y.material;if(Me)if(Array.isArray(Me))for(let Fe=0;Fe<Me.length;Fe++){let we=Me[Fe];Qm(we,J,B,Y),j.add(we)}else Qm(Me,J,B,Y),j.add(Me)}),S=M.pop(),I!==null&&I.renderEnd(),j},this.compileAsync=function(A,B,J=null){let j=this.compile(A,B,J);return new Promise(Y=>{function Me(){if(j.forEach(function(Fe){let Ce=qe.get(Fe).currentProgram;(Ce===void 0||Ce.isReady())&&j.delete(Fe)}),j.size===0){Y(A);return}setTimeout(Me,10)}gt.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let Gd=null;function Sv(A){Gd&&Gd(A)}function e0(){Pr.stop()}function t0(){Pr.start()}let Pr=new vx;Pr.setAnimationLoop(Sv),typeof self<"u"&&Pr.setContext(self),this.setAnimationLoop=function(A){Gd=A,ue.setAnimationLoop(A),A===null?Pr.stop():Pr.start()},ue.addEventListener("sessionstart",e0),ue.addEventListener("sessionend",t0),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;I!==null&&I.renderStart(A,B);let J=ue.enabled===!0&&ue.isPresenting===!0,j=C!==null&&(H===null||J)&&C.begin(E,H);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(B),B=ue.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,B,H),S=te.get(A,M.length),S.init(B),S.state.textureUnits=Je.getTextureUnits(),M.push(S),le.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?Z.setFromArrayCamera(B):z.setFromProjectionMatrix(le,Li,B.reversedDepth),fe=this.localClippingEnabled,ie=ne.init(this.clippingPlanes,fe),w=Se.get(A,x.length),w.init(),x.push(w),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){let Fe=E.xr.getDepthSensingMesh();Fe!==null&&Vd(Fe,B,-1/0,E.sortObjects)}Vd(A,B,0,E.sortObjects),w.finish(),I!==null&&I.updateLights(S.state.lightsArray),E.sortObjects===!0&&w.sort(Ae,ot),ht=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,ht&&Ne.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),ie===!0&&ne.beginShadows();let Y=S.state.shadowsArray;if(_e.render(Y,A,B),ie===!0&&ne.endShadows(),(j&&C.hasRenderPass())===!1){let Fe=w.opaque,we=w.transmissive;if(S.setupLights(),B.isArrayCamera){let Ce=B.cameras;if(we.length>0)for(let We=0,Ye=Ce.length;We<Ye;We++){let Mt=Ce[We];i0(Fe,we,A,Mt)}ht&&Ne.render(A);for(let We=0,Ye=Ce.length;We<Ye;We++){let Mt=Ce[We];n0(w,A,Mt,Mt.viewport)}}else we.length>0&&i0(Fe,we,A,B),ht&&Ne.render(A),n0(w,A,B)}H!==null&&N===0&&(Je.updateMultisampleRenderTarget(H),Je.updateRenderTargetMipmap(H)),j&&C.end(E),A.isScene===!0&&A.onAfterRender(E,A,B),Te.resetDefaultState(),G=-1,K=null,M.pop(),M.length>0?(S=M[M.length-1],Je.setTextureUnits(S.state.textureUnits),ie===!0&&ne.setGlobalState(E.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,I!==null&&I.renderEnd()};function Vd(A,B,J,j){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)J=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){let Fe=B.isArrayCamera?Z:z;if(!A.frustumCulled||A.intersectsFrustum(Fe)){j&&Pe.setFromMatrixPosition(A.matrixWorld).applyMatrix4(le);let we=ce.update(A),Ce=A.material;Ce.visible&&w.push(A,we,Ce,J,Pe.z,null,B)}}else if(A.isMesh||A.isLine||A.isPoints){let Fe=B.isArrayCamera?Z:z;if(!A.frustumCulled||A.intersectsFrustum(Fe)){let we=ce.update(A),Ce=A.material;if(j&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Pe.copy(A.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Pe.copy(we.boundingSphere.center)),Pe.applyMatrix4(A.matrixWorld).applyMatrix4(le)),Array.isArray(Ce)){let We=we.groups;for(let Ye=0,Mt=We.length;Ye<Mt;Ye++){let Be=We[Ye],xt=Ce[Be.materialIndex];xt&&xt.visible&&w.push(A,we,xt,J,Pe.z,Be,B)}}else Ce.visible&&w.push(A,we,Ce,J,Pe.z,null,B)}}}let Me=A.children;for(let Fe=0,we=Me.length;Fe<we;Fe++)Vd(Me[Fe],B,J,j)}function n0(A,B,J,j){let{opaque:Y,transmissive:Me,transparent:Fe}=A;S.setupLightsView(J),ie===!0&&ne.setGlobalState(E.clippingPlanes,J),j&&be.viewport(oe.copy(j)),Y.length>0&&Lc(Y,B,J),Me.length>0&&Lc(Me,B,J),Fe.length>0&&Lc(Fe,B,J),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function i0(A,B,J,j){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[j.id]===void 0){let Be=gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[j.id]=new qt(1,1,{generateMipmaps:!0,type:Be?En:pi,minFilter:Yn,samples:Math.max(4,kt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ft.workingColorSpace})}let Me=S.state.transmissionRenderTarget[j.id],Fe=j.viewport||oe;Me.setSize(Fe.z*E.transmissionResolutionScale,Fe.w*E.transmissionResolutionScale);let we=E.getRenderTarget(),Ce=E.getActiveCubeFace(),We=E.getActiveMipmapLevel();E.setRenderTarget(Me),E.getClearColor(q),de=E.getClearAlpha(),de<1&&E.setClearColor(16777215,.5),E.clear(),ht&&Ne.render(J);let Ye=E.toneMapping;E.toneMapping=Ui;let Mt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),S.setupLightsView(j),ie===!0&&ne.setGlobalState(E.clippingPlanes,j),Lc(A,J,j),Je.updateMultisampleRenderTarget(Me),Je.updateRenderTargetMipmap(Me),gt.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let xt=0,un=B.length;xt<un;xt++){let Ht=B[xt],{object:zt,geometry:qn,material:Ue,group:ei}=Ht;if(Ue.side===Tt&&zt.layers.test(j.layers)){let Lt=Ue.side;Ue.side=Bn,Ue.needsUpdate=!0,s0(zt,J,j,qn,Ue,ei),Ue.side=Lt,Ue.needsUpdate=!0,Be=!0}}Be===!0&&(Je.updateMultisampleRenderTarget(Me),Je.updateRenderTargetMipmap(Me))}E.setRenderTarget(we,Ce,We),E.setClearColor(q,de),Mt!==void 0&&(j.viewport=Mt),E.toneMapping=Ye}function Lc(A,B,J){let j=B.isScene===!0?B.overrideMaterial:null;for(let Y=0,Me=A.length;Y<Me;Y++){let Fe=A[Y],{object:we,geometry:Ce,group:We}=Fe,Ye=Fe.material;Ye.allowOverride===!0&&j!==null&&(Ye=j),we.layers.test(J.layers)&&s0(we,B,J,Ce,Ye,We)}}function s0(A,B,J,j,Y,Me){I!==null&&Y.isNodeMaterial&&I.setObject(A,Y),A.onBeforeRender(E,B,J,j,Y,Me),A.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Y.onBeforeRender(E,B,J,j,A,Me),Y.transparent===!0&&Y.side===Tt&&Y.forceSinglePass===!1?(Y.side=Bn,Y.needsUpdate=!0,E.renderBufferDirect(J,B,j,Y,A,Me),Y.side=gs,Y.needsUpdate=!0,E.renderBufferDirect(J,B,j,Y,A,Me),Y.side=Tt):E.renderBufferDirect(J,B,j,Y,A,Me),A.onAfterRender(E,B,J,j,Y,Me)}function r0(A){let B=0;for(let J of A)J.texture!==null&&B++;return B}function qo(A,B,J){B.isScene!==!0&&(B=st);let j=qe.get(A),Y=S.state.lights,Me=S.state.shadowsArray,Fe=Y.state.version,we=re.getParameters(A,Y.state,Me,B,J,S.state.lightProbeGridArray),Ce=re.getProgramCacheKey(we),We=j.programs;j.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?B.environment:null,j.fog=B.fog;let Ye=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;j.envMap=L.get(A.envMap||j.environment,Ye),j.envMapRotation=j.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,We===void 0&&(A.addEventListener("dispose",dt),We=new Map,j.programs=We,j.programVariants=new Map);let Mt=We.get(Ce);if(Mt!==void 0){if(j.currentProgram===Mt&&j.lightsStateVersion===Fe)return o0(A,we),Mt}else we.uniforms=re.getUniforms(A),I!==null&&A.isNodeMaterial&&I.build(A,J,we),A.onBeforeCompile(we,E),Mt=re.acquireProgram(we,Ce),We.set(Ce,Mt),j.uniforms=we.uniforms;let Be=j.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Be.clippingPlanes=ne.uniform),o0(A,we),j.needsLights=Av(A),j.lightsStateVersion=Fe,j.needsLights&&(Be.ambientLightColor.value=Y.state.ambient,Be.sunLights.value=Y.state.sun,Be.sunLightShadows.value=Y.state.sunShadow,Be.directionalLights.value=Y.state.directional,Be.directionalLightShadows.value=Y.state.directionalShadow,Be.spotLights.value=Y.state.spot,Be.spotLightShadows.value=Y.state.spotShadow,Be.rectAreaLights.value=Y.state.rectArea,Be.ltc_1.value=Y.state.rectAreaLTC1,Be.ltc_2.value=Y.state.rectAreaLTC2,Be.pointLights.value=Y.state.point,Be.pointLightShadows.value=Y.state.pointShadow,Be.hemisphereLights.value=Y.state.hemi,Be.sunShadowMatrix.value=Y.state.sunShadowMatrix,Be.sunShadowCascade.value=Y.state.sunShadowCascade,Be.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Be.spotLightMatrix.value=Y.state.spotLightMatrix,Be.spotLightMap.value=Y.state.spotLightMap,Be.pointShadowMatrix.value=Y.state.pointShadowMatrix),j.numLightProbeGrids=r0(S.state.lightProbeGridArray),j.currentProgram=Mt,j.uniformsList=null,Mt}function Mv(A,B,J,j,Y){let Me=qe.get(A),Fe=Me.currentProgram.id+","+j+","+Y,we=Me.programVariants.get(Fe);return we===void 0?(we=qo(A,B,J),Me.programVariants.set(Fe,we)):(Me.currentProgram=we,Me.uniformsList=null,Me.outputColorSpace=j,Me.toneMapping=Y),we}function a0(A){if(A.uniformsList===null){let B=A.currentProgram.getUniforms();A.uniformsList=po.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function o0(A,B){let J=qe.get(A);J.outputColorSpace=B.outputColorSpace,J.batching=B.batching,J.batchingColor=B.batchingColor,J.instancing=B.instancing,J.instancingColor=B.instancingColor,J.instancingMorph=B.instancingMorph,J.skinning=B.skinning,J.morphTargets=B.morphTargets,J.morphNormals=B.morphNormals,J.morphColors=B.morphColors,J.morphTargetsCount=B.morphTargetsCount,J.numClippingPlanes=B.numClippingPlanes,J.numIntersection=B.numClipIntersection,J.vertexAlphas=B.vertexAlphas,J.vertexTangents=B.vertexTangents,J.toneMapping=B.toneMapping}function wv(A,B,J,j,Y){B.isScene!==!0&&(B=st),Je.resetTextureUnits();let Me=B.fog,Fe=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?B.environment:null,we=H===null?E.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:ft.workingColorSpace,Ce=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,We=L.get(j.envMap||Fe,Ce),Ye=j.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Mt=!!J.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Be=!!J.morphAttributes.position,xt=!!J.morphAttributes.normal,un=!!J.morphAttributes.color,Ht=Ui;j.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Ht=E.toneMapping);let zt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,qn=zt!==void 0?zt.length:0,Ue=qe.get(j),ei=S.state.lights;if(ie===!0&&(fe===!0||A!==K)){let Kt=A===K&&j.id===G;ne.setState(j,A,Kt)}let Lt=!1,Ir=!1;j.version===Ue.__version?Ue.needsLights&&Ue.lightsStateVersion!==ei.state.version||Y.isBatchedMesh&&Ue.batching===!1||!Y.isBatchedMesh&&Ue.batching===!0||Y.isBatchedMesh&&Ue.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Ue.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Ue.instancing===!1||!Y.isInstancedMesh&&Ue.instancing===!0||Y.isSkinnedMesh&&Ue.skinning===!1||!Y.isSkinnedMesh&&Ue.skinning===!0||Y.isInstancedMesh&&Ue.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ue.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ue.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ue.instancingMorph===!1&&Y.morphTexture!==null||Ue.envMap!==We||j.fog===!0&&Ue.fog!==Me||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==ne.numPlanes||Ue.numIntersection!==ne.numIntersection)||Ue.vertexAlphas!==Ye||Ue.vertexTangents!==Mt||Ue.morphTargets!==Be||Ue.morphNormals!==xt||Ue.morphColors!==un||Ue.morphTargetsCount!==qn||Ue.numLightProbeGrids!==r0(S.state.lightProbeGridArray)?Lt=!0:(Ue.outputColorSpace!==we||Ue.toneMapping!==Ht)&&(Ir=!0):(Lt=!0,Ue.__version=j.version);let Xn=Ue.currentProgram;(Lt===!0||Ir===!0)&&(Xn=Ir===!0?Mv(j,B,Y,we,Ht):qo(j,B,Y),I&&j.isNodeMaterial&&I.onUpdateProgram(j,Xn,Ue));let Dc=!1,$s=!1,Lr=!1,Rt=Xn.getUniforms(),Ln=Ue.uniforms;if(be.useProgram(Xn.program)&&(Dc=!0,$s=!0,Lr=!0),j.id!==G&&(G=j.id,$s=!0),Dc||K!==A){be.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Rt.setValue(k,"projectionMatrix",A.projectionMatrix),Rt.setValue(k,"viewMatrix",A.matrixWorldInverse);let Tn=Rt.map.cameraPosition;Tn!==void 0&&Tn.setValue(k,Oe.setFromMatrixPosition(A.matrixWorld)),kt.logarithmicDepthBuffer&&Rt.setValue(k,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Rt.setValue(k,"isOrthographic",A.isOrthographicCamera===!0),K!==A&&(K=A,$s=!0,Lr=!0)}if(Ue.needsLights&&(ei.state.sunShadowMap.length>0&&Rt.setValue(k,"sunShadowMap",ei.state.sunShadowMap,Je),ei.state.directionalShadowMap.length>0&&Rt.setValue(k,"directionalShadowMap",ei.state.directionalShadowMap,Je),ei.state.spotShadowMap.length>0&&Rt.setValue(k,"spotShadowMap",ei.state.spotShadowMap,Je),ei.state.pointShadowMap.length>0&&Rt.setValue(k,"pointShadowMap",ei.state.pointShadowMap,Je)),Y.isSkinnedMesh){Rt.setOptional(k,Y,"bindMatrix"),Rt.setOptional(k,Y,"bindMatrixInverse");let Kt=Y.skeleton;Kt&&(Kt.boneTexture===null&&Kt.computeBoneTexture(),Rt.setValue(k,"boneTexture",Kt.boneTexture,Je))}Y.isBatchedMesh&&(Rt.setOptional(k,Y,"batchingTexture"),Rt.setValue(k,"batchingTexture",Y._matricesTexture,Je),Rt.setOptional(k,Y,"batchingIdTexture"),Rt.setValue(k,"batchingIdTexture",Y._indirectTexture,Je),Rt.setOptional(k,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Rt.setValue(k,"batchingColorTexture",Y._colorsTexture,Je));let Gi=J.morphAttributes;if((Gi.position!==void 0||Gi.normal!==void 0||Gi.color!==void 0)&&U.update(Y,J,Xn),($s||Ue.receiveShadow!==Y.receiveShadow)&&(Ue.receiveShadow=Y.receiveShadow,Rt.setValue(k,"receiveShadow",Y.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&B.environment!==null&&(Ln.envMapIntensity.value=B.environmentIntensity),Ln.dfgLUT!==void 0&&(Ln.dfgLUT.value=Kw()),$s){if(Rt.setValue(k,"toneMappingExposure",E.toneMappingExposure),Ue.needsLights&&Tv(Ln,Lr),Me&&j.fog===!0&&ve.refreshFogUniforms(Ln,Me),ve.refreshMaterialUniforms(Ln,j,ae,me,S.state.transmissionRenderTarget[A.id]),Ue.needsLights&&Ue.numLightProbeGrids>0){let Kt=_,Tn=0;for(let os of S.state.lightProbeGridArray)os.texture!==null&&(Kt.textures[Tn]=os.texture,Kt.min[Tn]=os.boundingBox.min,Kt.max[Tn]=os.boundingBox.max,Kt.resolution[Tn]=os.resolution,Kt.intensity[Tn]=os.intensity,Tn++);for(let os in Kt)Kt[os].length=Tn;Ln.probesSH.value=Kt.textures,Ln.probesMin.value=Kt.min,Ln.probesMax.value=Kt.max,Ln.probesResolution.value=Kt.resolution,Ln.probesIntensity.value=Kt.intensity}po.upload(k,a0(Ue),Ln,Je)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(po.upload(k,a0(Ue),Ln,Je),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Rt.setValue(k,"center",Y.center),Rt.setValue(k,"modelViewMatrix",Y.modelViewMatrix),Rt.setValue(k,"normalMatrix",Y.normalMatrix),Rt.setValue(k,"modelMatrix",Y.matrixWorld),j.uniformsGroups!==void 0){let Kt=j.uniformsGroups;for(let Tn=0,os=Kt.length;Tn<os;Tn++){let c0=Kt[Tn];Ee.update(c0,Xn),Ee.bind(c0,Xn)}}return Xn}function Tv(A,B){A.ambientLightColor.needsUpdate=B,A.sunLights.needsUpdate=B,A.sunLightShadows.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function Av(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(A,B,J){let j=qe.get(A);j.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),qe.get(A.texture).__webglTexture=B,qe.get(A.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:J,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,B){let J=qe.get(A);J.__webglFramebuffer=B,J.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(A,B=0,J=0){H=A,V=B,N=J;let j=null,Y=!1,Me=!1;if(A){let we=qe.get(A);if(we.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(k.FRAMEBUFFER,we.__webglFramebuffer),oe.copy(A.viewport),$.copy(A.scissor),pe=A.scissorTest,be.viewport(oe),be.scissor($),be.setScissorTest(pe),G=-1;return}else if(we.__webglFramebuffer===void 0)Je.setupRenderTarget(A);else if(we.__hasExternalTextures)Je.rebindTextures(A,qe.get(A.texture).__webglTexture,qe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ye=A.depthTexture;if(we.__boundDepthTexture!==Ye){if(Ye!==null&&qe.has(Ye)&&(A.width!==Ye.image.width||A.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Je.setupDepthRenderbuffer(A)}}let Ce=A.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(Me=!0);let We=qe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(We[B])?j=We[B][J]:j=We[B],Y=!0):A.samples>0&&Je.useMultisampledRTT(A)===!1?j=qe.get(A).__webglMultisampledFramebuffer:Array.isArray(We)?j=We[J]:j=We,oe.copy(A.viewport),$.copy(A.scissor),pe=A.scissorTest}else oe.copy(Ve).multiplyScalar(ae).round(),$.copy(ct).multiplyScalar(ae).round(),pe=_t;if(J!==0&&(j=D),be.bindFramebuffer(k.FRAMEBUFFER,j)&&be.drawBuffers(A,j),be.viewport(oe),be.scissor($),be.setScissorTest(pe),Y){let we=qe.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+B,we.__webglTexture,J)}else if(Me){let we=B;for(let Ce=0;Ce<A.textures.length;Ce++){let We=qe.get(A.textures[Ce]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ce,We.__webglTexture,J,we)}}else if(A!==null&&J!==0){let we=qe.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,we.__webglTexture,J)}G=-1};function l0(A){let B=qe.get(A);return(B.__readFormat!==A.format||B.__readType!==A.type)&&(B.__readFormat=A.format,B.__readType=A.type,B.__formatReadable=kt.textureFormatReadable(A.format),B.__typeReadable=kt.textureTypeReadable(A.type)),B}this.readRenderTargetPixels=function(A,B,J,j,Y,Me,Fe,we=0){if(!(A&&A.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=qe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ce=Ce[Fe]),Array.isArray(Ce)&&(Ce=Ce[0]),Ce){let We=be.getBoundFramebuffer(k.READ_FRAMEBUFFER);be.bindFramebuffer(k.READ_FRAMEBUFFER,Ce);try{let Ye=A.textures[we],Mt=Ye.format,Be=Ye.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+we);let xt=l0(Ye);if(xt.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(xt.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-j&&J>=0&&J<=A.height-Y&&k.readPixels(B,J,j,Y,ge.convert(Mt),ge.convert(Be),Me)}finally{be.bindFramebuffer(k.READ_FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(A,B,J,j,Y,Me,Fe,we=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=qe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ce=Ce[Fe]),Array.isArray(Ce)&&(Ce=Ce[0]),Ce)if(B>=0&&B<=A.width-j&&J>=0&&J<=A.height-Y){let We=be.getBoundFramebuffer(k.READ_FRAMEBUFFER);be.bindFramebuffer(k.READ_FRAMEBUFFER,Ce);let Ye=A.textures[we],Mt=Ye.format,Be=Ye.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+we);let xt=l0(Ye);if(xt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(xt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let un=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,un),k.bufferData(k.PIXEL_PACK_BUFFER,Me.byteLength,k.STREAM_READ),k.readPixels(B,J,j,Y,ge.convert(Mt),ge.convert(Be),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),be.bindFramebuffer(k.READ_FRAMEBUFFER,We);let Ht=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Hg(k,Ht,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,un),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Me),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(un),k.deleteSync(Ht),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,B=null,J=0){let j=Math.pow(2,-J),Y=Math.floor(A.image.width*j),Me=Math.floor(A.image.height*j),Fe=B!==null?B.x:0,we=B!==null?B.y:0;Je.setTexture2D(A,0),be.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,J,0,0,Fe,we,Y,Me),be.unbindTexture()},this.copyTextureToTexture=function(A,B,J=null,j=null,Y=0,Me=0){let Fe,we,Ce,We,Ye,Mt,Be,xt,un,Ht=A.isCompressedTexture?A.mipmaps[Me]:A.image;if(J!==null)Fe=J.max.x-J.min.x,we=J.max.y-J.min.y,Ce=J.isBox3?J.max.z-J.min.z:1,We=J.min.x,Ye=J.min.y,Mt=J.isBox3?J.min.z:0;else{let Rt=Math.pow(2,-Y);Fe=Math.floor(A.width*Rt),we=Math.floor(A.height*Rt),A.isDataArrayTexture?Ce=Ht.depth:A.isData3DTexture?Ce=Math.floor(Ht.depth*Rt):Ce=1,We=0,Ye=0,Mt=0}j!==null?(Be=j.x,xt=j.y,un=j.z):(Be=0,xt=0,un=0);let zt=ge.convert(B.format),qn=ge.convert(B.type),Ue;B.isData3DTexture?(Je.setTexture3D(B,0),Ue=k.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Je.setTexture2DArray(B,0),Ue=k.TEXTURE_2D_ARRAY):(Je.setTexture2D(B,0),Ue=k.TEXTURE_2D),be.activeTexture(k.TEXTURE0),be.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,B.flipY),be.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),be.pixelStorei(k.UNPACK_ALIGNMENT,B.unpackAlignment);let ei=be.getParameter(k.UNPACK_ROW_LENGTH),Lt=be.getParameter(k.UNPACK_IMAGE_HEIGHT),Ir=be.getParameter(k.UNPACK_SKIP_PIXELS),Xn=be.getParameter(k.UNPACK_SKIP_ROWS),Dc=be.getParameter(k.UNPACK_SKIP_IMAGES);be.pixelStorei(k.UNPACK_ROW_LENGTH,Ht.width),be.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ht.height),be.pixelStorei(k.UNPACK_SKIP_PIXELS,We),be.pixelStorei(k.UNPACK_SKIP_ROWS,Ye),be.pixelStorei(k.UNPACK_SKIP_IMAGES,Mt);let $s=A.isDataArrayTexture||A.isData3DTexture,Lr=B.isDataArrayTexture||B.isData3DTexture;if(A.isDepthTexture){let Rt=qe.get(A),Ln=qe.get(B),Gi=qe.get(Rt.__renderTarget),Kt=qe.get(Ln.__renderTarget);be.bindFramebuffer(k.READ_FRAMEBUFFER,Gi.__webglFramebuffer),be.bindFramebuffer(k.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer);for(let Tn=0;Tn<Ce;Tn++)$s&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,qe.get(A).__webglTexture,Y,Mt+Tn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,qe.get(B).__webglTexture,Me,un+Tn)),k.blitFramebuffer(We,Ye,We+Fe,Ye+we,Be,xt,Be+Fe,xt+we,k.DEPTH_BUFFER_BIT,k.NEAREST);be.bindFramebuffer(k.READ_FRAMEBUFFER,null),be.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(Y!==0||A.isRenderTargetTexture||qe.has(A)){let Rt=qe.get(A),Ln=qe.get(B);be.bindFramebuffer(k.READ_FRAMEBUFFER,F),be.bindFramebuffer(k.DRAW_FRAMEBUFFER,O);for(let Gi=0;Gi<Ce;Gi++)$s?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Rt.__webglTexture,Y,Mt+Gi):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Rt.__webglTexture,Y),Lr?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ln.__webglTexture,Me,un+Gi):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ln.__webglTexture,Me),Y!==0?k.blitFramebuffer(We,Ye,We+Fe,Ye+we,Be,xt,Be+Fe,xt+we,k.COLOR_BUFFER_BIT,k.NEAREST):Lr?k.copyTexSubImage3D(Ue,Me,Be,xt,un+Gi,We,Ye,Fe,we):k.copyTexSubImage2D(Ue,Me,Be,xt,We,Ye,Fe,we);be.bindFramebuffer(k.READ_FRAMEBUFFER,null),be.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Lr?A.isDataTexture||A.isData3DTexture?k.texSubImage3D(Ue,Me,Be,xt,un,Fe,we,Ce,zt,qn,Ht.data):B.isCompressedArrayTexture?k.compressedTexSubImage3D(Ue,Me,Be,xt,un,Ht.width,Ht.height,Ce,zt,Ht.data):k.texSubImage3D(Ue,Me,Be,xt,un,Fe,we,Ce,zt,qn,Ht):A.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Me,Be,xt,Fe,we,zt,qn,Ht.data):A.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Me,Be,xt,Ht.width,Ht.height,zt,Ht.data):k.texSubImage2D(k.TEXTURE_2D,Me,Be,xt,Fe,we,zt,qn,Ht);be.pixelStorei(k.UNPACK_ROW_LENGTH,ei),be.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Lt),be.pixelStorei(k.UNPACK_SKIP_PIXELS,Ir),be.pixelStorei(k.UNPACK_SKIP_ROWS,Xn),be.pixelStorei(k.UNPACK_SKIP_IMAGES,Dc),Me===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&k.generateMipmap(Ue),be.unbindTexture()},this.initRenderTarget=function(A){qe.get(A).__webglFramebuffer===void 0&&Je.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Je.setTextureCube(A,0):A.isData3DTexture?Je.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Je.setTexture2DArray(A,0):Je.setTexture2D(A,0),be.unbindTexture()},this.resetState=function(){V=0,N=0,H=null,be.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}};function Vu(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new bt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Px(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let b=0;b<a[h].length;++b)f.push(a[h][b][d]);let p=Px(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Px(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?wn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new Nt(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){let b=h.getComponent(d,p);o.setComponent(d+u,p,b)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var Yw=new Float64Array(1),sE=new Int32Array(Yw.buffer);function wp(i,e){if(e===$f)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===fo||e===Zl){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===fo)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Hu(i){let e=new Map,t=new Map,n=i.clone();return Ix(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Ix(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Ix(i.children[n],e.children[n],t)}var Wu=class extends ms{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ip(t)}),this.register(function(t){return new Lp(t)}),this.register(function(t){return new Dp(t)}),this.register(function(t){return new Vp(t)}),this.register(function(t){return new Hp(t)}),this.register(function(t){return new Wp(t)}),this.register(function(t){return new Fp(t)}),this.register(function(t){return new Up(t)}),this.register(function(t){return new Op(t)}),this.register(function(t){return new Bp(t)}),this.register(function(t){return new Pp(t)}),this.register(function(t){return new kp(t)}),this.register(function(t){return new Np(t)}),this.register(function(t){return new Gp(t)}),this.register(function(t){return new zp(t)}),this.register(function(t){return new Rp(t)}),this.register(function(t){return new qu(t,pt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new qu(t,pt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new qp(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Gs.extractUrlBase(e);a=Gs.resolveURL(c,this.path)}else a=Gs.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new io(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Ux){try{a[pt.KHR_BINARY_GLTF]=new Xp(e)}catch(u){s&&s(u);return}r=JSON.parse(a[pt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Qp(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case pt.KHR_MATERIALS_UNLIT:a[u]=new Cp;break;case pt.KHR_DRACO_MESH_COMPRESSION:a[u]=new jp(r,this.dracoLoader);break;case pt.KHR_TEXTURE_TRANSFORM:a[u]=new Kp;break;case pt.KHR_MESH_QUANTIZATION:a[u]=new Yp;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Jw(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function ln(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var pt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Rp=class{constructor(e){this.parser=e,this.name=pt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new De(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],ni);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Qr(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Fl(h),c.distance=u;break;case"spot":c=new Nl(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),_s(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Cp=class{constructor(){this.name=pt.KHR_MATERIALS_UNLIT}getMaterialType(){return ii}extendParams(e,t,n){let s=[];e.color=new De(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],ni),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ot))}return Promise.all(s)}},Pp=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Ip=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return ln(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new se(r,r)}return Promise.all(s)}},Lp=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return ln(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Dp=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return ln(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Np=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return ln(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Fp=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_SHEEN}getMaterialType(e){return ln(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new De(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],ni)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Ot)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Up=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return ln(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Op=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_VOLUME}getMaterialType(e){return ln(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new De().setRGB(r[0],r[1],r[2],ni),Promise.all(s)}},Bp=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_IOR}getMaterialType(e){return ln(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},kp=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return ln(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new De().setRGB(r[0],r[1],r[2],ni),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Ot)),Promise.all(s)}},zp=class{constructor(e){this.parser=e,this.name=pt.EXT_MATERIALS_BUMP}getMaterialType(e){return ln(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Gp=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return ln(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Vp=class{constructor(e){this.parser=e,this.name=pt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Hp=class{constructor(e){this.parser=e,this.name=pt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Wp=class{constructor(e){this.parser=e,this.name=pt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},qu=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},qp=class{constructor(e){this.name=pt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Oi.TRIANGLES&&c.mode!==Oi.TRIANGLE_STRIP&&c.mode!==Oi.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let p of u){let b=new Ge,m=new R,g=new wt,v=new R(1,1,1),y=new qr(p.geometry,p.material,d);for(let w=0;w<d;w++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,w),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,w),l.SCALE&&v.fromBufferAttribute(l.SCALE,w),y.setMatrixAt(w,b.compose(m,g,v));let _=null;for(let w in l)if(w==="_COLOR_0"){let S=l[w];y.instanceColor=new On(S.array,S.itemSize,S.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(_===null){let x=y.geometry;_=new bt,_.name=x.name;for(let M in x.attributes)_.setAttribute(M,x.attributes[M]);for(let M in x.morphAttributes)_.morphAttributes[M]=x.morphAttributes[M];x.index!==null&&_.setIndex(x.index),_.morphTargetsRelative=x.morphTargetsRelative;for(let M of x.groups)_.addGroup(M.start,M.count,M.materialIndex);x.boundingBox!==null&&(_.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(_.boundingSphere=x.boundingSphere.clone()),_.drawRange.start=x.drawRange.start,_.drawRange.count=x.drawRange.count,_.userData=Object.assign({},x.userData),y.geometry=_}let S=l[w];_.setAttribute(w,new On(S.array,S.itemSize,S.normalized))}en.prototype.copy.call(y,p),this.parser.assignFinalMaterial(y),f.push(y)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Ux="glTF",nc=12,Lx={JSON:1313821514,BIN:5130562},Xp=class{constructor(e){this.name=pt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,nc),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Ux)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-nc,r=new DataView(e,nc),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===Lx.JSON){let c=new Uint8Array(e,nc+a,o);this.content=n.decode(c)}else if(l===Lx.BIN){let c=nc+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},jp=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=pt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=Zp[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Zp[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],f=xo[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let p in f.attributes){let b=f.attributes[p],m=l[p];m!==void 0&&(b.normalized=m)}u(f)},o,c,ni,d)})})}},Kp=class{constructor(){this.name=pt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Yp=class{constructor(){this.name=pt.KHR_MESH_QUANTIZATION}},Xu=class extends fs{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,p=e*c,b=p-c,m=-2*f+3*d,g=f-d,v=1-m,y=g-d+u;for(let _=0;_!==o;_++){let w=a[b+_+o],S=a[b+_+l]*h,x=a[p+_+o],M=a[p+_]*h;r[_]=v*w+y*S+m*x+g*M}return r}},Zw=new wt,Jp=class extends Xu{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Zw.fromArray(r).normalize().toArray(r),r}},Oi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},xo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Dx={9728:Wt,9729:mn,9984:co,9985:jh,9986:Hl,9987:Yn},Nx={33071:Ii,33648:qa,10497:Un},Tp={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Zp={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},dr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},$w={CUBICSPLINE:void 0,LINEAR:Gr,STEP:zr},Ap={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Qw(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Jt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:gs})),i.DefaultMaterial}function ra(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function _s(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function eT(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function tT(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function nT(i){let e,t=i.extensions&&i.extensions[pt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ep(t.attributes):e=i.indices+":"+Ep(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Ep(i.targets[n]);return e}function Ep(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function $p(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function iT(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var sT=new Ge,Qp=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Jw,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new $r(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Ul(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new io(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return ra(r,o,s),_s(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[pt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Gs.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Tp[s.type],o=xo[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Nt(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=Tp[s.type],c=xo[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,b,m;if(f&&f!==u){let g=Math.floor(d/f),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,y=t.cache.get(v);y||(b=new c(o,g*f,s.count*f/h),y=new Hr(b,f/h),t.cache.add(v,y)),m=new ui(y,l,d%f/h,p)}else o===null?b=new c(s.count*l):b=new c(o,d,s.count*l),m=new Nt(b,l,p);if(s.sparse!==void 0){let g=Tp.SCALAR,v=xo[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,w=new v(a[1],y,s.sparse.count*g),S=new c(a[2],_,s.sparse.count*l);o!==null&&(m=new Nt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let x=0,M=w.length;x<M;x++){let C=w[x];if(m.setX(C,S[x*l]),l>=2&&m.setY(C,S[x*l+1]),l>=3&&m.setZ(C,S[x*l+2]),l>=4&&m.setW(C,S[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=Dx[d.magFilter]||mn,h.minFilter=Dx[d.minFilter]||Yn,h.wrapS=Nx[d.wrapS]||Un,h.wrapT=Nx[d.wrapT]||Un,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Wt&&h.minFilter!==mn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,p){t.parse(d,f,p)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(d){return new Promise(function(f,p){let b=f;t.isImageBitmapLoader===!0&&(b=function(m){let g=new gn(m);g.needsUpdate=!0,f(g)}),t.load(Gs.resolveURL(d,r.path),b,void 0,p)})})}let u=h.then(function(d){return c===!0&&o.revokeObjectURL(l),_s(d,a),d.userData.mimeType=a.mimeType||iT(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[pt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[pt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[pt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new rr,di.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Qa,di.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Jt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[pt.KHR_MATERIALS_UNLIT]){let u=s[pt.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new De(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],ni),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Ot)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Tt);let h=r.alphaMode||Ap.OPAQUE;if(h===Ap.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Ap.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==ii&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new se(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==ii&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==ii){let u=r.emissiveFactor;o.emissive=new De().setRGB(u[0],u[1],u[2],ni)}return r.emissiveTexture!==void 0&&a!==ii&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Ot)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),_s(u,r),t.associations.set(u,{materials:e}),r.extensions&&ra(s,u,r),u})}createUniqueName(e){let t=Ut.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[pt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Fx(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=nT(c),u=s[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[pt.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Fx(new bt,c,t),c.mode===Oi.TRIANGLE_STRIP?d=d.then(f=>wp(f,Zl)):c.mode===Oi.TRIANGLE_FAN&&(d=d.then(f=>wp(f,fo))),s[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?Qw(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,p=h.length;f<p;f++){let b=h[f],m=a[f],g,v=c[f];if(m.mode===Oi.TRIANGLES||m.mode===Oi.TRIANGLE_STRIP||m.mode===Oi.TRIANGLE_FAN||m.mode===void 0){let y=r.isSkinnedMesh===!0,_=b.hasAttribute("skinIndex")&&b.hasAttribute("skinWeight");y&&_===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=y&&_?new ml(b,v):new je(b,v),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===Oi.LINES)g=new xl(b,v);else if(m.mode===Oi.LINE_STRIP)g=new Xr(b,v);else if(m.mode===Oi.LINE_LOOP)g=new bl(b,v);else if(m.mode===Oi.POINTS)g=new jr(b,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&tT(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),_s(g,r),m.extensions&&ra(s,g,m),t.assignFinalMaterial(g),u.push(g)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&ra(s,u[0],r),u[0];let d=new St;r.extensions&&ra(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new pn(Jn.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Zi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),_s(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let d=new Ge;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new gl(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],p=s.samplers[f.sampler],b=f.target,m=b.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,v=s.parameters!==void 0?s.parameters[p.output]:p.output;b.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",v)),c.push(p),h.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],p=u[2],b=u[3],m=u[4],g=[];for(let y=0,_=d.length;y<_;y++){let w=d[y],S=f[y],x=p[y],M=b[y],C=m[y];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let E=n._createAnimationTracks(w,S,x,M,C);if(E)for(let P=0;P<E.length;P++)g.push(E[P])}let v=new ks(r,void 0,g);return _s(v,s),v})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,sT)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,p=u[0];h.pivot=new R().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new $a:c.length>1?h=new St:c.length===1?h=c[0]:h=new en,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),_s(h,r),r.extensions&&ra(n,h,r),r.matrix!==void 0){let u=new Ge;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new St;n.name&&(r.name=s.createUniqueName(n.name)),_s(r,n),n.extensions&&ra(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){let d=l[h];d.parent!==null?r.add(Hu(d)):r.add(d)}let c=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof di||d instanceof gn)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}dr[r.path]===dr.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(dr[r.path]){case dr.weights:h=Os;break;case dr.rotation:h=Ji;break;case dr.translation:case dr.scale:h=ps;break;default:switch(n.itemSize){case 1:h=Os;break;case 2:case 3:default:h=ps;break}break}let u=s.interpolation!==void 0?$w[s.interpolation]:Gr,d=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){let b=new h(l[f]+"."+dr[r.path],t.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),a.push(b)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=$p(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Ji?Jp:Xu;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function rT(i,e,t){let n=e.attributes,s=new Mn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new R(l[0],l[1],l[2]),new R(c[0],c[1],c[2])),o.normalized){let h=$p(xo[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new R,l=new R;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let b=$p(xo[d.componentType]);l.multiplyScalar(b)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Dn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Fx(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=Zp[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return ft.workingColorSpace!==ni&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ft.workingColorSpace}" not supported.`),_s(i,e),rT(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?eT(i,e.targets,t):i})}var Ox=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(g){r=g.instance,r.exports.__wasm_call_ctors()});function o(g){for(var v=new Uint8Array(g.length),y=0;y<g.length;++y){var _=g.charCodeAt(y);v[y]=_>96?_-97:_>64?_-39:_+4}for(var w=0,y=0;y<g.length;++y)v[w++]=v[y]<60?n[v[y]]:(v[y]-60)*64+v[++y];return v.buffer.slice(0,w)}function l(g,v,y,_,w,S,x){var M=g.exports.sbrk,C=_+3&-4,E=M(C*w),P=M(S.length),I=new Uint8Array(g.exports.memory.buffer);I.set(S,P);var D=v(E,_,w,P,S.length);if(D==0&&x&&x(E,C,w),y.set(I.subarray(E,E+_*w)),M(E-M(0)),D!=0)throw new Error("Malformed buffer data: "+D)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function f(g){var v={object:new Worker(g),pending:0,requests:{}};return v.object.onmessage=function(y){var _=y.data;v.pending-=_.count,v.requests[_.id][_.action](_.value),delete v.requests[_.id]},v}function p(g){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+l.toString()+m.toString(),y=new Blob([v],{type:"text/javascript"}),_=URL.createObjectURL(y),w=u.length;w<g;++w)u[w]=f(_);for(var w=g;w<u.length;++w)u[w].object.postMessage({});u.length=g,URL.revokeObjectURL(_)}function b(g,v,y,_,w){for(var S=u[0],x=1;x<u.length;++x)u[x].pending<S.pending&&(S=u[x]);return new Promise(function(M,C){var E=new Uint8Array(y),P=++d;S.pending+=g,S.requests[P]={resolve:M,reject:C},S.object.postMessage({id:P,count:g,size:v,source:E,mode:_,filter:w},[E.buffer])})}function m(g){var v=g.data;self.ready.then(function(y){if(!v.id)return self.close();try{var _=new Uint8Array(v.count*v.size);l(y,y.exports[v.mode],_,v.count,v.size,v.source,y.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:_},[_.buffer])}catch(w){self.postMessage({id:v.id,count:v.count,action:"reject",value:w})}})}return{ready:a,supported:!0,useWorkers:function(g){p(g)},decodeVertexBuffer:function(g,v,y,_,w){l(r,r.exports.meshopt_decodeVertexBuffer,g,v,y,_,r.exports[c[w]])},decodeIndexBuffer:function(g,v,y,_){l(r,r.exports.meshopt_decodeIndexBuffer,g,v,y,_)},decodeIndexSequence:function(g,v,y,_){l(r,r.exports.meshopt_decodeIndexSequence,g,v,y,_)},decodeGltfBuffer:function(g,v,y,_,w,S){l(r,r.exports[h[w]],g,v,y,_,r.exports[c[S]])},decodeGltfBufferAsync:function(g,v,y,_,w){return u.length>0?b(g,v,y,h[_],c[w]):a.then(function(){var S=new Uint8Array(g*v);return l(r,r.exports[h[_]],S,g,v,y,r.exports[c[w]]),S})}}})();var Bx=new Mn,ju=new R,bo=class extends Fi{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new Le(e,3)),this.setAttribute("uv",new Le(t,2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=this.attributes.instanceStart;if(n!==void 0&&n.count===t.length/6)n.data.array=t,n.data.needsUpdate=!0;else{let s=new lr(t,6,1);this.setAttribute("instanceStart",new ui(s,3,0)),this.setAttribute("instanceEnd",new ui(s,3,3))}return this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=this.attributes.instanceColorStart;if(n!==void 0&&n.count===t.length/6)n.data.array=t,n.data.needsUpdate=!0;else{let s=new lr(t,6,1);this.setAttribute("instanceColorStart",new ui(s,3,0)),this.setAttribute("instanceColorEnd",new ui(s,3,3))}return this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new Il(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mn);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Bx.setFromBufferAttribute(t),this.boundingBox.union(Bx))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dn),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)ju.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ju)),ju.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ju));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}};ye.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new se},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};ri.line={uniforms:bs.merge([ye.common,ye.fog,ye.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		float trimSegmentAlpha( const in vec4 start, const in vec4 end ) {

			// compute the interpolation factor needed to trim the segment so it terminates
			// between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column

			// we need different nearEstimate formula for reversed and default depth buffer
			// a is positive with a reversed depth buffer so it can be used for controlling the code flow
			float nearEstimate = ( a > 0.0 ) ? ( - b / ( a + 1.0 ) ) : ( - 0.5 * b / a );

			return ( nearEstimate - start.z ) / ( end.z - start.z );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef USE_DASH

				float lineDistanceStart = dashScale * instanceDistanceStart;
				float lineDistanceEnd = dashScale * instanceDistanceEnd;

			#endif

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( start, end );
					end.xyz = mix( start.xyz, end.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceEnd = mix( lineDistanceStart, lineDistanceEnd, alpha );

					#endif

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( end, start );
					start.xyz = mix( end.xyz, start.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceStart = mix( lineDistanceEnd, lineDistanceStart, alpha );

					#endif

				}

			}

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? lineDistanceStart : lineDistanceEnd;
				vUv = uv;

			#endif

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = perspective ? normalize( mix( start.xyz, end.xyz, 0.5 ) ) : vec3( 0.0, 0.0, - 1.0 );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;

				// only shift the depth of vertices in front of the camera (#35137)
				if ( clip.w > 0.0 ) clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				float len;

				if ( isOrthographic ) {

					// View rays are parallel to the z axis so the distance reduces to camera-space XY
					vec2 lineDir = worldEnd.xy - worldStart.xy;
					float t = clamp( dot( worldPos.xy - worldStart.xy, lineDir ) / dot( lineDir, lineDir ), 0.0, 1.0 );
					len = length( worldStart.xy + lineDir * t - worldPos.xy );

				} else {

					// Find the closest points on the view ray and the line segment
					vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
					vec3 lineDir = worldEnd - worldStart;
					vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

					vec3 p1 = worldStart + lineDir * params.x;
					vec3 p2 = rayEnd * params.y;
					vec3 delta = p1 - p2;
					len = length( delta );

				}

				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};var fr=class extends tn{constructor(e){super({type:"LineMaterial",uniforms:bs.clone(ri.line.uniforms),vertexShader:ri.line.vertexShader,fragmentShader:ri.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0!==this.worldUnits&&(this.needsUpdate=!0),e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var em=new lt,kx=new R,zx=new R,kn=new lt,zn=new lt,ys=new lt,tm=new R,nm=new Ge,Gn=new Bl,Gx=new R,Ku=new Mn,Yu=new Dn,Ss=new lt,Ms,aa;function Vx(i,e,t){return Ss.set(0,0,-e,1).applyMatrix4(i.projectionMatrix),Ss.multiplyScalar(1/Ss.w),Ss.x=aa/t.width,Ss.y=aa/t.height,Ss.applyMatrix4(i.projectionMatrixInverse),Ss.multiplyScalar(1/Ss.w),Math.abs(Math.max(Ss.x,Ss.y))}function aT(i,e){let t=i.matrixWorld,n=i.geometry,s=n.attributes.instanceStart,r=n.attributes.instanceEnd,a=Math.min(n.instanceCount,s.count);for(let o=0,l=a;o<l;o++){Gn.start.fromBufferAttribute(s,o),Gn.end.fromBufferAttribute(r,o),Gn.applyMatrix4(t);let c=new R,h=new R;Ms.distanceSqToSegment(Gn.start,Gn.end,h,c),h.distanceTo(c)<aa*.5&&e.push({point:h,pointOnLine:c,distance:Ms.origin.distanceTo(h),object:i,face:null,faceIndex:o,uv:null,uv1:null})}}function oT(i,e,t){let n=e.projectionMatrix,r=i.material.resolution,a=i.matrixWorld,o=i.geometry,l=o.attributes.instanceStart,c=o.attributes.instanceEnd,h=Math.min(o.instanceCount,l.count),u=-e.near;Ms.at(1,ys),ys.w=1,ys.applyMatrix4(e.matrixWorldInverse),ys.applyMatrix4(n),ys.multiplyScalar(1/ys.w),ys.x*=r.x/2,ys.y*=r.y/2,ys.z=0,tm.copy(ys),nm.multiplyMatrices(e.matrixWorldInverse,a);for(let d=0,f=h;d<f;d++){if(kn.fromBufferAttribute(l,d),zn.fromBufferAttribute(c,d),kn.w=1,zn.w=1,kn.applyMatrix4(nm),zn.applyMatrix4(nm),kn.z>u&&zn.z>u)continue;if(kn.z>u){let y=kn.z-zn.z,_=(kn.z-u)/y;kn.lerp(zn,_)}else if(zn.z>u){let y=zn.z-kn.z,_=(zn.z-u)/y;zn.lerp(kn,_)}kn.applyMatrix4(n),zn.applyMatrix4(n),kn.multiplyScalar(1/kn.w),zn.multiplyScalar(1/zn.w),kn.x*=r.x/2,kn.y*=r.y/2,zn.x*=r.x/2,zn.y*=r.y/2,Gn.start.copy(kn),Gn.start.z=0,Gn.end.copy(zn),Gn.end.z=0;let b=Gn.closestPointToPointParameter(tm,!0);Gn.at(b,Gx);let m=Jn.lerp(kn.z,zn.z,b),g=m>=-1&&m<=1,v=tm.distanceTo(Gx)<aa*.5;if(g&&v){Gn.start.fromBufferAttribute(l,d),Gn.end.fromBufferAttribute(c,d),Gn.start.applyMatrix4(a),Gn.end.applyMatrix4(a);let y=new R,_=new R;Ms.distanceSqToSegment(Gn.start,Gn.end,_,y),t.push({point:_,pointOnLine:y,distance:Ms.origin.distanceTo(_),object:i,face:null,faceIndex:d,uv:null,uv1:null})}}}var Ju=class extends je{constructor(e=new bo,t=new fr({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,s=new Float32Array(2*t.count);for(let a=0,o=0,l=t.count;a<l;a++,o+=2)kx.fromBufferAttribute(t,a),zx.fromBufferAttribute(n,a),s[o]=o===0?0:s[o-1],s[o+1]=s[o]+kx.distanceTo(zx);let r=e.attributes.instanceDistanceStart;if(r!==void 0&&r.count===t.count)r.data.array=s,r.data.needsUpdate=!0;else{let a=new lr(s,2,1);e.setAttribute("instanceDistanceStart",new ui(a,1,0)),e.setAttribute("instanceDistanceEnd",new ui(a,1,1))}return this}raycast(e,t){let n=this.material.worldUnits,s=e.camera;if(s===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),n===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let r=e.params.Line2!==void 0&&e.params.Line2.threshold||0;Ms=e.ray;let a=this.matrixWorld,o=this.geometry,l=this.material;aa=l.linewidth+r,o.boundingSphere===null&&o.computeBoundingSphere(),Yu.copy(o.boundingSphere).applyMatrix4(a);let c;if(n)c=aa*.5;else{let u=Math.max(s.near,Yu.distanceToPoint(Ms.origin));c=Vx(s,u,l.resolution)}if(Yu.radius+=c,Ms.intersectsSphere(Yu)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),Ku.copy(o.boundingBox).applyMatrix4(a);let h;if(n)h=aa*.5;else{let u=Math.max(s.near,Ku.distanceToPoint(Ms.origin));h=Vx(s,u,l.resolution)}Ku.expandByScalar(h),Ms.intersectsBox(Ku)!==!1&&(n?aT(this,t):oT(this,s,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(em),this.material.uniforms.resolution.value.set(em.z,em.w))}};var oa=class extends bo{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(e){let t=e.length-3,n=new Float32Array(2*t);for(let s=0;s<t;s+=3)n[2*s]=e[s],n[2*s+1]=e[s+1],n[2*s+2]=e[s+2],n[2*s+3]=e[s+3],n[2*s+4]=e[s+4],n[2*s+5]=e[s+5];return super.setPositions(n),this}setColors(e){let t=e.length-3,n=new Float32Array(2*t);for(let s=0;s<t;s+=3)n[2*s]=e[s],n[2*s+1]=e[s+1],n[2*s+2]=e[s+2],n[2*s+3]=e[s+3],n[2*s+4]=e[s+4],n[2*s+5]=e[s+5];return super.setColors(n),this}setFromPoints(e){let t=e.length-1,n=new Float32Array(6*t);for(let s=0;s<t;s++)n[6*s]=e[s].x,n[6*s+1]=e[s].y,n[6*s+2]=e[s].z||0,n[6*s+3]=e[s+1].x,n[6*s+4]=e[s+1].y,n[6*s+5]=e[s+1].z||0;return super.setPositions(n),this}fromLine(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}};var Zu=class extends Ju{constructor(e=new oa,t=new fr({color:Math.random()*16777215})){super(e,t),this.isLine2=!0,this.type="Line2"}};var Mi={x0:-130,z0:-230,w:1890,h:930,base:28,holes:[{n:1,par:5,hcp:18,len:[483,437,348],tees:[[806.9,45.8],[845.7,30.7],[941.4,24.1]],green:[1278,-56],line:[[806.9,45.8],[898.1,-2.9],[996.8,11.2],[1044.6,10.9],[1089.8,-1.5],[1135.9,-9.9],[1180.9,-23.2],[1229.5,-19.8],[1268.6,-60.9],[1278.3,-59.6]],ga:493,pins:[[1270.5,-58],[1290.5,-54],[1279.5,-51.5],[1280.5,-60.5]],r:12.5,alt:[32.9,31.5]},{n:2,par:3,hcp:10,len:[100,80,80],tees:[[1243.9,-140.4],[1226.5,-129.7],[1226.5,-129.7]],green:[1153,-97.5],line:[[1243.9,-140.4],[1152.6,-99.6]],ga:318,pins:[[1153,-96.5],[1144,-97],[1159.5,-100.5],[1148.5,-98.5]],r:10.1,alt:[31.8,30.5]},{n:3,par:4,hcp:4,len:[348,297,249],tees:[[1155.3,-57.4],[1106,-58.5],[1055.7,-68.8]],green:[814.1,-23.1],line:[[1155.3,-57.4],[1043.3,-60.4],[1015.1,-61.6],[986.6,-66.1],[959.1,-60.5],[932.5,-46.5],[905.2,-39.4],[876.4,-46.6],[850,-29.9],[823.2,-18.7],[816,-23.5]],ga:310,pins:[[823.5,-21],[808,-29.5],[816,-26.5],[807.5,-24.5]],r:9.9,alt:[30.9,31.5]},{n:4,par:3,hcp:12,len:[145,114,114],tees:[[747.4,-3],[723.3,-31],[723.3,-31]],green:[741.5,-140.5],line:[[747.4,-3],[744.6,-142.1]],ga:592,pins:[[747,-148.5],[730,-130.5],[734,-143.5],[743.5,-138]],r:13.7,alt:[32.1,30]},{n:5,par:4,hcp:8,len:[340,294,255],tees:[[792.5,-75.1],[833.2,-87.9],[872,-116.5]],green:[1121,-133.5],line:[[792.5,-75.1],[873.9,-92.7],[906.5,-87.4],[931.8,-124.9],[963.5,-125.5],[993.4,-135.6],[1027.9,-119.4],[1058.4,-127.1],[1088.1,-138.4],[1120.5,-134.7],[1127.3,-134]],ga:847,pins:[[1106,-137],[1135,-132.5],[1119.5,-128.5],[1128,-142.5]],r:16.4,alt:[31.1,30.9]},{n:6,par:4,hcp:2,len:[380,340,280],tees:[[1264.7,-121.8],[1299.4,-91.5],[1347.8,-62.2]],green:[1621.8,9.3],line:[[1264.7,-121.8],[1365.1,-61.5],[1394.7,-48.1],[1423.3,-32.1],[1453.6,-20.6],[1485.4,-13.2],[1515.5,-1.4],[1548.2,3.5],[1581.9,5.5],[1619.6,-3.4],[1623.3,8.3]],ga:476,pins:[[1615.5,10],[1633,4.5],[1626,12.5],[1623,3]],r:12.3,alt:[31.5,33.8]},{n:7,par:4,hcp:16,len:[329,291,235],tees:[[1564.3,34.7],[1525.6,25.2],[1468.7,30]],green:[1237.5,52],line:[[1564.3,34.7],[1433.3,19.1],[1409,16],[1385,17.2],[1360.6,11.2],[1336.5,12.1],[1312.7,18.5],[1289.2,28.9],[1265.2,31.4],[1241.8,44.3],[1236,55.1]],ga:348,pins:[[1243.5,47.5],[1228.5,56.5],[1238,55],[1238.5,49.5]],r:10.5,alt:[36.8,39.9]},{n:8,par:3,hcp:6,len:[137,101,70],tees:[[1234,91.5],[1202.4,116.3],[1173.6,132.2]],green:[1100,116],line:[[1234,91.5],[1099.4,116.8]],ga:608,pins:[[1096.5,119],[1110.5,118],[1101.5,107.5],[1103.5,127]],r:13.9,alt:[44.2,44.7]},{n:9,par:4,hcp:14,len:[306,260,211],tees:[[993.9,39],[956.2,51.3],[908.6,60.7]],green:[746,172.5],line:[[993.9,39],[905,74.6],[884.3,81.8],[861.9,85.6],[841.5,93.4],[820.4,99.8],[814.3,134.8],[794.3,143.4],[774,151.3],[755.3,162.2],[746,172.5]],ga:544,pins:[[740,173],[759.5,168.5],[751,176],[749,166.5]],r:13.2,alt:[33.9,43]},{n:10,par:5,hcp:13,len:[435,401,345],tees:[[722.5,128.4],[691.7,126.2],[639.9,169]],green:[304,251],line:[[722.5,128.4],[612.3,167.9],[575.7,180.9],[541.2,200.8],[505.2,215.8],[466.8,222.4],[427.3,225],[386.3,222.8],[351.6,242.1],[312.7,247.1],[305,250.5]],ga:394,pins:[[315,249],[293.5,253.5],[303.5,248],[308.5,253.5]],r:11.2,alt:[37.8,37.8]},{n:11,par:4,hcp:1,len:[339,272,200],tees:[[268,292.9],[225.9,346.1],[183.5,407.8]],green:[137.9,606],line:[[268,292.9],[227.4,376.3],[212.2,402.5],[191.3,426.1],[174.9,451.7],[164.2,479.7],[156,508.8],[153.7,540.4],[140.8,567.5],[130.9,595.8],[138,606]],ga:431,pins:[[134.5,604.5],[134,616],[143.5,597.5],[143,607]],r:11.7,alt:[41.2,65]},{n:12,par:5,hcp:15,len:[432,392,358],tees:[[66.9,623.5],[51.2,584.2],[45.9,552.7]],green:[-8,198],line:[[66.9,623.5],[30,490.5],[22.6,455.4],[12,420.9],[19.9,383.3],[2.7,349.9],[12.6,311.9],[24.6,273.5],[6.8,240.3],[-2.9,205.6],[-6.1,197.7]],ga:370,pins:[[-11.5,196.5],[1.5,207.5],[-15,187.5],[-5,202]],r:10.8,alt:[67.6,47.5]},{n:13,par:4,hcp:9,len:[272,255,206],tees:[[128.7,257.4],[126.6,273.3],[117.8,321]],green:[77.5,524.5],line:[[128.7,257.4],[109.4,363.2],[104.6,377.2],[102.8,391.7],[100.1,406.1],[98.8,420.7],[98.4,435.6],[99.3,450.7],[97.9,465.3],[97,480.1],[77.5,524.5]],ga:398,pins:[[74.5,528],[80,512.5],[81,521.5],[75,536.5]],r:11.3,alt:[43.8,60.5]},{n:14,par:3,hcp:17,len:[155,129,129],tees:[[142.2,548.8],[141.8,527.6],[141.8,527.6]],green:[136.5,411.5],line:[[142.2,548.8],[137.9,403.1]],ga:438,pins:[[139.5,412],[136,424],[133,402],[132.5,409.5]],r:11.8,alt:[62.3,53.3]},{n:15,par:4,hcp:3,len:[325,280,245],tees:[[195.7,351.4],[169.4,314.4],[151.1,287.7]],green:[-3.8,108.1],line:[[195.7,351.4],[141.3,273.6],[126.1,256.1],[113.8,236.4],[96.7,220.5],[89.2,197],[80.5,174.5],[60.3,160.9],[44.6,143.8],[24.6,130.1],[-1,105]],ga:283,pins:[[-1.5,111],[-7,103],[-9,110],[-1.5,105]],r:9.5,alt:[48,44.9]},{n:16,par:4,hcp:7,len:[329,280,231],tees:[[-22.8,67.8],[13.2,101.8],[44.2,147.7]],green:[259,237],line:[[-22.8,67.8],[-8.7,83.1],[16.6,114.5],[76.8,161.3],[108.6,181.7],[141.1,201.2],[173.2,221.1],[215.7,224],[252.2,236.6],[259.9,236.2]],ga:350,pins:[[261.5,240],[259,227.5],[255.5,234.5],[258.5,246]],r:10.5,alt:[44,37.6]},{n:17,par:3,hcp:11,len:[115,95,80],tees:[[222.3,145.8],[244.6,164.6],[253.4,165.6]],green:[333,180.2],line:[[222.3,145.8],[331.7,173]],ga:298,pins:[[332,181],[336,188],[329,176],[337.5,181.5]],r:9.7,alt:[37.1,35.3]},{n:18,par:4,hcp:5,len:[358,322,242],tees:[[291.2,123.9],[325.7,137],[405.7,157.6]],green:[635.1,87.5],line:[[291.2,123.9],[419.7,149.5],[446.3,150.2],[473.3,153.8],[500.2,157.1],[525.7,145.8],[550.5,127.7],[575.9,116.2],[601,101.6],[627.8,103.1],[632.8,86.5]],ga:670,pins:[[629,87],[647,84.5],[639,94.5],[637,78]],r:14.6,alt:[35.7,34]}],ponds:[{y:29.78,s:[[0,[1170,-129,1168.5,-132,1164.5,-133.5,1161,-131.5,1153,-131.5,1146,-129,1141,-125,1137,-120,1130.5,-116.5,1124,-116.5,1117.5,-120,1114.5,-123,1107.5,-126.5,1100,-126.5,1091,-121,1086.5,-112,1079.5,-106.5,1070,-106.5,1065,-102,1060.5,-99.5,1050,-99.5,1048.5,-98.5,1044,-98.5,1033.5,-101.5,1030,-101.5,1028.5,-100.5,1020,-100.5,1018.5,-101.5,1015,-101.5,1004.5,-105.5,997,-105.5,995.5,-106.5,994,-106.5,991,-104.5,981,-105.5,974.5,-103.5,967,-103,961.5,-103.5,960.5,-106,957,-106.5,955.5,-105.5,947,-104,946,-100.5,942,-101.5,936,-97.5,924,-97.5,923,-97,922,-94.5,918,-94,915.5,-91,910,-87.5,904,-87.5,898,-89.5,890.5,-93.5,884.5,-95.5,881,-95.5,879.5,-94.5,876,-94.5,871,-92,869.5,-88,866,-84.5,864,-84,863,-81,860,-79,859.5,-72.5,861,-69.5,866,-67,867.5,-67,870.5,-69,873.5,-69,876.5,-70.5,877.5,-72.5,887,-72.5,891,-70,894.5,-70,899,-68,902,-68,904,-65.5,905,-62.5,911,-56.5,914.5,-55,929.5,-68.5,932.5,-69.5,935.5,-77.5,943.5,-83.5,945.5,-86,949.5,-87.5,950.5,-90,953.5,-89,962.5,-93.5,971,-90,986.5,-90,988,-91,995.5,-91,1002.5,-89,1019,-82,1029.5,-82,1036,-85,1055.5,-85,1061,-82,1072,-70.5,1076,-68,1088.5,-68,1094,-71,1102.5,-71,1111,-68,1112,-66.5,1123,-61,1126.5,-61,1128,-60,1140.5,-60,1149,-65,1152,-64,1154,-65,1156.5,-65,1158,-64,1159.5,-64.5,1163,-67.5,1163,-72,1161,-75.5,1162,-81,1160.5,-83,1156.5,-84.5,1149,-84.5,1147.5,-83.5,1144.5,-83.5,1140.5,-87,1137,-93.5,1137,-101,1140,-104.5,1146,-108,1154.5,-108,1161.5,-111.5,1164.5,-114.5,1168,-121.5,1168,-125]]]},{y:30.33,s:[[0,[742,-114,739.5,-109,739.5,-101.5,740.5,-98.5,744,-93.5,755,-82,756.5,-78,756.5,-73.5,752,-67,744,-62,740,-58,737.5,-52,738,-43.5,743,-37.5,747,-35,749.5,-35,753,-33.5,757,-29.5,761,-23.5,762,-20.5,766,-16,772.5,-16,780.5,-20,783.5,-20,793.5,-23.5,801.5,-44.5,805.5,-48,808.5,-48,810,-49,812.5,-49,814,-48,819.5,-48.5,822,-53.5,821.5,-58,820,-59,819.5,-61,816.5,-62.5,813,-62.5,806.5,-60.5,802,-60.5,790.5,-55.5,786,-56.5,783.5,-58,779.5,-62,775,-69,775,-72,774,-73.5,774,-90,775,-93,773,-95,773,-105,771.5,-109,767.5,-113,757.5,-116.5,748,-116.5]],[1,[774.5,-42,776.5,-40.5,775,-36.5,774,-37]]]},{y:30.87,s:[[0,[1313.5,-100,1314,-96.5,1318,-91.5,1330,-85.5,1341,-76.5,1346,-75,1349,-73,1357.5,-73,1363.5,-77,1366,-78,1370.5,-78,1372,-79,1379.5,-78,1382,-81.5,1381.5,-87,1368.5,-96.5,1364,-96.5,1359.5,-98.5,1344.5,-98.5,1341.5,-100.5,1338,-101,1329.5,-106.5,1317,-103.5]]]},{y:31.5,s:[[0,[1410.5,-71,1411,-64.5,1414.5,-63.5,1420,-59.5,1427,-56,1429.5,-56,1433,-54,1436,-54,1437,-51.5,1439,-49.5,1442,-49,1446,-46,1453.5,-50.5,1457,-46.5,1463,-44,1465,-41.5,1470.5,-41,1476,-35.5,1479,-35,1481,-32.5,1486,-30,1491.5,-29,1496,-26,1500.5,-27,1504,-25,1507.5,-25,1513,-22,1518.5,-22,1520,-21,1529.5,-21,1535,-19,1537.5,-19,1539,-20,1545.5,-20,1547,-19,1556.5,-19.5,1559,-18,1561.5,-18,1565,-16.5,1568,-13.5,1579.5,-7.5,1587,-2.5,1600,3,1605.5,3,1610.5,-1.5,1613.5,-2,1618.5,-4.5,1622,-8,1637.5,-10,1640,-13.5,1640,-19,1641,-20.5,1640,-30,1636.5,-35,1632.5,-36.5,1628,-36.5,1622,-34.5,1606.5,-26.5,1604,-26.5,1602.5,-27.5,1598,-27.5,1593.5,-29.5,1589,-29.5,1567.5,-39.5,1556,-39.5,1554.5,-40.5,1550,-40.5,1546.5,-42.5,1543,-42.5,1541.5,-41.5,1525,-41.5,1523.5,-42.5,1519,-42.5,1517.5,-43.5,1515.5,-42.5,1511,-42.5,1507.5,-44.5,1504,-44.5,1490.5,-49.5,1486.5,-52.5,1483,-52.5,1471.5,-59.5,1469.5,-59.5,1464.5,-62.5,1456.5,-65.5,1450,-66.5,1446.5,-68.5,1441,-68.5,1439.5,-69.5,1436,-69.5,1431.5,-71.5,1427,-71.5,1425.5,-72.5,1421,-72.5,1419.5,-73.5,1412,-74]]]},{y:30.04,s:[[0,[1242.5,-62,1240.5,-63.5,1238,-63.5,1236.5,-64.5,1223,-62,1221.5,-57,1221.5,-53.5,1220.5,-52,1221,-46.5,1225,-44,1230.5,-44,1235.5,-45.5,1241.5,-50,1244.5,-50.5,1246,-56,1244,-58]]]},{y:29.98,s:[[0,[852,-57,850.5,-60,846,-61.5,841.5,-58.5,831.5,-55,829,-55,825,-56.5,821,-55,819.5,-52,819.5,-46.5,824,-42.5,826,-38.5,832,-35,835.5,-35,842.5,-39.5,844.5,-44.5,847.5,-46.5,848.5,-49.5,851.5,-52.5]]]},{y:32.02,s:[[0,[1333.5,-34,1329,-35.5,1324.5,-33.5,1320.5,-33.5,1318.5,-37,1315,-37.5,1312,-35.5,1305,-34.5,1301.5,-32.5,1298,-32.5,1296.5,-31.5,1292,-31.5,1287.5,-33.5,1282,-33,1278.5,-28,1279.5,-25,1279,-14,1262,1,1243,14,1242.5,19.5,1244,22.5,1248.5,23,1263,16,1267.5,15,1290,3,1293.5,2.5,1307.5,-9.5,1316.5,-12,1321.5,-14.5,1335.5,-27.5,1335.5,-30]]]},{y:32.18,s:[[0,[902,42,899.5,39,895,38.5,871.5,49.5,855,54.5,848.5,57.5,842.5,57.5,840.5,55.5,836,55.5,833,57.5,826,59.5,823,63.5,821,64,821.5,69.5,820.5,71,820.5,75.5,823,78,828.5,78,830,77,832.5,77,837.5,74,840.5,73.5,842.5,70.5,845.5,70,847.5,68,850.5,68,852,67,855,68,857,67,865.5,67,867,66,875.5,65,883.5,62,889.5,58.5,894.5,52.5,901.5,46.5]]]},{y:31.12,s:[[0,[615.5,47,609,46.5,604,49,598,55,596.5,58,592,62,587,64,581,70.5,579,71,572,77.5,570,78,569,81,565,84,563.5,87,559,91.5,557,92,557,99.5,561,102,563,101,579.5,102,589.5,97.5,593.5,94.5,597,89.5,600.5,86.5,601.5,83.5,610,69.5,616,51.5]]]},{y:31.92,s:[[0,[520.5,112,517.5,109,514.5,107.5,512.5,108.5,509.5,107.5,495,108.5,490,111.5,487,112,486.5,114,478,122,477.5,125.5,480.5,128.5,481,133.5,483,134.5,486,138.5,499.5,140,505,136,507.5,136,515.5,132.5,521.5,125.5,523,120]]]}],roads:[[[743.1,128.5],[639.2,163.1],[485.4,243.8],[362.3,272.3],[300.8,282.3],[239.2,272.3],[177.7,251.5],[131.5,209.2],[93.1,147.7],[54.6,86.2],[-22.3,59.2],[-60.8,47.7]],[[362.3,272.3],[285.4,393.8],[200.8,555.4],[170,655.4],[162.3,693.8]],[[1177.7,116.9],[760,236.2],[608.5,293.8],[439.2,363.1],[331.5,409.2],[270,455.4],[216.2,513.1],[181.5,593.8]],[[-130,-13.8],[-76.2,70.8],[-60.8,193.8],[-72.3,309.2],[-83.8,447.7],[-45.4,593.8],[46.9,686.2]],[[639.2,-213.8],[646.9,-60],[731.5,24.6],[743.1,128.5]]]};var Bi=Mi.holes,mt=Mi.w,Zt=Mi.h,Nn=Mi.x0,In=Mi.z0,Pn={h:null,c:null,trees:null,grid:null},Hx=["L\xE5ng","Mellan","Kort"],am={0:"Utanf\xF6r",1:"Ruff",2:"H\xF6gt gr\xE4s",3:"Fairway",4:"Green",5:"Bunker",6:"Vatten",7:"Grusv\xE4g",8:"Utslag",9:"Asfalt"},{min:cT,max:RE,floor:Hs,hypot:im}=Math,sm=(i,e,t)=>i<e?e:i>t?t:i;function Wx(i,e,t,n){let s=mt*Zt,r=new Float32Array(s);for(let l=0;l<s;l++)r[l]=Mi.base+(i[l]*256+e[l])/200;Pn.h=r,Pn.c=t;let a=new Map,o=[];for(let l=0;l<n.length;l+=4){let c={x:n[l],z:n[l+1],k:n[l+2],s:n[l+3],i:l/4};c.y=$e(c.x,c.z),o.push(c);let h=Hs(c.x/12)+","+Hs(c.z/12);(a.get(h)||a.set(h,[]).get(h)).push(c)}Pn.trees=o,Pn.grid=a}function $e(i,e){let t=Pn.h,n=sm(i-Nn-.5,0,mt-1.001),s=sm(e-In-.5,0,Zt-1.001),r=Hs(n),a=Hs(s),o=n-r,l=s-a,c=a*mt+r,h=t[c],u=t[c+1],d=t[c+mt],f=t[c+mt+1];return o+l<=1?h+(u-h)*o+(d-h)*l:f+(d-f)*(1-o)+(u-f)*(1-l)}function $u(i,e,t=.45){return[($e(i+t,e)-$e(i-t,e))/(2*t),($e(i,e+t)-$e(i,e-t))/(2*t)]}var rm=(i,e)=>{let t=Hs((i-Nn)*2),n=Hs((e-In)*2);return t<0||n<0||t>=mt*2||n>=Zt*2?10:Pn.c[n*mt*2+t]},nn=(i,e)=>Hs(rm(i,e)/20+.02),pr=(i,e)=>rm(i,e)%20>=5&&rm(i,e)%20<=15;function om(i,e){for(let t of Mi.ponds)for(let[n,s]of t.s)if(!n&&hT(s,i,e))return t;return null}function hT(i,e,t){let n=!1;for(let s=0,r=i.length-2;s<i.length;r=s,s+=2)i[s+1]>t!=i[r+1]>t&&e<(i[r]-i[s])*(t-i[s+1])/(i[r+1]-i[s+1])+i[s]&&(n=!n);return n}function qx(i,e,t){let n=Hs(i/12),s=Hs(e/12);for(let r=n-1;r<=n+1;r++)for(let a=s-1;a<=s+1;a++){let o=Pn.grid.get(r+","+a);if(o)for(let l of o)t(l)}}function vo(i,e){let t=Bi[i].line;for(let n=0;n<t.length-1;n++){let s=t[n],r=t[n+1],a=im(r[0]-s[0],r[1]-s[1]);if(e<=a||n===t.length-2){let o=cT(1,e/a);return[s[0]+(r[0]-s[0])*o,s[1]+(r[1]-s[1])*o]}e-=a}}function Qu(i,e,t){let n=Bi[i].line,s=1e9,r=0,a=0;for(let o=0;o<n.length-1;o++){let l=n[o],c=n[o+1],h=c[0]-l[0],u=c[1]-l[1],d=im(h,u),f=sm(((e-l[0])*h+(t-l[1])*u)/(d*d),0,1),p=im(l[0]+h*f-e,l[1]+u*f-t);p<s&&(s=p,r=a+d*f),a+=d}return[r,s,a]}var ed=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},uT=new Zi(-1,1,1,-1,0,1),lm=class extends bt{constructor(){super(),this.setAttribute("position",new Le([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Le([0,2,0,0,2,0],2))}},dT=new lm,td=class{constructor(e){this._mesh=new je(dT,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,uT)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var nd={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Xx={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new De(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var _o=class i extends ed{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new se(e.x,e.y):new se(256,256),this.clearColor=new De(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new qt(r,a,{type:En,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new qt(r,a,{type:En,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new qt(r,a,{type:En,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=Xx;this.highPassUniforms=bs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new tn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new se(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=bs.clone(nd.uniforms),this.blendMaterial=new tn({uniforms:this.copyUniforms,vertexShader:nd.vertexShader,fragmentShader:nd.fragmentShader,premultipliedAlpha:!0,blending:kl,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new De,this._oldClearAlpha=1,this._basic=new ii,this._fsQuad=new td(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new se(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new tn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new se(.5,.5)},direction:{value:new se(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new tn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};_o.BlurDirectionX=new se(1,0);_o.BlurDirectionY=new se(0,1);var fT="varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }",cm=new je(new bt().setAttribute("position",new Le([-1,-1,0,3,-1,0,-1,3,0],3)).setAttribute("uv",new Le([0,0,2,0,0,2],2))),jx=new ji,pT=new zs;cm.frustumCulled=!1;jx.add(cm);var id=(i,e)=>new tn({vertexShader:fT,fragmentShader:i,uniforms:e,depthTest:!1,depthWrite:!1,toneMapped:!1}),sd=class{constructor(e){this.rd=e;let t=n=>({value:n});this.rt=null,this.sz=new se,this.t=0,this.ao=id(`uniform sampler2D dT; uniform mat4 ip; uniform vec2 px; uniform float pr,fr; varying vec2 u;
      vec3 P(vec2 q){ float d=texture2D(dT,q).r; vec4 p=ip*vec4(vec3(q,d)*2.-1.,1.); return p.xyz/p.w; }
      void main(){ float d=texture2D(dT,u).r; if(d>=1.){ gl_FragColor=vec4(1.,1.,0.,1.); return; } vec3 p=P(u); float z=-p.z; vec3 l=p-P(u-vec2(px.x,0.)),r=P(u+vec2(px.x,0.))-p,b=p-P(u-vec2(0.,px.y)),t=P(u+vec2(0.,px.y))-p; vec3 dx=abs(l.z)<abs(r.z)?l:r,dy=abs(b.z)<abs(t.z)?b:t; vec3 n=normalize(cross(dx,dy)); float R=mix(.55,3.2,smoothstep(3.,60.,z)); float rad=min(R*pr/z,.16); float a=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832; float o=0.; float asp=px.y/px.x; for(int i=0;i<16;i++){ float f=(float(i)+.5)/16.; float an=a+float(i)*2.39996; vec2 q=u+vec2(cos(an)/asp,sin(an))*rad*sqrt(f); vec3 v=P(clamp(q,0.,1.))-p; float vv=dot(v,v),vn=dot(v,n)-.012-z*.0022; float w=max(0.,1.-vv/(R*R)); o+=w*w*max(0.,vn)/(sqrt(vv)*(.35*R+sqrt(vv))+.0004)*R; } o=1.-min(1.,o/16.*2.6); o=mix(o,1.,smoothstep(160.,420.,z)); gl_FragColor=vec4(o,z,0.,1.); }`,{dT:t(null),ip:t(new Ge),px:t(new se),pr:t(1),fr:t(0)}),this.bl=id("uniform sampler2D aT; uniform vec2 dir; varying vec2 u; void main(){ vec2 c=texture2D(aT,u).rg; float s=c.r,w=1.; for(int i=1;i<=3;i++) for(int k=0;k<2;k++){ vec2 q=texture2D(aT,u+dir*float(i)*(k==0?1.:-1.)*1.4).rg; float g=exp(-float(i*i)*.16)*max(0.,1.-abs(q.g-c.g)/(.05*c.g+.08)); s+=q.r*g; w+=g; } gl_FragColor=vec4(s/w,c.g,0.,1.); }",{aT:t(null),dir:t(new se)}),this.mix=id("uniform sampler2D cT,aT; uniform float k; varying vec2 u; void main(){ vec4 c=texture2D(cT,u); float a=texture2D(aT,u).r; float l=dot(c.rgb,vec3(.3,.6,.1)); a=mix(a,1.,smoothstep(.9,2.2,l)*.6); gl_FragColor=vec4(c.rgb*mix(vec3(1.),mix(vec3(a),vec3(a,sqrt(a),a),.12),k),1.); }",{cT:t(null),aT:t(null),k:t(.9)}),this.end=id(`uniform sampler2D cT; uniform vec2 px; uniform float ex,t; varying vec2 u;
      vec3 rrt(vec3 v){ vec3 a=v*(v+.0245786)-.000090537,b=v*(.983729*v+.4329510)+.238081; return a/b; }
      vec3 aces(vec3 c){ const mat3 A=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777),B=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602); return clamp(B*rrt(A*(c*ex/.6)),0.,1.); }
      void main(){ vec3 c=texture2D(cT,u).rgb; vec3 b=(texture2D(cT,u+vec2(px.x,0.)).rgb+texture2D(cT,u-vec2(px.x,0.)).rgb+texture2D(cT,u+vec2(0.,px.y)).rgb+texture2D(cT,u-vec2(0.,px.y)).rgb)*.25; c=max(vec3(0.),c+clamp(c-b,-.12,.12)*.32); c=aces(c); float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,.93); c=mix(c,c*c*(3.-2.*c),.12); c*=mix(vec3(.985,1.,1.02),vec3(1.025,1.,.965),smoothstep(.05,.7,l)); vec2 q=u-.5; c*=1.-dot(q,q)*.34; c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c)); c+=(fract(52.98*fract(dot(gl_FragCoord.xy+t,vec2(.0671,.00584))))-.5)/255.; gl_FragColor=vec4(c,1.); }`,{cT:t(null),px:t(new se),ex:t(.82),t:t(0)})}size(){this.rd.getDrawingBufferSize(this.sz);let{x:e,y:t}=this.sz;if(this.rt&&this.w===e&&this.h===t)return;this.w=e,this.h=t,this.rt?.dispose(),this.rt?.depthTexture?.dispose();for(let r of["a0","a1","r2"])this[r]?.dispose();let n=En;this.rt=new qt(e,t,{type:n,samples:e*t>35e5?2:4}),this.rt.depthTexture=new Yi(e,t,wn);let s=[Math.ceil(e/2),Math.ceil(t/2)];this.a0=new qt(...s,{type:n,depthBuffer:!1}),this.a1=this.a0.clone(),this.r2=new qt(e,t,{type:n,depthBuffer:!1}),this.bloom?.dispose(),this.bloom=new _o(new se(e>>1,t>>1),.16,.55,1.05)}q(e,t){cm.material=e,this.rd.setRenderTarget(t),this.rd.render(jx,pT)}render(e,t,n=!0,s=!0){this.size();let{rd:r,w:a,h:o}=this,l=r.shadowMap.autoUpdate;r.setRenderTarget(this.rt),r.clear(),r.render(e,t),this.info={calls:r.info.render.calls,tris:r.info.render.triangles},r.shadowMap.autoUpdate=!1;let c=this.rt;if(n){let u=this.ao.uniforms;u.dT.value=this.rt.depthTexture,u.ip.value.copy(t.projectionMatrixInverse),u.px.value.set(2/a,2/o),u.pr.value=.5/Math.tan(t.fov*Math.PI/360),this.q(this.ao,this.a0),this.bl.uniforms.aT.value=this.a0.texture,this.bl.uniforms.dir.value.set(2/a,0),this.q(this.bl,this.a1),this.bl.uniforms.aT.value=this.a1.texture,this.bl.uniforms.dir.value.set(0,2/o),this.q(this.bl,this.a0),this.mix.uniforms.aT.value=this.a0.texture,this.mix.uniforms.cT.value=this.rt.texture,this.q(this.mix,this.r2),c=this.r2}if(s){let u=r.autoClear;r.autoClear=!1,this.bloom.render(r,null,c,0,!1),r.autoClear=u}let h=this.end.uniforms;h.cT.value=c.texture,h.px.value.set(1/a,1/o),h.ex.value=r.toneMappingExposure,h.t.value=(this.t+=7)%97,this.q(this.end,null),r.shadowMap.autoUpdate=l}};function Kx(i){let e=(n,s)=>Math.round(n.getX(s)*8e3)+","+Math.round(n.getY(s)*8e3)+","+Math.round(n.getZ(s)*8e3),t=new Map;for(let n of i){let s=n.geometry,r=s.attributes.position,a=s.attributes.normal;for(let o=0;o<r.count;o++){let l=e(r,o),c=t.get(l)||t.set(l,[0,0,0]).get(l);c[0]+=a.getX(o),c[1]+=a.getY(o),c[2]+=a.getZ(o)}}for(let n of t.values()){let s=Math.hypot(...n)||1;n[0]/=s,n[1]/=s,n[2]/=s}for(let n of i){let s=n.geometry,r=s.attributes,a=s.index,o=r.position.count,l=[],c=[],h=[],u=[],d=[],f=[];for(let v=0;v<o;v++)l.push(r.position.getX(v),r.position.getY(v),r.position.getZ(v)),c.push(r.normal.getX(v),r.normal.getY(v),r.normal.getZ(v)),h.push(r.uv.getX(v),r.uv.getY(v)),u.push(r.skinIndex.getX(v),r.skinIndex.getY(v),r.skinIndex.getZ(v),r.skinIndex.getW(v)),d.push(r.skinWeight.getX(v),r.skinWeight.getY(v),r.skinWeight.getZ(v),r.skinWeight.getW(v)),f.push(t.get(e(r.position,v)));let p=new Map,b=(v,y)=>{let _=v<y?v*1e6+y:y*1e6+v;if(p.has(_))return p.get(_);let w=l.length/3,S=l.slice(v*3,v*3+3),x=l.slice(y*3,y*3+3),M=[0,1,2].map($=>(S[$]+x[$])/2),C=($,pe)=>{let q=(M[0]-$[0])*pe[0]+(M[1]-$[1])*pe[1]+(M[2]-$[2])*pe[2];return[M[0]-pe[0]*q,M[1]-pe[1]*q,M[2]-pe[2]*q]},E=C(S,f[v]),P=C(x,f[y]),I=f[v][0]*f[y][0]+f[v][1]*f[y][1]+f[v][2]*f[y][2]>.1?.72:0,D=Math.hypot(S[0]-x[0],S[1]-x[1],S[2]-x[2]),F=[0,1,2].map($=>((E[$]+P[$])/2-M[$])*I),O=Math.hypot(...F),V=O>D*.11?D*.11/O:1;for(let $=0;$<3;$++)l.push(M[$]+F[$]*V);let N=[0,1,2].map($=>c[v*3+$]+c[y*3+$]),H=Math.hypot(...N)||1;c.push(...N.map($=>$/H)),h.push((h[v*2]+h[y*2])/2,(h[v*2+1]+h[y*2+1])/2);let G=new Map;for(let $ of[v,y])for(let pe=0;pe<4;pe++)d[$*4+pe]>0&&G.set(u[$*4+pe],(G.get(u[$*4+pe])||0)+d[$*4+pe]);let K=[...G].sort(($,pe)=>pe[1]-$[1]).slice(0,4),oe=K.reduce(($,pe)=>$+pe[1],0)||1;for(;K.length<4;)K.push([0,0]);return u.push(...K.map($=>$[0])),d.push(...K.map($=>$[1]/oe)),f.push(f[v]),p.set(_,w),w},m=[];for(let v=0;v<a.count;v+=3){let y=a.getX(v),_=a.getX(v+1),w=a.getX(v+2),S=b(y,_),x=b(_,w),M=b(w,y);m.push(y,S,M,S,_,x,M,x,w,S,x,M)}let g=new bt;g.setAttribute("position",new Le(l,3)),g.setAttribute("normal",new Le(c,3)),g.setAttribute("uv",new Le(h,2)),g.setAttribute("skinIndex",new sr(u,4)),g.setAttribute("skinWeight",new Le(d,4)),g.setIndex(m),g.boundingSphere=s.boundingSphere,n.geometry=g,s.dispose()}}var la={value:0},Ct=matchMedia("(pointer:coarse)").matches,mT=new $r,hm={},ns=(i,e=!0,t=1)=>{let n=i+e+t;if(hm[n])return hm[n];let s=hm[n]=mT.load("assets/"+i+".webp");return s.wrapS=s.wrapT=Un,s.repeat.set(t,t),s.anisotropy=8,e&&(s.colorSpace=Ot),s},rd="float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);} float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);} float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*ns(p);p=p*2.03+vec2(17.,9.);a*=.5;}return s;}",sn={hT:{value:null},nT:{value:null},m1:{value:null},m2:{value:null},m3:{value:null},cup:{value:new R(0,0,0)},sdir:{value:new se(1,0)},grid:{value:0},uT:la,focus:{value:new R},tG:{value:null},tS:{value:null},tP:{value:null},tJ:{value:null},shT:{value:null},shF:{value:Ct?24:46}},ad=`uniform highp sampler2D hT; float hTex(ivec2 p){ return texelFetch(hT,clamp(p,ivec2(0),ivec2(${mt-1},${Zt-1})),0).r; }
float hAt(vec2 w){ vec2 u=clamp(w-vec2(${Nn+.5},${In+.5}),vec2(0.),vec2(${mt-1.01},${Zt-1.01})); ivec2 i=ivec2(floor(u)); vec2 f=fract(u); float p=hTex(i),q=hTex(i+ivec2(1,0)),r=hTex(i+ivec2(0,1)),s=hTex(i+ivec2(1,1)); return f.x+f.y<=1.?p+(q-p)*f.x+(r-p)*f.y:s+(r-s)*(1.-f.x)+(q-s)*(1.-f.y); }`,Yx=`vec2 muv(vec2 w){ return (w-vec2(${Nn}.,${In}.))/vec2(${mt}.,${Zt}.); } float inn(vec2 w){ vec2 u=muv(w); vec2 d=min(u,1.-u)*vec2(${mt}.,${Zt}.); return smoothstep(0.,12.,min(d.x,d.y)); }`;async function Jx(i){let e=async h=>{let u=await i("bana/"+h);return createImageBitmap(u,{colorSpaceConversion:"none",premultiplyAlpha:"none"})},t=h=>{let u=document.createElement("canvas");u.width=h.width,u.height=h.height;let d=u.getContext("2d",{willReadFrequently:!0});return d.drawImage(h,0,0),d.getImageData(0,0,h.width,h.height).data},[n,s,r,a,o,l]=await Promise.all([e("hojd.png"),e("klass.png"),e("m1.webp"),e("m2.webp"),e("m3.webp"),i("bana/trad.json").then(h=>h.text()).then(JSON.parse)]),c=h=>{let u=new gn(h);return u.flipY=!1,u.generateMipmaps=!0,u.minFilter=Yn,u.anisotropy=4,u.needsUpdate=!0,u};return sn.m1.value=c(r),sn.m2.value=c(a),sn.m3.value=c(o),{h:t(n),k:t(s),tr:l}}function Zx(){let i=new Ds(Pn.h,mt,Zt,uo,wn);i.needsUpdate=!0,sn.hT.value=i;let e=new Uint8Array(mt*Zt*4),t=Pn.h;for(let s=0;s<Zt;s++)for(let r=0;r<mt;r++){let a=s*mt+r,o=t[s*mt+Math.min(mt-1,r+1)]-t[s*mt+Math.max(0,r-1)],l=t[Math.min(Zt-1,s+1)*mt+r]-t[Math.max(0,s-1)*mt+r],c=1/Math.hypot(o/2,1,l/2);e[a*4]=127.5-o/2*c*127.5,e[a*4+1]=127.5-l/2*c*127.5,e[a*4+2]=0,e[a*4+3]=255}let n=new Ds(e,mt,Zt);n.minFilter=Yn,n.magFilter=mn,n.generateMipmaps=!0,n.anisotropy=4,n.needsUpdate=!0,sn.nT.value=n}var $x=`uniform sampler2D m1,m2,m3,nT; uniform vec2 sdir; ${rd} ${Yx}
vec3 grassCol(vec2 w,vec3 a,vec3 b,vec3 c,out float fair){ float big=fb(w*.021),mid=fb(w*.13+7.); vec3 rough=mix(vec3(.070,.104,.026),vec3(.130,.150,.050),mid*.75+big*.35); rough=mix(rough,vec3(.215,.190,.085),smoothstep(.48,.78,big)*.5); rough*=.86+.28*ns(w*1.7);
  float s1=sin(dot(w,sdir)*.449),s2=sin(dot(w,vec2(-sdir.y,sdir.x))*.449); float str=smoothstep(-.12,.12,s1)*.5+smoothstep(-.12,.12,s2)*.5; vec3 fw=mix(vec3(.118,.176,.036),vec3(.164,.226,.050),str)*(0.9+.22*mid); fw=mix(fw,vec3(.22,.24,.075),smoothstep(.6,.85,big)*.28);
  vec3 gr=mix(vec3(.150,.222,.050),vec3(.178,.252,.060),smoothstep(-.1,.1,sin(dot(w,sdir)*2.1)))*(.93+.14*mid); vec3 dry=mix(vec3(.25,.215,.085),vec3(.36,.30,.135),mid)*(.85+.3*big);
  float e=.10; fair=smoothstep(.5-e,.5+e,a.r); vec3 col=mix(rough,dry,smoothstep(.3,.7,c.b*0.+b.b)); col=mix(col,vec3(.055,.06,.022),smoothstep(.35,1.,c.b)*.45*(1.-fair)); col=mix(col,fw,fair); col=mix(col,gr,smoothstep(.5-e,.5+e,a.g)); col=mix(col,gr*1.04,smoothstep(.45,.55,c.r)); return col; }`;function Qx(i){let e=[[1,100],[2,230],[4,560],[8,1e9]],t=64,n=[],s=[],r=(()=>{let m=[],g=[],v=t+1,y=(S,x)=>x*v+S;for(let S=0;S<v;S++)for(let x=0;x<v;x++)m.push(x,0,S);for(let S=0;S<t;S++)for(let x=0;x<t;x++)g.push(y(x,S),y(x,S+1),y(x+1,S),y(x+1,S),y(x,S+1),y(x+1,S+1));let _=(S,x)=>{let M=m.length/3;for(let[C,E]of S)m.push(C,1,E);for(let C=0;C<t;C++){let E=y(...S[C]),P=y(...S[C+1]),I=M+C,D=I+1;x?g.push(E,P,I,P,D,I):g.push(E,I,P,P,I,D)}},w=[...Array(v).keys()];return _(w.map(S=>[S,0]),1),_(w.map(S=>[S,t]),0),_(w.map(S=>[0,S]),0),_(w.map(S=>[t,S]),1),[new Le(m,3),g]})();sn.tG.value=ns("gras"),sn.tS.value=ns("sand"),sn.tP.value=ns("grus"),sn.tJ.value=ns("jord");let a=new Jt({color:16777215,roughness:1,metalness:0,envMapIntensity:.55,side:Tt});a.onBeforeCompile=m=>{Object.assign(m.uniforms,sn),m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 off; varying vec3 wP; ${ad}`).replace("#include <beginnormal_vertex>","vec3 objectNormal=vec3(0.,1.,0.);").replace("#include <begin_vertex>",`vec2 gw=off.xy+position.xz*off.z; float gh=hTex(ivec2(floor(gw-vec2(${Nn},${In})))); vec3 transformed=vec3(gw.x,gh-position.y*off.z*1.2,gw.y); wP=transformed;`),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP; uniform vec3 cup; uniform float grid,uT; uniform sampler2D tG,tS,tP,tJ; ${$x}
uniform sampler2D shT; uniform float shF; float gBk=1.; vec3 gN; float gSand,gWet; vec2 gSl;`).replace("#include <color_fragment>",`vec2 w=wP.xz; if(distance(w,cup.xy)<.054) discard; vec2 mu=muv(w); float I=inn(w); vec3 a=texture2D(m1,mu).rgb*I,b=texture2D(m2,mu).rgb*vec3(I,I,1.),c=texture2D(m3,mu).rgb*vec3(I,I,1.); float dst=length(vViewPosition); float jag=(ns(w*7.)-.5)*.16+(ns(w*23.)-.5)*.12; jag*=smoothstep(60.,8.,dst); a.rb+=jag; float fair; vec3 col=grassCol(w,a,b,c,fair); float gE=smoothstep(.4,.6,a.g);
      vec3 d1=texture2D(tG,w*mix(.42,1.15,fair)).rgb,d2=texture2D(tG,w.yx*.083+.3).rgb; float det=dot(d1,vec3(.333))/.056*.62+dot(d2,vec3(.333))/.056*.38; det=min(det,2.4); float fine=mix(1.,.40,fair); fine=mix(fine,.24,gE); col*=mix(1.,det,clamp(fine,0.,1.)*mix(1.,.55,smoothstep(20.,160.,dst))); 
      gSand=smoothstep(.42,.58,a.b); vec3 sd=texture2D(tS,w*.5).rgb; sd=vec3(.80,.66,.45)*(.55+.62*dot(sd,vec3(.333))/.36); float lip=smoothstep(.12,.44,a.b)*(1.-gSand); col*=1.-lip*.45; col=mix(col,sd,gSand);
      float pa=smoothstep(.42,.6,b.g+jag*1.3); col=mix(col,texture2D(tP,w*.35).rgb/.078*vec3(.27,.225,.165),pa); float asf=smoothstep(.45,.55,c.g); vec3 as=vec3(.075,.077,.082)*(.8+.4*ns(w*40.)); col=mix(col,as,asf); 
      gWet=smoothstep(.35,.6,b.r+jag*.6)*(1.-gSand); float bank=smoothstep(.05,.4,b.r)*(1.-gWet); col=mix(col,vec3(.055,.065,.02),bank*.6); col=mix(col,vec3(.018,.026,.022),gWet); float shd=smoothstep(.25,.95,c.b); col*=1.-.20*shd*(1.-gSand*.5); gBk=mix(1.,texture2D(shT,vec2(mu.x,mu.y)).r,I*smoothstep(shF-8.,shF,distance(w,focusP.xz)));
      vec2 nn=texture2D(nT,mu).rg*2.-1.; nn=mix(vec2(0.),nn,I); gSl=nn; if(grid>.01&&gE>.5){ vec2 q=abs(fract(w-.5)-.5),fw2=fwidth(w); float lx=1.-smoothstep(.008,.008+fw2.y*1.3,q.y),lz=1.-smoothstep(.008,.008+fw2.x*1.3,q.x); vec2 sl=nn; float st=length(sl); vec3 gc=mix(vec3(.35,.75,1.),vec3(1.,.95,.35),smoothstep(.008,.024,st)); gc=mix(gc,vec3(1.,.25,.12),smoothstep(.028,.05,st)); vec2 ph=fract(w-uT*sl*28.); float dx=smoothstep(.055,.0,abs(ph.x-.5))*(1.-smoothstep(.014,.022+fw2.y,q.y)),dz=smoothstep(.055,.0,abs(ph.y-.5))*(1.-smoothstep(.014,.022+fw2.x,q.x)); float fa=grid*smoothstep(26.,12.,distance(w,focusP.xz)); col=mix(col,gc*.8,max(lx,lz)*.20*fa); col=mix(col,vec3(1.1),.8*max(dx*step(.004,abs(sl.x)),dz*step(.004,abs(sl.y)))*fa); }
      diffuseColor.rgb=col;`).replace("varying vec3 wP;",`varying vec3 wP; uniform vec3 focus;
#define focusP focus
`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(mix(.93,.78,gE),.12,gWet); ").replace("#include <normal_fragment_begin>","vec3 nw=normalize(vec3(gSl.x,sqrt(max(.05,1.-dot(gSl,gSl))),gSl.y)); float amp=mix(mix(.34,.10,fair),.05,gE)*smoothstep(70.,6.,dst); vec2 e2=vec2(.03,0.); float n0=ns(wP.xz*9.); amp=mix(amp,.0,gSand); nw.xz+=vec2(ns((wP.xz+e2)*21.)-ns(wP.xz*21.),ns((wP.xz+e2.yx)*21.)-ns(wP.xz*21.))*amp*2.; if(gSand>.4) nw.x+=cos(wP.x*38.+sin(wP.z*3.)*2.)*.14*smoothstep(28.,4.,dst); if(gWet>.4) nw=normalize(vec3((ns(wP.xz*3.+uT*.5)-.5)*.12,1.,(ns(wP.xz*3.4-uT*.4)-.5)*.12)); vec3 normal=normalize((viewMatrix*vec4(normalize(nw),0.)).xyz); vec3 nonPerturbedNormal=normal;").replace("#include <normal_fragment_maps>","").replace("#include <lights_fragment_begin>",tt.lights_fragment_begin.replace("vDirectionalShadowCoord[ i ] ) : 1.0;",`vDirectionalShadowCoord[ i ] ) : 1.0;
		directLight.color*=gBk;`)).replace("vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;","vec3 totalSpecular = (reflectedLight.directSpecular + reflectedLight.indirectSpecular)*mix(.22,1.,gWet);")},e.forEach(([m],g)=>{let v=new Fi;v.setAttribute("position",r[0]),v.setAttribute("normal",new Le(new Float32Array(r[0].count*3).fill(1),3)),v.setIndex(r[1]);let y=new On(new Float32Array(3*420),3);y.setUsage(ip),v.setAttribute("off",y),v.instanceCount=0;let _=new je(v,a);_.frustumCulled=!1,_.receiveShadow=!0,i.add(_),n.push(v),s.push(_)});let o=new Ki,l=new Ge,c=new Mn,h=[Nn+.5-768,In+.5-1280],u=Math.ceil((mt+1728)/512),d=Math.ceil((Zt+2176)/512),f=Pn.h,p=1;return{update:(m,g)=>{l.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse),o.setFromProjectionMatrix(l);let v=[0,0,0,0],y=(_,w,S)=>{let x=e[S][0],M=64*x;if(c.min.set(_,20,w),c.max.set(_+M,84,w+M),!(!g&&!o.intersectsBox(c))){if(S>0){let C=Math.max(_-m.position.x,0,m.position.x-_-M),E=Math.max(w-m.position.z,0,m.position.z-w-M);if(Math.hypot(C,E,Math.max(0,m.position.y-60)*.5)<e[S-1][1]*p&&_+M>Nn&&_<Nn+mt&&w+M>In&&w<In+Zt){let I=M/2;for(let D=0;D<2;D++)for(let F=0;F<2;F++)y(_+D*I,w+F*I,S-1);return}}v[S]<420&&n[S].attributes.off.setXYZ(v[S]++,_,w,x)}};for(let _=0;_<d;_++)for(let w=0;w<u;w++)y(h[0]+w*512,h[1]+_*512,3);n.forEach((_,w)=>{_.instanceCount=v[w],s[w].visible=v[w]>0,_.attributes.off.needsUpdate=!0})},set q(m){p=m}}}function um(i,e,t=36,n=0){let s=new Fi,r=[],a=[],o=[],l=5;for(let f=0;f<l;f++){let p=f/l*6.28+f*1.7,b=.02+.035*(f%3)/2,m=Math.cos(p)*b,g=Math.sin(p)*b,v=Math.cos(p*2.3)*.0055,y=Math.sin(p*2.3)*.0055,_=Math.cos(p)*.35,w=Math.sin(p)*.35,S=.72+.28*(f*7%5)/4,x=r.length/3;for(let[M,C]of[[0,1],[.45,.85],[.8,.5]])r.push(m-v*C+_*M*M*S,M*S,g-y*C+w*M*M*S,m+v*C+_*M*M*S,M*S,g+y*C+w*M*M*S),a.push(M,M);r.push(m+_*S,S,g+w*S),a.push(1),o.push(x,x+1,x+2,x+1,x+3,x+2,x+2,x+3,x+4,x+3,x+5,x+4,x+4,x+5,x+6)}s.setAttribute("position",new Le(r,3)),s.setAttribute("tt",new Le(a,1)),s.setAttribute("normal",new Le(r.map((f,p)=>p%3===1?1:0),3)),s.setIndex(o);let c=new Float32Array(e*4);for(let f=0;f<e;f++)c[f*4]=Math.random(),c[f*4+1]=Math.random(),c[f*4+2]=Math.random(),c[f*4+3]=Math.random();s.setAttribute("sd",new On(c,4)),s.instanceCount=e;let h=new Jt({roughness:.8,side:Tt,envMapIntensity:.5}),u={value:new R};h.onBeforeCompile=f=>{Object.assign(f.uniforms,sn,{cP:u}),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 sd; attribute float tt; uniform vec3 cP; uniform float uT; varying vec3 vC; varying float vF; ${ad} ${$x}`).replace("#include <beginnormal_vertex>","vec3 objectNormal=vec3(0.,1.,0.);").replace("#include <begin_vertex>",`vec2 R2=vec2(${t}.); vec2 w=mod(sd.xy*R2*2.-cP.xz+R2,R2*2.)-R2+cP.xz; vec2 mu=muv(w); vec3 a=textureLod(m1,mu,0.).rgb,b=textureLod(m2,mu,0.).rgb,c=textureLod(m3,mu,0.).rgb; float dc=distance(w,cP.xz); ${n?"float ok=smoothstep(.5,.62,max(a.r,c.r))*(1.-smoothstep(.3,.5,a.g))":"float ok=(1.-smoothstep(.36,.5,a.r))"}*(1.-smoothstep(.2,.45,a.b))*(1.-smoothstep(.12,.4,b.r))*(1.-smoothstep(.3,.5,b.g))${n?"":"*(1.-smoothstep(.3,.5,c.r))"}*(1.-smoothstep(.3,.5,c.g))*inn(w); float dry=smoothstep(.35,.7,b.b); float hh=${n?"(.013+.012*sd.z)":"mix(.065+.065*sd.z*sd.z,.20+.26*sd.z,dry)*(.7+.6*ns(w*.9))"}*(1.-.35*smoothstep(.6,1.,c.b))*ok*smoothstep(${t}.,${t*.55},dc); float ca=cos(sd.w*6.28),sa=sin(sd.w*6.28); vec3 p=position; p.xz=mat2(ca,-sa,sa,ca)*p.xz*(1.+dry)*${n?".55":"1."}; float wd=sin(uT*1.9+w.x*.5+w.y*.35)+.5*sin(uT*4.3+w.y*1.7+sd.z*6.); float th=${n?".62+dc*.10":"1.+dc*.075"}; vec3 transformed=vec3(w.x+p.x*th*step(.01,ok)+wd*tt*tt*hh*.16,hAt(w)-.008+p.y*hh,w.y+p.z*th*step(.01,ok)); float fr; vec3 gc=grassCol(w,a,b,c,fr); vC=gc*mix(${n?".74,1.22+.2*sd.z":".50,1.42+.35*sd.z"},tt); vC=mix(vC,vC*vec3(1.35,1.12,.62),step(.86,sd.w)*tt); vC=mix(vC,gc*1.05,smoothstep(${t*.35},${t*.9},dc));`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vC;`).replace("#include <color_fragment>","diffuseColor.rgb=vC;").replace("#include <normal_fragment_begin>","vec3 normal=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz); vec3 nonPerturbedNormal=normal;").replace("vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;","vec3 totalSpecular = (reflectedLight.directSpecular + reflectedLight.indirectSpecular)*.2;")};let d=new je(s,h);return d.frustumCulled=!1,d.receiveShadow=!0,i.add(d),{set n(f){s.instanceCount=Math.min(e,f|0)},mesh:d,update:f=>u.value.copy(f)}}var ic={rT:{value:null},rM:{value:new Ge},rU:{value:0}};function eb(i){let e=new qt(1024,576,{type:En,samples:2}),t=new pn,n=new yi,s=new lt,r=new lt,a=new Ki,o=new Ge;return ic.rT.value=e.texture,{rt:e,get on(){return ic.rU.value},render(l,c,h,u,d){let f=null,p=420;if(d){o.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),a.setFromProjectionMatrix(o);for(let y of h.group.children){let _=y.geometry;_.boundingSphere||_.computeBoundingSphere();let w=_.boundingSphere,S=Math.max(0,w.center.distanceTo(c.position)-w.radius);S<p&&a.intersectsSphere(w)&&(p=S,f=w.center.y)}}if(ic.rU.value=f===null?0:1,f===null)return!1;t.matrixAutoUpdate=!1;let b=new Ge().set(1,0,0,0,0,-1,0,2*f,0,0,1,0,0,0,0,1);t.matrixWorld.copy(b).multiply(c.matrixWorld).multiply(new Ge().makeScale(1,-1,1)),t.matrixWorldInverse.copy(t.matrixWorld).invert(),t.matrixWorldAutoUpdate=!1,t.projectionMatrix.copy(c.projectionMatrix),t.position.setFromMatrixPosition(t.matrixWorld),ic.rM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(t.projectionMatrix).multiply(t.matrixWorldInverse),n.set(new R(0,1,0),-f-.02).applyMatrix4(t.matrixWorldInverse),r.set(n.normal.x,n.normal.y,n.normal.z,n.constant);let m=t.projectionMatrix.elements;s.set((Math.sign(r.x)+m[8])/m[0],(Math.sign(r.y)+m[9])/m[5],-1,(1+m[10])/m[14]),r.multiplyScalar(2/r.dot(s)),m[2]=r.x,m[6]=r.y,m[10]=r.z+1,m[14]=r.w,t.projectionMatrixInverse.copy(t.projectionMatrix).invert();let g=u.map(y=>y.visible);for(let y of u)y.visible=!1;let v=i.shadowMap.autoUpdate;return i.setRenderTarget(e),i.clear(),i.render(l,t),i.setRenderTarget(null),i.shadowMap.autoUpdate=v,u.forEach((y,_)=>y.visible=g[_]),!0}}}function tb(i){let e=ns("vatten",!1),t=new Jt({color:728094,roughness:.06,metalness:0,envMapIntensity:1.25,transparent:!0});t.onBeforeCompile=s=>{s.uniforms.uT=la,s.uniforms.wn={value:e},Object.assign(s.uniforms,ic),Object.assign(s.uniforms,{hT:sn.hT}),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=(modelMatrix*vec4(position,1.)).xyz;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP; uniform float uT,rU; uniform sampler2D wn,rT; uniform mat4 rM; vec2 gK; ${ad}`).replace("#include <color_fragment>","float dep=max(0.,wP.y-hAt(wP.xz)); diffuseColor.rgb=mix(vec3(.085,.085,.04),vec3(.010,.028,.030),smoothstep(.05,1.1,dep)); diffuseColor.a=mix(.35,.96,smoothstep(0.,.5,dep));").replace("#include <normal_fragment_maps>","vec2 q=wP.xz; vec3 n1=texture2D(wn,q*.11+vec2(uT*.012,uT*.008)).xyz*2.-1.,n2=texture2D(wn,q*.27-vec2(uT*.02,-uT*.013)).xyz*2.-1.; float fa=smoothstep(220.,12.,length(vViewPosition)); vec2 k=(n1.xy*.6+n2.xy*.5)*mix(.05,.17,fa); gK=k; normal=normalize((viewMatrix*vec4(normalize(vec3(k.x,1.,k.y)),0.)).xyz);").replace("#include <opaque_fragment>",`if(rU>.5){ vec4 q4=rM*vec4(wP,1.); vec2 ru=q4.xy/q4.w+gK*vec2(.16,.30)*(.25+.75*smoothstep(0.,25.,length(vViewPosition))); vec3 rf=texture2D(rT,clamp(ru,.002,.998)).rgb; float cosv=max(0.,dot(normalize(vViewPosition),normal)); float F=.025+.975*pow(1.-cosv,4.2); vec3 body=reflectedLight.directDiffuse+reflectedLight.indirectDiffuse; outgoingLight=mix(body,rf*.94,clamp(F,0.,.96))+reflectedLight.directSpecular*.5; diffuseColor.a=max(diffuseColor.a,clamp(F*1.4,0.,1.)); }
#include <opaque_fragment>`)};let n=new St;for(let s of Mi.ponds){let r=s.s.filter(l=>!l[0]),a=s.s.filter(l=>l[0]),o=l=>{let c=[];for(let h=0;h<l.length;h+=2)c.push(new se(l[h],l[h+1]));return c};for(let l of r){let c=new si(o(l[1]));if(r.length===1)for(let f of a)c.holes.push(new Yr(o(f[1])));let h=new or(c),u=h.attributes.position;for(let f=0;f<u.count;f++)u.setXYZ(f,u.getX(f),s.y,u.getY(f));let d=h.attributes.normal;for(let f=0;f<d.count;f++)d.setXYZ(f,0,1,0);t.side=Tt,n.add(new je(h,t))}}return n.traverse(s=>{s.receiveShadow=!0}),i.add(n),{group:n,mat:t}}function nb(i,e){let t=new Fi,n=[],s=[],r=[];for(let u=0;u<9;u++){let d=u/9*6.283,f=d+.42,p=n.length/3;n.push(Math.cos(d)*.0035,.001,Math.sin(d)*.0035,Math.cos(d)*.0125,.003,Math.sin(d)*.0125,Math.cos(f)*.0125,.003,Math.sin(f)*.0125,Math.cos(f)*.0035,.001,Math.sin(f)*.0035);for(let b=0;b<4;b++)s.push(0);r.push(p,p+2,p+1,p,p+3,p+2)}let a=n.length/3;n.push(0,.006,0),s.push(1);for(let u=0;u<8;u++)n.push(Math.cos(u*.785)*.0045,.003,Math.sin(u*.785)*.0045),s.push(1),r.push(a,a+1+(u+1)%8,a+1+u);t.setAttribute("position",new Le(n,3)),t.setAttribute("normal",new Le(n.map((u,d)=>d%3===1?1:0),3)),t.setAttribute("kk",new Le(s,1)),t.setIndex(r);let o=new Float32Array(e*4).map(()=>Math.random());t.setAttribute("sd",new On(o,4)),t.instanceCount=e;let l={value:new R},c=new Jt({roughness:.7,side:Tt});c.onBeforeCompile=u=>{Object.assign(u.uniforms,sn,{cP:l}),u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 sd; attribute float kk; uniform vec3 cP; varying vec3 vC; uniform sampler2D m1,m2,m3; ${rd} ${Yx} ${ad}`).replace("#include <begin_vertex>","vec2 R2=vec2(30.); vec2 w=mod(sd.xy*R2*2.-cP.xz+R2,R2*2.)-R2+cP.xz; vec2 mu=muv(w); vec3 a=textureLod(m1,mu,0.).rgb,b=textureLod(m2,mu,0.).rgb,c=textureLod(m3,mu,0.).rgb; float cl=smoothstep(.52,.68,ns(w*.23+3.)); float ok=step(a.r,.3)*step(a.b,.15)*step(b.r,.1)*step(b.g,.2)*step(c.r,.2)*step(c.g,.2)*inn(w)*step(sd.z,cl)*smoothstep(30.,18.,distance(w,cP.xz)); vec3 transformed=vec3(w.x,hAt(w)+(.05+.06*sd.w)*ok-.03*(1.-ok),w.y)+position*ok*(1.1+.5*sd.w); vC=mix(sd.w<.68?vec3(.85,.86,.82):vec3(.88,.66,.05),vec3(.85,.55,.03),kk);"),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vC;`).replace("#include <color_fragment>","diffuseColor.rgb=vC;")};let h=new je(t,c);return h.frustumCulled=!1,h.receiveShadow=!0,i.add(h),{mesh:h,update:u=>l.value.copy(u)}}var sc=class{m_w=123456789;m_z=987654321;mask=4294967295;constructor(e){this.m_w=123456789+e&this.mask,this.m_z=987654321-e&this.mask}random(e=1,t=0){this.m_z=36969*(this.m_z&65535)+(this.m_z>>16)&this.mask,this.m_w=18e3*(this.m_w&65535)+(this.m_w>>16)&this.mask;let n=(this.m_z<<16)+(this.m_w&65535)>>>0;return n/=4294967296,(e-t)*n+t}};var yo=class{constructor(e=new R,t=new Sn,n=0,s=0,r=0,a=0,o=0){this.origin=e.clone(),this.orientation=t.clone(),this.length=n,this.radius=s,this.level=r,this.sectionCount=a,this.segmentCount=o}};var rc={Single:"single",Double:"double"},So={Deciduous:"deciduous",Evergreen:"evergreen"};var ca=class{constructor(){this.seed=0,this.type=So.Deciduous,this.bark={type:"Bark001",maps:{color:null,ao:null,normal:null,roughness:null},tint:16777215,flatShading:!1,textured:!0,textureScale:{x:1,y:1}},this.branch={levels:3,angle:{1:70,2:60,3:60},children:{0:7,1:7,2:5},force:{direction:{x:0,y:1,z:0},strength:.01},gnarliness:{0:.15,1:.2,2:.3,3:.02},length:{0:20,1:20,2:10,3:1},radius:{0:1.5,1:.7,2:.7,3:.7},sections:{0:12,1:10,2:8,3:6},segments:{0:8,1:6,2:4,3:3},start:{1:.4,2:.3,3:.3},taper:{0:.7,1:.7,2:.7,3:.7},twist:{0:0,1:0,2:0,3:0}},this.leaves={type:"oak",map:null,billboard:rc.Double,angle:10,count:1,start:0,size:2.5,sizeVariance:.7,tint:16777215,alphaTest:.5,roundedNormals:!0},this.trellis={enabled:!1,position:{x:0,y:0,z:-2},width:10,height:20,spacing:2,force:{strength:.02,maxDistance:3,falloff:1},cylinderRadius:.05,visible:!0,color:9127187}}copy(e,t=this){for(let n in e)if(e.hasOwnProperty(n)&&t.hasOwnProperty(n)){let s=e[n];s!==null&&typeof s=="object"&&s.constructor===Object?this.copy(s,t[n]):t[n]=s}}};var ib={seed:26867,type:"deciduous",bark:{type:"Bark001",tint:13552830,flatShading:!1,textured:!0,textureScale:{x:.5,y:5}},branch:{levels:2,angle:{"1":48,"2":75,"3":60},children:{"0":10,"1":3,"2":3},force:{direction:{x:0,y:1,z:0},strength:.01},gnarliness:{"0":.11,"1":.09,"2":.05,"3":.09},length:{"0":23.87,"1":18,"2":5.59,"3":4.6},radius:{"0":.81,"1":.56,"2":.76,"3":.7},sections:{"0":12,"1":10,"2":10,"3":10},segments:{"0":8,"1":6,"2":4,"3":3},start:{"1":.53,"2":.33,"3":0},taper:{"0":.7,"1":.7,"2":.7,"3":.7},twist:{"0":.3,"1":-.07,"2":0,"3":0}},leaves:{type:"ash",billboard:"double",angle:55,count:30,start:0,size:2.05,sizeVariance:.717,tint:16777215,alphaTest:.5},trellis:{enabled:!1}};var sb={seed:36330,type:"deciduous",bark:{type:"Bark001",tint:13552830,flatShading:!1,textured:!0,textureScale:{x:.5,y:5}},branch:{levels:3,angle:{"1":48,"2":75,"3":60},children:{"0":7,"1":4,"2":3},force:{direction:{x:0,y:1,z:0},strength:.01},gnarliness:{"0":.03,"1":.25,"2":.2,"3":.09},length:{"0":43.47,"1":27.14,"2":9.51,"3":4.6},radius:{"0":2,"1":.63,"2":.76,"3":.7},sections:{"0":12,"1":8,"2":6,"3":4},segments:{"0":12,"1":6,"2":4,"3":3},start:{"1":.23,"2":.33,"3":0},taper:{"0":.7,"1":.7,"2":.7,"3":.7},twist:{"0":.09,"1":-.07,"2":0,"3":0}},leaves:{type:"ash",billboard:"double",angle:55,count:16,start:0,size:2.67,sizeVariance:.72,tint:16777215,alphaTest:.5},trellis:{enabled:!1}};var rb={seed:29919,type:"deciduous",bark:{type:"Bark001",tint:13552830,flatShading:!1,textured:!0,textureScale:{x:.5,y:5}},branch:{levels:3,angle:{"1":39,"2":39,"3":51},children:{"0":10,"1":4,"2":3},force:{direction:{x:0,y:1,z:0},strength:.01},gnarliness:{"0":-.05,"1":.2,"2":.16,"3":.049999999999999996},length:{"0":45,"1":29.42,"2":15.3,"3":4.6},radius:{"0":3.03,"1":.53,"2":.79,"3":1.11},sections:{"0":12,"1":8,"2":6,"3":4},segments:{"0":8,"1":6,"2":4,"3":3},start:{"1":.32,"2":.34,"3":0},taper:{"0":.7,"1":.6199999999999999,"2":.7599999999999999,"3":0},twist:{"0":.09,"1":-.07,"2":0,"3":0}},leaves:{type:"ash",billboard:"double",angle:30,count:10,start:.01,size:4.62,sizeVariance:.72,tint:16777215,alphaTest:.5},trellis:{enabled:!1}};var ab={seed:36330,type:"deciduous",bark:{type:"Bark002",tint:16777215,flatShading:!1,textured:!0,textureScale:{x:1,y:1}},branch:{levels:2,angle:{"1":70,"2":35,"3":7},children:{"0":4,"1":3,"2":3},force:{direction:{x:0,y:1,z:0},strength:.010869565217391311},gnarliness:{"0":.04,"1":-.010000000000000007,"2":.12,"3":.02},length:{"0":23.99,"1":3.36,"2":7.699999999999999,"3":1},radius:{"0":.36999999999999994,"1":.41,"2":.7,"3":.7},sections:{"0":12,"1":10,"2":8,"3":6},segments:{"0":8,"1":6,"2":4,"3":3},start:{"1":.44999999999999996,"2":.32999999999999996,"3":0},taper:{"0":.37,"1":.13,"2":.7,"3":.7},twist:{"0":0,"1":0,"2":0,"3":0}},leaves:{type:"aspen",billboard:"double",angle:30,count:13,start:.2,size:2.5,sizeVariance:.7,tint:16775778,alphaTest:.5},trellis:{enabled:!1}};var od={seed:18020,type:"deciduous",bark:{type:"Bark002",tint:16777215,flatShading:!1,textured:!0,textureScale:{x:1,y:1}},branch:{levels:2,angle:{"1":75,"2":32,"3":7},children:{"0":10,"1":3,"2":3},force:{direction:{x:0,y:1,z:0},strength:.0148},gnarliness:{"0":.05,"1":.12,"2":.12,"3":.02},length:{"0":50,"1":6.07,"2":11.19,"3":1},radius:{"0":.72,"1":.41,"2":.7,"3":.7},sections:{"0":12,"1":10,"2":8,"3":6},segments:{"0":8,"1":6,"2":4,"3":3},start:{"1":.59,"2":.35,"3":0},taper:{"0":.37,"1":.13,"2":.7,"3":.7},twist:{"0":0,"1":0,"2":0,"3":0}},leaves:{type:"aspen",billboard:"double",angle:30,count:11,start:.124,size:2.5,sizeVariance:.7,tint:16775778,alphaTest:.5},trellis:{enabled:!1}};var ob={seed:30631,type:"deciduous",bark:{type:"Bark002",tint:16777215,flatShading:!1,textured:!0,textureScale:{x:1,y:1}},branch:{levels:2,angle:{"1":47,"2":63,"3":7},children:{"0":10,"1":6,"2":0},force:{direction:{x:0,y:1,z:0},strength:.021739130434782622},gnarliness:{"0":.05,"1":-.030000000000000006,"2":.12,"3":.02},length:{"0":69.60000000000001,"1":18.56,"2":11.19,"3":1},radius:{"0":1.11,"1":.5800000000000001,"2":.7,"3":.7},sections:{"0":12,"1":10,"2":8,"3":6},segments:{"0":8,"1":6,"2":4,"3":3},start:{"1":.62,"2":.049999999999999975,"3":0},taper:{"0":.7000000000000001,"1":.13,"2":.7,"3":.7},twist:{"0":0,"1":0,"2":0,"3":0}},leaves:{type:"aspen",billboard:"double",angle:36,count:20,start:.15217391304347827,size:3.4782608695652173,sizeVariance:.7,tint:16580390,alphaTest:.5},trellis:{enabled:!1}};var lb={seed:45590,type:"deciduous",bark:{type:"Bark001",tint:13552830,flatShading:!1,textured:!0,textureScale:{x:.5,y:5}},branch:{levels:3,angle:{"1":21.521739130434785,"2":62.608695652173914,"3":60},children:{"0":7,"1":3,"2":2},force:{direction:{x:0,y:1,z:0},strength:0},gnarliness:{"0":.11,"1":.09,"2":.05,"3":.09},length:{"0":.1,"1":15.302173913043479,"2":5.59,"3":4.6},radius:{"0":.5793478260869566,"1":.9521739130434783,"2":.76,"3":.7},sections:{"0":6,"1":6,"2":10,"3":10},segments:{"0":4,"1":4,"2":4,"3":3},start:{"1":.53,"2":.33,"3":0},taper:{"0":.7,"1":.7,"2":.7,"3":.7},twist:{"0":.3,"1":-.07,"2":0,"3":0}},leaves:{type:"ash",billboard:"double",angle:55,count:12,start:0,size:2.4456521739130435,sizeVariance:.717,tint:14745557,alphaTest:.5},trellis:{enabled:!1}};var cb={seed:45590,type:"deciduous",bark:{type:"Bark001",tint:13552830,flatShading:!1,textured:!0,textureScale:{x:.5,y:5}},branch:{levels:2,angle:{"1":19.565217391304348,"2":27.39130434782609,"3":60},children:{"0":10,"1":3,"2":2},force:{direction:{x:0,y:1,z:0},strength:0},gnarliness:{"0":.021739130434782594,"1":.10869565217391308,"2":.05,"3":.09},length:{"0":.1,"1":19.645652173913046,"2":7.701086956521739,"3":4.6},radius:{"0":.5793478260869566,"1":.9521739130434783,"2":.76,"3":.7},sections:{"0":3,"1":4,"2":10,"3":10},segments:{"0":4,"1":4,"2":4,"3":3},start:{"1":.6413043478260869,"2":.7065217391304348,"3":0},taper:{"0":.7,"1":.7,"2":.7,"3":.7},twist:{"0":.3586956521739131,"1":-.043478260869565244,"2":0,"3":0}},leaves:{type:"aspen",billboard:"double",angle:55,count:7,start:0,size:2.4456521739130435,sizeVariance:.717,tint:14745557,alphaTest:.5},trellis:{enabled:!1}};var hb={seed:31343,type:"evergreen",bark:{type:"Bark001",tint:13552830,flatShading:!1,textured:!0,textureScale:{x:.5,y:5}},branch:{levels:3,angle:{"1":66.52173913043478,"2":52.82608695652174,"3":0},children:{"0":13,"1":4,"2":4},force:{direction:{x:0,y:1,z:0},strength:0},gnarliness:{"0":.05434782608695654,"1":.06521739130434778,"2":.05,"3":.09},length:{"0":10.958695652173914,"1":21.81739130434783,"2":13.130434782608695,"3":5.529347826086957},radius:{"0":.5793478260869566,"1":.9521739130434783,"2":.6858695652173914,"3":.7391304347826086},sections:{"0":4,"1":3,"2":3,"3":10},segments:{"0":3,"1":3,"2":3,"3":3},start:{"1":.14130434782608695,"2":.29347826086956524,"3":0},taper:{"0":.7,"1":.7,"2":.7,"3":.7},twist:{"0":.3,"1":-.03260869565217389,"2":0,"3":0}},leaves:{type:"pine",billboard:"double",angle:54,count:3,start:.15217391304347827,size:3.0434782608695654,sizeVariance:.45652173913043476,tint:10339327,alphaTest:.5},trellis:{enabled:!1}};var ub={seed:30895,type:"deciduous",bark:{type:"Bark001",tint:16774097,flatShading:!1,textured:!0,textureScale:{x:1,y:10}},branch:{levels:3,angle:{"1":54,"2":58,"3":32},children:{"0":4,"1":2,"2":3},force:{direction:{x:0,y:1,z:0},strength:.01},gnarliness:{"0":.07,"1":-.08,"2":.11,"3":.09},length:{"0":28.08,"1":4.55,"2":9.78,"3":7.16},radius:{"0":1,"1":1.02,"2":.69,"3":1.19},sections:{"0":16,"1":9,"2":8,"3":1},segments:{"0":7,"1":5,"2":3,"3":3},start:{"1":.49,"2":.06,"3":.12},taper:{"0":.73,"1":.42,"2":.69,"3":.75},twist:{"0":-.23,"1":.42,"2":0,"3":0}},leaves:{type:"oak",billboard:"double",angle:42,count:14,start:.16,size:1.38,sizeVariance:.7,tint:14013901,alphaTest:.5},trellis:{enabled:!1}};var ld={seed:35729,type:"deciduous",bark:{type:"Bark001",tint:16774097,flatShading:!1,textured:!0,textureScale:{x:1,y:10}},branch:{levels:3,angle:{"1":54,"2":58,"3":32},children:{"0":6,"1":4,"2":3},force:{direction:{x:0,y:1,z:0},strength:.02},gnarliness:{"0":0,"1":-.1,"2":-.15,"3":.09},length:{"0":37.24,"1":11.08,"2":12.39,"3":7.16},radius:{"0":1.41,"1":.9,"2":.69,"3":1.19},sections:{"0":8,"1":6,"2":3,"3":1},segments:{"0":7,"1":5,"2":3,"3":3},start:{"1":.49,"2":.06,"3":.12},taper:{"0":.73,"1":.42,"2":.69,"3":.75},twist:{"0":-.23,"1":.42,"2":0,"3":0}},leaves:{type:"oak",billboard:"double",angle:42,count:18,start:.16,size:2.5,sizeVariance:.7,tint:14013901,alphaTest:.5},trellis:{enabled:!1}};var db={seed:23399,type:"deciduous",bark:{type:"Bark001",tint:16774097,flatShading:!1,textured:!0,textureScale:{x:1,y:10}},branch:{levels:3,angle:{"1":54,"2":43,"3":32},children:{"0":9,"1":5,"2":3},force:{direction:{x:0,y:1,z:0},strength:.02},gnarliness:{"0":-.04,"1":.16,"2":-.06,"3":.09},length:{"0":47.7,"1":29.39,"2":17.62,"3":7.16},radius:{"0":3,"1":.69,"2":.69,"3":1.19},sections:{"0":16,"1":9,"2":8,"3":3},segments:{"0":12,"1":5,"2":3,"3":3},start:{"1":.35,"2":.1,"3":0},taper:{"0":.73,"1":.42,"2":.69,"3":.75},twist:{"0":-.23,"1":.42,"2":0,"3":0}},leaves:{type:"oak",billboard:"double",angle:36,count:10,start:.16,size:4.5,sizeVariance:.7,tint:14013901,alphaTest:.5},trellis:{enabled:!1}};var fb={seed:11744,type:"evergreen",bark:{type:"Bark003",tint:16777215,flatShading:!1,textured:!0,textureScale:{x:1,y:1}},branch:{levels:1,angle:{"1":117,"2":60,"3":60},children:{"0":91,"1":7,"2":5},force:{direction:{x:0,y:1,z:0},strength:0},gnarliness:{"0":.05,"1":.08,"2":0,"3":0},length:{"0":39.55,"1":12.12,"2":10,"3":1},radius:{"0":.55,"1":.41,"2":.7,"3":.7},sections:{"0":12,"1":10,"2":8,"3":6},segments:{"0":8,"1":6,"2":4,"3":3},start:{"1":.16,"2":.3,"3":.3},taper:{"0":.7,"1":.7,"2":.7,"3":.7},twist:{"0":0,"1":0,"2":0,"3":0}},leaves:{type:"pine",billboard:"double",angle:10,count:21,start:0,size:.965,sizeVariance:.7,tint:16777215,alphaTest:.3},trellis:{enabled:!1}};var cd={seed:13977,type:"evergreen",bark:{type:"Bark003",tint:16777215,flatShading:!1,textured:!0,textureScale:{x:1,y:1}},branch:{levels:1,angle:{"1":110,"2":16,"3":60},children:{"0":82,"1":3,"2":5},force:{direction:{x:0,y:1,z:0},strength:-.003},gnarliness:{"0":.05,"1":.08,"2":0,"3":0},length:{"0":50,"1":23.87,"2":14.08,"3":1},radius:{"0":1.05,"1":.36,"2":.7,"3":.7},sections:{"0":12,"1":10,"2":8,"3":6},segments:{"0":8,"1":6,"2":4,"3":3},start:{"1":.27,"2":.14,"3":.3},taper:{"0":.7,"1":.7,"2":.7,"3":.7},twist:{"0":0,"1":0,"2":0,"3":0}},leaves:{type:"pine",billboard:"double",angle:39,count:30,start:.09,size:1.435,sizeVariance:.201,tint:16777215,alphaTest:.3},trellis:{enabled:!1}};var pb={seed:44166,type:"evergreen",bark:{type:"Bark003",tint:16777215,flatShading:!1,textured:!0,textureScale:{x:1,y:1}},branch:{levels:1,angle:{"1":129.1304347826087,"2":16,"3":60},children:{"0":100,"1":3,"2":0},force:{direction:{x:0,y:1,z:0},strength:.009000000000000001},gnarliness:{"0":.05,"1":.08,"2":0,"3":0},length:{"0":65.25217391304348,"1":34.84782608695652,"2":27.246739130434783,"3":1},radius:{"0":1.271739130434783,"1":.366304347826087,"2":.7,"3":.7},sections:{"0":12,"1":10,"2":8,"3":6},segments:{"0":8,"1":6,"2":4,"3":3},start:{"1":.29347826086956524,"2":.14,"3":.3},taper:{"0":.7,"1":.7,"2":.7,"3":.7},twist:{"0":0,"1":0,"2":0,"3":0}},leaves:{type:"pine",billboard:"double",angle:17,count:18,start:.07608695652173914,size:2.608695652173913,sizeVariance:.201,tint:16777215,alphaTest:.3},trellis:{enabled:!1}};var mb={seed:41563,type:"deciduous",bark:{type:"Bark001",tint:16777215,flatShading:!1,textured:!0,textureScale:{x:1,y:8}},branch:{levels:3,angle:{"1":26,"2":79,"3":0},children:{"0":7,"1":5,"2":1},force:{direction:{x:0,y:1,z:0},strength:.026},gnarliness:{"0":0,"1":.02,"2":-.41,"3":.09},length:{"0":4.8,"1":16.9,"2":11.3,"3":11.1},radius:{"0":.27,"1":.71,"2":.84,"3":.48},sections:{"0":6,"1":12,"2":10,"3":4},segments:{"0":3,"1":3,"2":3,"3":3},start:{"1":.19,"2":.1,"3":.06},taper:{"0":.6,"1":.5,"2":.5,"3":.5},twist:{"0":-.02,"1":-.01,"2":.09,"3":0}},leaves:{type:"ash",billboard:"single",angle:30,count:13,start:0,size:1.7,sizeVariance:.5,tint:15204310,alphaTest:.5},trellis:{enabled:!0,position:{x:0,y:0,z:1.3},width:20,height:32,spacing:4,force:{strength:.014,maxDistance:18.2,falloff:1.3},cylinderRadius:.08,visible:!0,color:5519173}};var LT={"Ash Small":ib,"Ash Medium":sb,"Ash Large":rb,"Aspen Small":ab,"Aspen Medium":od,"Aspen Large":ob,"Bush 1":lb,"Bush 2":cb,"Bush 3":hb,"Oak Small":ub,"Oak Medium":ld,"Oak Large":db,"Pine Small":fb,"Pine Medium":cd,"Pine Large":pb,Trellis:mb};function gb(i){let e=LT[i];return e?structuredClone(e):new ca}var hd=class extends St{constructor(e){super(),this.name="Trellis",this.options=e,this.material=null,this.hCylinderGeo=null,this.vCylinderGeo=null}generate(){let e=this.options;this.dispose(),this.material=new Jt({color:e.color,roughness:.8}),this.hCylinderGeo=new Yt(e.cylinderRadius,e.cylinderRadius,e.width,8),this.hCylinderGeo.rotateZ(Math.PI/2),this.vCylinderGeo=new Yt(e.cylinderRadius,e.cylinderRadius,e.height,8);let t=Math.floor(e.height/e.spacing)+1;for(let s=0;s<t;s++){let r=s*e.spacing,a=new je(this.hCylinderGeo,this.material);a.position.set(e.position.x,e.position.y+r,e.position.z),this.add(a)}let n=Math.floor(e.width/e.spacing)+1;for(let s=0;s<n;s++){let r=-e.width/2+s*e.spacing,a=new je(this.vCylinderGeo,this.material);a.position.set(e.position.x+r,e.position.y+e.height/2,e.position.z),this.add(a)}}getNearestPoint(e){let t=this.options,n=t.position.x,s=t.position.y,r=t.position.z,a=n-t.width/2,o=n+t.width/2,l=s,c=s+t.height,h=Math.max(a,Math.min(o,e.x)),u=Math.max(l,Math.min(c,e.y)),d=Math.round((u-l)/t.spacing)*t.spacing+l,f=Math.max(l,Math.min(c,d)),p=Math.round((h-a)/t.spacing)*t.spacing+a,b=Math.max(a,Math.min(o,p)),m=new R(h,f,r),g=new R(b,u,r),v=e.distanceTo(m),y=e.distanceTo(g);return v<y?m:g}dispose(){this.children.forEach(e=>{e.geometry&&(e.geometry=null)}),this.clear(),this.hCylinderGeo&&(this.hCylinderGeo.dispose(),this.hCylinderGeo=null),this.vCylinderGeo&&(this.vCylinderGeo.dispose(),this.vCylinderGeo=null),this.material&&(this.material.dispose(),this.material=null)}};var ud=class i extends St{rng;options;branchQueue=[];constructor(e=new ca){super(),this.name="Tree",this.branchesMesh=new je,this.leavesMesh=new je,this.trellisMesh=null,this.lod=null,this.skeleton=null,this.add(this.branchesMesh),this.add(this.leavesMesh),this.options=e}update(e){let t=this.leavesMesh.material.userData.shader;t&&(t.uniforms.uTime.value=e)}loadPreset(e){let t=gb(e);this.loadFromJson(t)}loadFromJson(e){this.options.copy(e),this.generate()}static defaultLODLevels=[{distance:0,detail:{}},{distance:100,hysteresis:.05,detail:{sectionStride:3,segmentFactor:.75,leafStride:2,leafScale:1.25}},{distance:250,hysteresis:.05,detail:{sectionStride:6,segmentFactor:.4,leafStride:2,leafScale:1.3,billboard:rc.Single}}];generate(){this.#i(),this.#t();let e=this.#n();this.branches=e.branches,this.leaves=e.leaves,this.createBranchesGeometry(),this.createLeavesGeometry(),this.createTrellis()}generateLODs(e=i.defaultLODLevels){this.#i(),this.#t();let t=this.#r(),n=this.#a();this.lod=new pl,this.lod.name="TreeLOD",[...e].sort((r,a)=>(r.distance??0)-(a.distance??0)).forEach((r,a)=>{let o=this.#n(r.detail??{}),l,c;a===0?(this.branches=o.branches,this.leaves=o.leaves,l=this.branchesMesh,c=this.leavesMesh,l.geometry.dispose(),l.material.dispose(),c.geometry.dispose(),c.material.dispose()):(l=new je,c=new je),l.geometry=this.#e(o.branches),l.material=t,c.geometry=this.#e(o.leaves),c.material=n;for(let u of[l,c])u.castShadow=!0,u.receiveShadow=!0;let h=new St;h.add(l,c),this.lod.addLevel(h,r.distance??0,r.hysteresis??0)}),this.add(this.lod),this.createTrellis()}createGeometry(e={}){this.skeleton||this.#t();let t=this.#n(e);return{branches:this.#e(t.branches),leaves:this.#e(t.leaves)}}#i(){this.lod&&(this.lod.levels.forEach(e=>{for(let t of e.object.children)t===this.branchesMesh||t===this.leavesMesh||t.geometry.dispose()}),this.remove(this.lod),this.lod=null,this.add(this.branchesMesh,this.leavesMesh))}#t(){for(this.skeleton={branches:[],leaves:[]},this.rng=new sc(this.options.seed),this.branchQueue.push(new yo(new R,new Sn,this.options.branch.length[0],this.options.branch.radius[0],0,this.options.branch.sections[0],this.options.branch.segments[0]));this.branchQueue.length>0;){let e=this.branchQueue.shift();this.#o(e)}}#n(e={}){let t=Math.max(1,Math.floor(e.sectionStride??1)),n=e.segmentFactor??1,s=Math.max(1,Math.floor(e.leafStride??1)),r=e.leafScale??1,a=e.billboard??this.options.leaves.billboard,o={verts:[],normals:[],indices:[],uvs:[],windFactor:[]},l={verts:[],normals:[],indices:[],uvs:[]};for(let c of this.skeleton.branches)this.#c(o,c,t,n);for(let c=0;c<this.skeleton.leaves.length;c+=s)this.#l(l,this.skeleton.leaves[c],r,a);return{branches:o,leaves:l}}#o(e){let t=e.orientation.clone(),n=e.origin.clone(),s=e.length/e.sectionCount/(this.options.type==="Deciduous"?this.options.branch.levels-1:1),r=[];for(let a=0;a<=e.sectionCount;a++){let o=e.radius;a===e.sectionCount&&e.level===this.options.branch.levels?o=.001:this.options.type===So.Deciduous?o*=1-this.options.branch.taper[e.level]*(a/e.sectionCount):this.options.type===So.Evergreen&&(o*=1-a/e.sectionCount),r.push({origin:n.clone(),orientation:t.clone(),radius:o}),n.add(new R(0,s,0).applyEuler(t));let l=Math.max(1,1/Math.sqrt(o))*this.options.branch.gnarliness[e.level];t.x+=this.rng.random(l,-l),t.z+=this.rng.random(l,-l);let c=new wt().setFromEuler(t),h=new wt().setFromAxisAngle(new R(0,1,0),this.options.branch.twist[e.level]);c.multiply(h);let u=new R(0,1,0).applyQuaternion(c),d=new R().copy(this.options.branch.force.direction).normalize(),f=new R().crossVectors(u,d),p=f.length();if(p>1e-6){f.divideScalar(p);let b=Math.atan2(p,u.dot(d)),m=this.options.branch.force.strength/o,g=Math.max(-b,Math.min(b,m));c.premultiply(new wt().setFromAxisAngle(f,g))}if(this.options.trellis.enabled){let b=this.calculateTrellisForce(n,o);if(b){let m=new wt().setFromUnitVectors(new R(0,1,0),b.direction);c.rotateTowards(m,b.strength)}}t.setFromQuaternion(c)}if(this.skeleton.branches.push({sections:r,segmentCount:e.segmentCount,baseRadius:e.radius}),this.options.type==="deciduous"){let a=r[r.length-1];e.level<this.options.branch.levels?this.branchQueue.push(new yo(a.origin,a.orientation,this.options.branch.length[e.level+1],a.radius,e.level+1,e.sectionCount,e.segmentCount)):this.#s(a.origin,a.orientation)}e.level===this.options.branch.levels?this.generateLeaves(r):e.level<this.options.branch.levels&&this.generateChildBranches(this.options.branch.children[e.level],e.level+1,r)}generateChildBranches(e,t,n){let s=this.rng.random(),r=this.options.branch.start[t],a=(1-r)/e,o=this.shuffledIndices(e);for(let l=0;l<e;l++){let c=r+(l+this.rng.random())*a,h=Math.floor(c*(n.length-1)),u,d;u=n[h],h===n.length-1?d=u:d=n[h+1];let f=(c-h/(n.length-1))/(1/(n.length-1)),p=new R().lerpVectors(u.origin,d.origin,f),b=this.options.branch.radius[t]*((1-f)*u.radius+f*d.radius),m=new wt().setFromEuler(u.orientation),g=new wt().setFromEuler(d.orientation),v=new Sn().setFromQuaternion(g.slerp(m,f)),y=this.rng.random(.5,-.5),_=2*Math.PI*(s+(o[l]+y)/e),w=new wt().setFromAxisAngle(new R(1,0,0),this.options.branch.angle[t]/(180/Math.PI)),S=new wt().setFromAxisAngle(new R(0,1,0),_),x=new wt().setFromEuler(v),M=new Sn().setFromQuaternion(x.multiply(S.multiply(w))),C=this.options.branch.length[t]*(this.options.type===So.Evergreen?1-c:1);this.branchQueue.push(new yo(p,M,C,b,t,this.options.branch.sections[t],this.options.branch.segments[t]))}}generateLeaves(e){let t=this.rng.random(),n=this.options.leaves.count,s=this.options.leaves.start,r=(1-s)/n,a=this.shuffledIndices(n);for(let o=0;o<n;o++){let l=s+(o+this.rng.random())*r,c=Math.floor(l*(e.length-1)),h,u;h=e[c],c===e.length-1?u=h:u=e[c+1];let d=(l-c/(e.length-1))/(1/(e.length-1)),f=new R().lerpVectors(h.origin,u.origin,d),p=new wt().setFromEuler(h.orientation),b=new wt().setFromEuler(u.orientation),m=new Sn().setFromQuaternion(b.slerp(p,d)),g=this.rng.random(.5,-.5),v=2*Math.PI*(t+(a[o]+g)/n),y=new wt().setFromAxisAngle(new R(1,0,0),this.options.leaves.angle/(180/Math.PI)),_=new wt().setFromAxisAngle(new R(0,1,0),v),w=new wt().setFromEuler(m),S=new Sn().setFromQuaternion(w.multiply(_.multiply(y)));this.#s(f,S)}}#s(e,t){let n=this.options.leaves.size*(1+this.rng.random(this.options.leaves.sizeVariance,-this.options.leaves.sizeVariance));this.skeleton.leaves.push({origin:e.clone(),orientation:t.clone(),size:n})}#l(e,t,n,s){let r=e.verts.length/3,{origin:a,orientation:o}=t,l=t.size*n,c=l,h=l,u=d=>{let f=[new R(-c/2,h,0),new R(-c/2,0,0),new R(c/2,0,0),new R(c/2,h,0)].map(_=>_.applyEuler(new Sn(0,d,0)).applyEuler(o).add(a));e.verts.push(f[0].x,f[0].y,f[0].z,f[1].x,f[1].y,f[1].z,f[2].x,f[2].y,f[2].z,f[3].x,f[3].y,f[3].z);let p=new R(0,0,1).applyEuler(o),b=this.options.leaves.roundedNormals,m=b?new R().copy(p).add(f[0]).sub(a).normalize():p,g=b?new R().copy(p).add(f[1]).sub(a).normalize():p,v=b?new R().copy(p).add(f[2]).sub(a).normalize():p,y=b?new R().copy(p).add(f[3]).sub(a).normalize():p;e.normals.push(m.x,m.y,m.z,g.x,g.y,g.z,v.x,v.y,v.z,y.x,y.y,y.z),e.uvs.push(0,1,0,0,1,0,1,1),e.indices.push(r,r+1,r+2,r,r+2,r+3),r+=4};u(0),s===rc.Double&&u(Math.PI/2)}shuffledIndices(e){let t=Array.from({length:e},(n,s)=>s);for(let n=e-1;n>0;n--){let s=Math.floor(this.rng.random()*(n+1));[t[n],t[s]]=[t[s],t[n]]}return t}#c(e,t,n,s){let{sections:r,segmentCount:a,baseRadius:o}=t,l=Math.max(3,Math.round(a*s)),c=Math.max(1,Math.round(o*this.options.bark.textureScale.x)),h=[];for(let g=0;g<r.length;g+=n)h.push(r[g]);(r.length-1)%n!==0&&h.push(r[r.length-1]);let u=e.verts.length/3;for(let g=0;g<h.length;g++){let v=h[g],y;for(let _=0;_<l;_++){let w=2*Math.PI*_/l,S=new R(Math.cos(w),0,Math.sin(w)).multiplyScalar(v.radius).applyEuler(v.orientation).add(v.origin),x=new R(Math.cos(w),0,Math.sin(w)).applyEuler(v.orientation).normalize(),M=new se(_/l*c,g%2===0?0:1);e.verts.push(...Object.values(S)),e.normals.push(...Object.values(x)),e.uvs.push(...Object.values(M)),_===0&&(y={vertex:S,normal:x,uv:M})}e.verts.push(...Object.values(y.vertex)),e.normals.push(...Object.values(y.normal)),e.uvs.push(c,y.uv.y)}let d,f,p,b,m=l+1;for(let g=0;g<h.length-1;g++)for(let v=0;v<l;v++)d=u+g*m+v,f=u+g*m+(v+1),p=d+m,b=f+m,e.indices.push(d,p,f,f,p,b)}#e(e){let t=new bt;return t.setAttribute("position",new Nt(new Float32Array(e.verts),3)),t.setAttribute("normal",new Nt(new Float32Array(e.normals),3)),t.setAttribute("uv",new Nt(new Float32Array(e.uvs),2)),t.setIndex(new Nt(new Uint16Array(e.indices),1)),t.computeBoundingSphere(),t}#r(){let e=new Jt({name:"branches",flatShading:this.options.bark.flatShading,color:new De(this.options.bark.tint),metalness:0,roughness:1});if(this.options.bark.textured){let t=this.options.bark.textureScale,n=this.options.bark.maps,s=r=>r?(r.wrapS=Un,r.wrapT=Un,r.repeat.x=1,r.repeat.y=1/t.y,r):null;n.color&&(e.map=s(n.color)),n.ao&&(e.aoMap=s(n.ao)),n.normal&&(e.normalMap=s(n.normal)),n.roughness&&(e.roughnessMap=s(n.roughness),e.metalnessMap=e.roughnessMap)}return e}createBranchesGeometry(){this.branchesMesh.geometry.dispose(),this.branchesMesh.geometry=this.#e(this.branches),this.branchesMesh.material.dispose(),this.branchesMesh.material=this.#r(),this.branchesMesh.castShadow=!0,this.branchesMesh.receiveShadow=!0}#a(){let e=new Jt({name:"leaves",map:this.options.leaves.map??null,color:new De(this.options.leaves.tint),side:Tt,alphaTest:this.options.leaves.alphaTest,metalness:0,roughness:1,dithering:!0});return e.onBeforeCompile=t=>{t.uniforms.uTime={value:0},t.uniforms.uWindStrength={value:new R(.5,0,.5)},t.uniforms.uWindFrequency={value:.5},t.uniforms.uWindScale={value:70},t.uniforms.uCustomNormals={value:this.options.leaves.roundedNormals},t.vertexShader=`
        uniform float uTime;
        uniform vec3 uWindStrength;
        uniform float uWindFrequency;
        uniform float uWindScale;
        `+t.vertexShader,t.vertexShader=t.vertexShader.replace("void main() {",`
        // GLSL Simplex Noise 3D
        // Source: https://github.com/ashima/webgl-noise

        vec3 mod289(vec3 x) {
            return x - floor(x * (1.0 / 289.0)) * 289.0;
        }

        vec4 mod289(vec4 x) {
            return x - floor(x * (1.0 / 289.0)) * 289.0;
        }

        vec4 permute(vec4 x) {
            return mod289(((x*34.0)+1.0)*x);
        }

        vec4 taylorInvSqrt(vec4 r) {
            return 1.79284291400159 - 0.85373472095314 * r;
        }

        vec3 fade(vec3 t) {
            return t*t*t*(t*(t*6.0-15.0)+10.0);
        }

        // Classic Simplex Noise 3D
        float simplex3(vec3 v) {
            const vec2  C = vec2(1.0/6.0, 1.0/3.0);
            const vec4  D = vec4(0.0, 0.5, 1.0, 2.0);

            // First corner
            vec3 i  = floor(v + dot(v, C.yyy) );
            vec3 x0 = v - i + dot(i, C.xxx);

            // Other corners
            vec3 g = step(x0.yzx, x0.xyz);
            vec3 l = 1.0 - g;
            vec3 i1 = min( g.xyz, l.zxy );
            vec3 i2 = max( g.xyz, l.zxy );

            //  x0 = x0 - 0. + 0.0 * C 
            vec3 x1 = x0 - i1 + C.xxx;
            vec3 x2 = x0 - i2 + C.yyy; // 2.0 * C.x = 1/3 = C.y
            vec3 x3 = x0 - D.yyy;      // -1.0 + 3.0 * C.x = -0.5

            // Permutations
            i = mod289(i);
            vec4 p = permute( permute( permute( 
                        i.z + vec4(0.0, i1.z, i2.z, 1.0 ))
                      + i.y + vec4(0.0, i1.y, i2.y, 1.0 )) 
                      + i.x + vec4(0.0, i1.x, i2.x, 1.0 ));

            // Gradients: 7x7 points over a square, mapped onto an octahedron.
            // The ring size 17*17 = 289 is close to the mapping's singularity.
            float n_ = 0.142857142857; // 1.0/7.0
            vec3  ns = n_ * D.wyz - D.xzx;

            vec4 j = p - 49.0 * floor(p * ns.z * ns.z);  //  mod(p,7*7)

            vec4 x_ = floor(j * ns.z);
            vec4 y_ = floor(j - 7.0 * x_ );    // mod(j,N)

            vec4 x = x_ *ns.x + ns.yyyy;
            vec4 y = y_ *ns.x + ns.yyyy;
            vec4 h = 1.0 - abs(x) - abs(y);

            vec4 b0 = vec4( x.xy, y.xy );
            vec4 b1 = vec4( x.zw, y.zw );

            vec4 s0 = floor(b0)*2.0 + 1.0;
            vec4 s1 = floor(b1)*2.0 + 1.0;
            vec4 sh = -step(h, vec4(0.0));

            vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy ;
            vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww ;

            vec3 g0 = vec3(a0.xy,h.x);
            vec3 g1 = vec3(a0.zw,h.y);
            vec3 g2 = vec3(a1.xy,h.z);
            vec3 g3 = vec3(a1.zw,h.w);

            // Normalise gradients
            vec4 norm = taylorInvSqrt(vec4(dot(g0,g0), dot(g1,g1), dot(g2,g2), dot(g3,g3)));
            g0 *= norm.x;
            g1 *= norm.y;
            g2 *= norm.z;
            g3 *= norm.w;

            // Mix contributions from the four corners
            vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
            m = m * m;
            return 42.0 * dot( m*m, vec4( dot(g0,x0), dot(g1,x1), 
                                          dot(g2,x2), dot(g3,x3) ) );
        }
          
        void main() {`),t.vertexShader=t.vertexShader.replace("#include <project_vertex>",`
        vec4 mvPosition = vec4(transformed, 1.0);

        float windOffset = 2.0 * 3.14 * simplex3(mvPosition.xyz / uWindScale);
        vec3 windSway = uv.y * uWindStrength * (
          0.5 * sin(uTime * uWindFrequency + windOffset) +
          0.3 * sin(2.0 * uTime * uWindFrequency + 1.3 * windOffset) +
          0.2 * sin(5.0 * uTime * uWindFrequency + 1.5 * windOffset)
        );
        mvPosition.xyz += windSway;

        mvPosition = modelViewMatrix * mvPosition;
        gl_Position = projectionMatrix * mvPosition;
        `),t.fragmentShader=`uniform bool uCustomNormals;
`+t.fragmentShader.replace("#include <normal_fragment_begin>",tt.normal_fragment_begin.replace("normal *= faceDirection;","if (!uCustomNormals) { normal *= faceDirection; }")),Object.defineProperty(e.userData,"shader",{value:t,configurable:!0,enumerable:!1})},e}createLeavesGeometry(){this.leavesMesh.geometry.dispose(),this.leavesMesh.geometry=this.#e(this.leaves),this.leavesMesh.material.dispose(),this.leavesMesh.material=this.#a(),this.leavesMesh.castShadow=!0,this.leavesMesh.receiveShadow=!0}createTrellis(){this.trellisMesh&&(this.remove(this.trellisMesh),this.trellisMesh.dispose(),this.trellisMesh=null),this.options.trellis.enabled&&this.options.trellis.visible&&(this.trellisMesh=new hd(this.options.trellis),this.trellisMesh.generate(),this.add(this.trellisMesh))}getNearestTrellisPoint(e){let t=this.options.trellis,n=t.position.x,s=t.position.y,r=t.position.z,a=n-t.width/2,o=n+t.width/2,l=s,c=s+t.height,h=Math.max(a,Math.min(o,e.x)),u=Math.max(l,Math.min(c,e.y)),d=Math.round((u-l)/t.spacing)*t.spacing+l,f=Math.max(l,Math.min(c,d)),p=Math.round((h-a)/t.spacing)*t.spacing+a,b=Math.max(a,Math.min(o,p)),m=new R(h,f,r),g=new R(b,u,r),v=e.distanceTo(m),y=e.distanceTo(g);return v<y?m:g}calculateTrellisForce(e,t){let n=this.options.trellis,s=this.getNearestTrellisPoint(e),r=e.distanceTo(s);if(r>n.force.maxDistance||r<.001)return null;let a=new R().subVectors(s,e).normalize(),o=1-Math.pow(r/n.force.maxDistance,n.force.falloff),l=n.force.strength*o/t;return{direction:a,strength:l}}get vertexCount(){return(this.branches.verts.length+this.leaves.verts.length)/3}get triangleCount(){return(this.branches.indices.length+this.leaves.indices.length)/3}};var{PI:dm,sin:mr,cos:Mo,pow:wo,min:xb,max:fm,hypot:DT}=Math,bb=i=>()=>(i=i*16807%2147483647,i/2147483647),To=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.i=[]}strip(e,t,n,s,r,a,o,l,c,h){let u=this.p.length/3,d=new R(0,1,0),f=new R,p=t.clone();f.copy(e).addScaledVector(t,-s*.04);let b=s*1.04/o;for(let m=0;m<=o;m++){let g=m/o,v=r*.5;for(let y of[-1,1]){let _=f.x+n.x*y*v,w=f.y+n.y*y*v,S=f.z+n.z*y*v;this.p.push(_,w,S);let x=_-h.x,M=S-h.z,C=DT(x,M)+.001;this.n.push(x/C*.62,.72,M/C*.62),this.u.push(y*.5+.5,g);let E=l+(c-l)*g;this.c.push(E,E,E)}if(m<o){let y=u+m*2;this.i.push(y,y+1,y+2,y+1,y+3,y+2)}p.addScaledVector(d,a/o).normalize(),f.addScaledVector(p,b)}return f}tube(e,t,n,s){let r=this.p.length/3;e.forEach((a,o)=>{let l=e[fm(0,o-1)],c=e[xb(e.length-1,o+1)],h=c.clone().sub(l).normalize(),u=new R(1,0,0).addScaledVector(h,-h.x).normalize();u.lengthSq()<.1&&u.set(0,0,1);let d=new R().crossVectors(h,u);for(let f=0;f<=n;f++){let p=f/n*2*dm,b=u.clone().multiplyScalar(Mo(p)).addScaledVector(d,mr(p));this.p.push(a.x+b.x*t[o],a.y+b.y*t[o],a.z+b.z*t[o]),this.n.push(b.x,b.y,b.z),this.u.push(f/n*fm(1,Math.round(t[0]*9)),a.y*.42);let m=s?s(a.y):[1,1,1];if(this.c.push(...m),o<e.length-1&&f<n){let g=r+o*(n+1)+f;this.i.push(g,g+n+1,g+1,g+1,g+n+1,g+n+2)}}})}geo(){let e=new bt;return e.setAttribute("position",new Le(this.p,3)),e.setAttribute("normal",new Le(this.n,3)),e.setAttribute("uv",new Le(this.u,2)),e.setAttribute("color",new Le(this.c,3)),e.setIndex(this.i),e}};function vb(i,e,t=14.5,n=1){let s=bb(i),r=new To,a=new To,o=new R,l=[(s()-.5)*.3,(s()-.5)*.3],c=p=>new R(l[0]*wo(p/t,2),p,l[1]*wo(p/t,2));a.tube([0,.25,1,4,8,12,t-.3].map(c),[.27,.2,.175,.14,.09,.04,.008],e?5:10);let h=e?.56:.33,u=.75+s()*.4,d=0;for(;u<t-.25;){let p=u/t,b=(2.55*n*wo(1-p,.82)+.16)*(.93+s()*.14),m=p>.9?4:7;d+=1.1+s();for(let g=0;g<m;g++){let v=d+(g+(s()-.5)*.55)/m*2*dm,y=b*(.72+s()*.42),_=u+(s()-.5)*h*.9,w=-.34+p*.95+(s()-.5)*.16,S=new R(Mo(v),w,mr(v)).normalize(),x=c(_);o.set(x.x,_,x.z);let M=new R(-mr(v),0,Mo(v)),C=new R().crossVectors(M,S).normalize(),E=(y*.74+.22)*(e?1.25:1),P=e?2:3,I=.42*(1-p)+.05;for(let[D,F]of e?[[(g%2?1:-1)*(.45+s()*.5),1]]:[[.3+s()*.25,1],[-.35-s()*.3,.9]]){let O=M.clone().multiplyScalar(Mo(D)).addScaledVector(C,mr(D));r.strip(x,S,O,y*F,E,I,P,.3+p*.2,.86+s()*.28,o)}}u+=h*(1-p*.45)*(.85+s()*.3)}let f=c(t-.75);for(let p=0;p<3;p++){let b=p*dm/3;r.strip(f,new R(0,1,0),new R(Mo(b),0,mr(b)),.95,.55,0,1,.9,1.1,f)}return{leaves:r.geo(),branches:a.geo()}}function _b(i,e,t=14.5){let n=bb(i),s=new To,r=new To,a=(n()-.5)*.9,o=(n()-.5)*.7,l=d=>new R(a*mr(d/t*2.6),d,o*mr(d/t*3.1+.6)-o*.56),c=d=>{let f=xb(1,fm(0,(d-4.5)/4));return[.8+f*.75,.8+f*.12,.8-f*.22]};r.tube([0,.3,1.5,4,7,10,12.5,t-.6].map(l),[.3,.23,.2,.175,.145,.1,.06,.02],e?6:12,c);let h=new R,u=e?17:27;for(let d=0;d<u;d++){let f=wo(d/u,.85),p=t*(.5+.47*f)+(n()-.5)*.35,b=d*2.4+n()*.8,m=(2.7*wo(1-wo(f,1.7),.7)+.5)*(.65+n()*.5),g=-.02+f*.6+(n()-.5)*.35,v=new R(Mo(b),g,mr(b)).normalize(),y=l(p),_=[y.clone()],w=y.clone(),S=v.clone();for(let x=0;x<4;x++)S.y+=.09,S.x+=(n()-.5)*.3,S.z+=(n()-.5)*.3,S.normalize(),w.addScaledVector(S,m/4),_.push(w.clone());(!e||d%2)&&r.tube(_,[.055,.045,.034,.022,.008],e?3:5,()=>[1.35,.92,.62]),h.copy(l(t*.68));for(let x=1;x<=4;x++){let M=e?x===4?4:2:x===4?9:4+x;for(let C=0;C<M;C++){let E=new R((n()-.5)*2,n()*1.25-.28,(n()-.5)*2).addScaledVector(S,.75).normalize(),P=new R(n()-.5,n()-.5,n()-.5).cross(E).normalize(),I=(.62+n()*.5)*(e?1.55:1);s.strip(_[x].clone().addScaledVector(E,.02),E,P,I,I*.86,.12,e?1:2,.42,.82+n()*.32,h)}}}return{leaves:s.geo(),branches:r.geo()}}var{PI:pm,sin:NT,cos:FT,hypot:dd,min:UT,max:OT}=Math,BT={oak:ld,aspen:od,pine:cd},ai=new R(-.58,.6,.55).normalize(),Mb=i=>()=>(i=i*16807%2147483647,i/2147483647),At=i=>new Jt(i),rt=(i,e,t=0,n=0,s=0)=>{let r=new je(i,e);return r.position.set(t,n,s),r.castShadow=r.receiveShadow=!0,r};function yb(i){let e=new tn({side:Bn,depthWrite:!1,depthTest:!0,fog:!1,uniforms:{sun:{value:ai},t:la,env:{value:i}},vertexShader:"varying vec3 d; void main(){ d=position; vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.); gl_Position=p.xyww; gl_Position.z=p.w*.99999; }",fragmentShader:`varying vec3 d; uniform vec3 sun; uniform float t,env; ${rd}
    void main(){ vec3 n=normalize(d); float y=max(n.y,0.),mu=max(dot(n,sun),0.); vec3 c=mix(vec3(.55,.70,.84),vec3(.075,.215,.54),pow(y,.50)); c=mix(c,vec3(1.,.90,.76),pow(1.-y,8.)*(.22+.4*pow(mu,3.))); c+=vec3(1.,.86,.62)*(pow(mu,9.)*.14+pow(mu,90.)*.35);
      if(n.y>.01){ vec2 p=n.xz/(n.y+.12)*1.15+t*.003; float a=fb(p*1.1+fb(p*2.3)*.55); float k=smoothstep(.49,.68,a)*smoothstep(.01,.16,n.y); float b=fb((p+sun.xz*.09)*1.1+fb((p+sun.xz*.09)*2.3)*.55); vec3 cl=mix(vec3(1.05,1.02,.98),vec3(.60,.67,.76),clamp((b-.45)*2.1,0.,1.))+pow(mu,6.)*vec3(.3,.22,.12); c=mix(c,cl,k*.94); }
      c+=vec3(1.,.92,.75)*smoothstep(.99955,.9998,mu)*(1.-env)*30.; if(env>.5){ c+=vec3(1.,.88,.66)*smoothstep(.985,1.,mu)*4.; if(n.y<.0) c=mix(c,vec3(.10,.15,.055),smoothstep(0.,-.08,n.y)); } gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}),t=new je(new Fs(100,32,20),e);return t.frustumCulled=!1,t.renderOrder=i?0:5,t}function wb(i,e){i.add(yb(0));let t=new ji;t.add(yb(1));let n=new ur(e);i.environment=n.fromScene(t,0,.1,1e3).texture,i.environmentIntensity=.9,i.fog=new dl(12176342,72e-5);let s=new Qr(16772296,4.4);s.castShadow=!0,s.shadow.mapSize.setScalar(Ct?1024:4096);let r=s.shadow.camera,a=Ct?30:52;return r.left=r.bottom=-a,r.right=r.top=a,r.near=1,r.far=190,s.shadow.normalBias=.04,s.shadow.bias=-4e-4,s.shadow.radius=2.5,i.add(s,s.target),{sun:s,follow(o){let l=a*2/s.shadow.mapSize.x*4,c=Math.round(o.x/l)*l,h=Math.round(o.z/l)*l;s.target.position.set(c,o.y,h),s.position.set(c,o.y,h).addScaledVector(ai,95)}}}var kT=(i,e,t)=>{let n=i.onBeforeCompile;return i.onBeforeCompile=(s,r)=>{n?.call(i,s,r),s.uniforms.uT=la,s.vertexShader=`uniform float uT;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
  #ifdef USE_INSTANCING
  vec3 wo=instanceMatrix[3].xyz;
  #else
  vec3 wo=modelMatrix[3].xyz;
  #endif
  float ww=sin(uT*1.7+wo.x*.8+wo.z*.6+position.x*1.3)+.5*sin(uT*3.9+wo.z*2.+position.z*2.1); transformed.xz+=vec2(.8,.6)*ww*${e}*(${t});`)},i},zT=i=>{let e=i.onBeforeCompile;return i.onBeforeCompile=(t,n)=>{e?.(t,n),t.fragmentShader=t.fragmentShader.replace("#include <alphatest_fragment>",`{ vec2 du=fwidth(vMapUv*512.); diffuseColor.a*=1.+clamp(log2(max(du.x,du.y)),0.,6.)*.24; }
#include <alphatest_fragment>`)},i};function ac(i,e,t,n,s,r,a={}){let o,l;if(i==="gran"||i==="tall"){let d=i==="gran"?vb:_b;o=d(e,0,r,a.fat),l=d(e,1,r,a.fat)}else{let d=new ud,f=JSON.parse(JSON.stringify(BT[i]));f.seed=e,Object.assign(f.leaves,a.leaves||{}),a.children&&Object.assign(f.branch.children,a.children),a.start&&Object.assign(f.branch.start,a.start),d.loadFromJson(f),o=d.createGeometry({sectionStride:1,segmentFactor:Ct?.6:1,leafStride:Ct?3:1,leafScale:Ct?1.5:1}),l=d.createGeometry({sectionStride:3,segmentFactor:.4,leafStride:5,leafScale:1.9}),o.leaves.computeBoundingBox();let p=r/o.leaves.boundingBox.max.y;for(let b of[o,l]){b.leaves.scale(p,p,p),b.branches.scale(p,p,p),b.leaves.computeBoundingBox(),b.leaves.computeBoundingSphere();let m=b.leaves.attributes.position,g=b.leaves.attributes.normal,v=b.leaves.boundingBox.getCenter(new R),y=new R,_=new Float32Array(m.count*3),w=b.leaves.boundingSphere.radius;for(let x=0;x<m.count;x++){y.fromBufferAttribute(m,x).sub(v);let M=UT(1,y.length()/(w*.8));y.y+=w*.22,y.normalize(),g.setXYZ(x,g.getX(x)*.45+y.x*.7,g.getY(x)*.45+y.y*.7,g.getZ(x)*.45+y.z*.7);let C=.3+.7*M**1.5;_[x*3]=_[x*3+1]=_[x*3+2]=C}b.leaves.setAttribute("color",new Nt(_,3));let S=new Float32Array(b.branches.attributes.position.count*3).fill(1);b.branches.setAttribute("color",new Nt(S,3))}}let c=zT(kT(new Jt({map:ns(n),alphaTest:.42,alphaToCoverage:!Ct,side:Tt,roughness:.8,color:s,vertexColors:!0,envMapIntensity:.75}),".05","uv.y")),h=c.onBeforeCompile;c.onBeforeCompile=(d,f)=>{h(d,f),d.fragmentShader=d.fragmentShader.replace("#include <normal_fragment_begin>",tt.normal_fragment_begin.replace("normal *= faceDirection;","").replace(/float faceDirection = [^;]+;/,"float faceDirection = 1.0;")).replace("vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;","vec3 totalSpecular = (reflectedLight.directSpecular + reflectedLight.indirectSpecular)*.10;").replace("#include <opaque_fragment>",`float back=pow(max(dot(normalize(-vViewPosition),normalize((viewMatrix*vec4(${ai.x},${ai.y},${ai.z},0.)).xyz)),0.),2.); outgoingLight+=diffuseColor.rgb*vec3(1.15,1.2,.42)*(back*.85+.10)*vColor.r;
#include <opaque_fragment>`)};let u=At({map:ns(t,!0,1),normalMap:ns(t+"_n",!1,1),roughness:.95,vertexColors:!0});return{near:o,far:l,lm:c,bm:u,high:r}}function Tb(i,e){let t=[ac("gran",1204,"tall","blad_gran",9215860,14.5),ac("aspen",422,"bjork","blad_asp",11123570,12.5,{leaves:{count:58,size:2},children:{0:14}}),ac("oak",311,"ek","blad_ek",10334316,11.5,{leaves:{count:40,size:2.1}}),ac("gran",77,"tall","blad_gran",8361072,14.5,{fat:.8}),ac("tall",913,"tall","blad_gran",9676156,14.5)],n=t.length,s=Mb(5),r=new en,a=Pn.trees.map(N=>{let H=N.z>170&&N.x<330?.62:.16,G=N.k===0?s()<H?4:s()<.5?3:0:N.k,K=s()*6.28;return r.position.set(N.x,N.y-.08,N.z),r.rotation.set(0,K,0),r.scale.set(N.s,N.s*(.92+s()*.2),N.s),r.updateMatrix(),{x:N.x,y:N.y,z:N.z,s:N.s,k:G,m:r.matrix.clone(),c:new De().setHSL(.17+(s()-.5)*.1,.1+s()*.22,.72+s()*.26)}});for(let N=0;N<6e4&&a.length<Pn.trees.length+(Ct?1500:3400);N++){let H=-900+s()*3500,G=-1500+s()*3e3;if(H>Nn-4&&H<Nn+mt+4&&G>In-4&&G<In+Zt+4)continue;let K=G>120||H>1790&&G>-120,oe=OT(Nn-H,H-Nn-mt,In-G,G-In-Zt);s()>(K?.9:.1)/(1+oe/260)||a.push({x:H,y:$e(H,G),z:G,s:1.05+s()*.55,k:s()<.72?s()<.3?4:s()<.5?0:3:1+(s()<.4),out:1,c:new De().setHSL(.2,.15,.8)})}for(let N=180;N<1760;N+=5+s()*9){let H=In-3-s()*17;s()<.8&&a.push({x:N,y:$e(N,H),z:H,s:.6+s()*.42,k:s()<.3?3:1+(s()<.5),out:1,c:new De().setHSL(.19,.15,.72+s()*.2)})}let o=256,l=512,c=n*2,h=N=>new qt(o*c,l,{generateMipmaps:!0,minFilter:Yn,anisotropy:4,colorSpace:N?Ot:Qi}),u=h(1),d=h(0),f=(N,H,G)=>new tn({side:Tt,uniforms:{map:{value:N.map},col:{value:N.color}},vertexShader:"attribute vec3 color; varying vec2 u; varying vec3 c,n; void main(){ u=uv; c=color; n=normalize((modelMatrix*vec4(normal,0.)).xyz); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D map; uniform vec3 col; varying vec2 u; varying vec3 c,n; void main(){ vec4 t=texture2D(map,u); ${H?"if(t.a<.33) discard;":""} ${G?"gl_FragColor=vec4(normalize(n)*.5+.5,1.);":`gl_FragColor=vec4(t.rgb*col*c,1.);
#include <colorspace_fragment>`} }`}),p=()=>{let N=new ji,H=new Zi(-3.9,3.9,15.3,-.3,.1,60);H.position.set(0,0,25);let G=e.shadowMap.autoUpdate,K=e.toneMapping,oe=e.getClearColor(new De),$=e.getClearAlpha();e.toneMapping=Ui,e.shadowMap.autoUpdate=!1,e.autoClear=!1;for(let[pe,q]of[[u,0],[d,1]])pe.scissorTest=!1,pe.viewport.set(0,0,o*c,l),e.setRenderTarget(pe),e.setClearColor(q?8421631:3951144,0),e.clear(),t.forEach((de,xe)=>{for(let me=0;me<2;me++){let ae=new St;ae.add(new je(de.near.branches,f(de.bm,0,q)),new je(de.near.leaves,f(de.lm,1,q))),ae.rotation.y=me*1.9,N.add(ae),pe.viewport.set((xe*2+me)*o,0,o,l),pe.scissor.set((xe*2+me)*o,0,o,l),pe.scissorTest=!0,e.setRenderTarget(pe),e.render(N,H),N.remove(ae),ae.children.forEach(Ae=>Ae.material.dispose())}});e.setRenderTarget(null),e.setClearColor(oe,$),e.autoClear=!0,e.toneMapping=K,e.shadowMap.autoUpdate=G,x()},b=new Ni(7.8,15.6,1,1).translate(0,7.5,0),m=new Fi;m.index=b.index,m.setAttribute("position",b.attributes.position),m.setAttribute("uv",b.attributes.uv);let g=new Float32Array(a.length*4),v=new Float32Array(a.length*4);a.forEach((N,H)=>{g.set([N.x,N.y-.1,N.z,N.s],H*4),v.set([N.c.r,N.c.g,N.c.b,N.k*2+(s()<.5?1:0)+(s()<.5?.5:0)],H*4)}),m.setAttribute("ps",new On(g,4)),m.setAttribute("cc",new On(v,4)),m.instanceCount=a.length;let y=new tn({fog:!0,side:Tt,alphaToCoverage:!Ct,uniforms:bs.merge([ye.fog,{map:{value:null},nmap:{value:null},r1:{value:90},sun:{value:ai.clone()}}]),vertexShader:`attribute vec4 ps,cc; varying vec2 vU; varying vec3 vC,vR,vF,vP; varying float vL,vFl; uniform float r1;
    #include <fog_pars_vertex>
    void main(){ vec3 d=cameraPosition-ps.xyz; float dd=length(d.xz); vec2 f=normalize(d.xz); vec3 rt=vec3(f.y,0.,-f.x); float k=floor(cc.w),fl=fract(cc.w)>.25?-1.:1.; vec3 up=normalize(vec3(-f.x*min(d.y/dd,1.)*.5,1.,-f.y*min(d.y/dd,1.)*.5)); vec3 p=ps.xyz+(rt*position.x+up*position.y)*ps.w; if(dd<r1) p=vec3(0.,-999.,0.); vU=vec2((clamp(uv.x*fl+(fl<0.?1.:0.),.004,.996)+k)/${c}.,uv.y); vC=cc.rgb; vL=position.y/15.; vR=rt*fl; vF=vec3(f.x,0.,f.y); vP=p; vFl=fl; vec4 mvPosition=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*mvPosition;
    #include <fog_vertex>
    }`,fragmentShader:`uniform sampler2D map,nmap; uniform vec3 sun; varying vec2 vU; varying vec3 vC,vR,vF,vP; varying float vL,vFl;
    #include <common>
    #include <fog_pars_fragment>
    void main(){ vec4 t=texture2D(map,vU); vec2 du=fwidth(vU*vec2(${o*c}.,${l}.)); float a=t.a*(1.+clamp(log2(max(du.x,du.y)),0.,6.)*.22);
    ${Ct?"if(a<.45) discard; a=1.;":"a=smoothstep(.42,.42+max(fwidth(a),.02),a); if(a<=0.) discard;"}
    vec3 c=t.rgb/max(t.a,.35)*vC; vec3 n=texture2D(nmap,vU).xyz*2.-1.; n=normalize(vR*n.x+vec3(0.,1.,0.)*n.y+vF*n.z); float nl=max(0.,dot(n,sun)*.86+.14); vec3 v=normalize(vP-cameraPosition); float bk=pow(max(dot(v,sun),0.),2.); vec3 L=vec3(1.,.90,.72)*1.42*nl+mix(vec3(.16,.19,.13),vec3(.40,.50,.62),n.y*.5+.5)*.80+vec3(1.15,1.2,.42)*(bk*.85+.10); gl_FragColor=vec4(c*L*mix(.55,1.,smoothstep(0.,.35,vL)),a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
    }`});y.uniforms.map.value=u.texture,y.uniforms.nmap.value=d.texture;let _=new je(m,y);_.frustumCulled=!1,i.add(_);let w=Ct?2048:4096,S=new qt(w,w/2,{generateMipmaps:!0,minFilter:Yn,format:mi});sn.shT.value=S.texture;let x=()=>{let N=a.filter(ae=>!ae.out),H=new Fi;H.index=b.index,H.setAttribute("position",b.attributes.position),H.setAttribute("uv",b.attributes.uv),H.setAttribute("q",new On(new Float32Array(N.flatMap(ae=>[ae.x,ae.z,ae.s,ae.k*2])),4)),H.instanceCount=N.length;let G=-ai.x/ai.y,K=-ai.z/ai.y,oe=dd(G,K),$=new tn({depthTest:!1,depthWrite:!1,transparent:!0,side:Tt,uniforms:{map:{value:u.texture}},vertexShader:`attribute vec4 q; varying vec2 u; void main(){ u=vec2((uv.x*.99+.005+q.w)/${c}.,uv.y); vec2 w=q.xy+(vec2(${(-K/oe).toFixed(4)},${(G/oe).toFixed(4)})*position.x+vec2(${G.toFixed(4)},${K.toFixed(4)})*position.y)*q.z; vec2 p=(w-vec2(${Nn}.,${In}.))/vec2(${mt}.,${Zt}.); gl_Position=vec4(p*2.-1.,0.,1.); }`,fragmentShader:"uniform sampler2D map; varying vec2 u; void main(){ float a=texture2D(map,u).a; gl_FragColor=vec4(0.,0.,0.,smoothstep(.12,.6,a)*.93); }"}),pe=new ji,q=new je(H,$);q.frustumCulled=!1,pe.add(q);let de=e.getClearColor(new De),xe=e.getClearAlpha(),me=e.shadowMap.autoUpdate;e.shadowMap.autoUpdate=!1,e.setClearColor(16777215,1),e.setRenderTarget(S),e.clear(),e.render(pe,new zs),e.setRenderTarget(null),e.setClearColor(de,xe),e.shadowMap.autoUpdate=me,$.dispose(),H.dispose()},M=[],C=new Map;a.forEach(N=>{if(N.out)return;let H=Math.floor(N.x/40)+","+Math.floor(N.z/40);(C.get(H)||C.set(H,[]).get(H)).push(N)});let E=Ct?12:44,P=Ct?80:420;t.forEach((N,H)=>{for(let[G,K,oe]of[["near",E,!0],["far",P,!Ct]])for(let[$,pe]of[[N[G].branches,N.bm],[N[G].leaves,N.lm]]){let q=new qr($,pe,K);q.count=0,q.frustumCulled=!1,q.castShadow=oe,q.userData.tree=1,q.receiveShadow=!1,q.setColorAt(0,new De(1,1,1)),i.add(q),M.push({im:q,i:H,w:G,cap:K})}});let I=1e9,D=1e9,F=Ct?16:42,O=Ct?45:150,V=new R;return{bake:p,K:t,stats:()=>t.map(N=>[N.near.leaves.index.count/3|0,N.near.branches.index.count/3|0,N.far.leaves.index.count/3|0,N.far.branches.index.count/3|0]),set range(N){F=N[0],O=N[1],I=1e9},update(N,H){if(V.copy(N.position),!H&&dd(V.x-I,V.z-D)<3)return;I=V.x,D=V.z;let G=[],K=Math.ceil(O/40),oe=Math.floor(I/40),$=Math.floor(D/40);for(let me=oe-K;me<=oe+K;me++)for(let ae=$-K;ae<=$+K;ae++)for(let Ae of C.get(me+","+ae)||[]){let ot=dd(Ae.x-I,Ae.z-D);ot<O&&G.push([ot,Ae])}G.sort((me,ae)=>me[0]-ae[0]);let pe=O,q=Array(n).fill(0),de=Array(n).fill(0),xe={};for(let[me,ae]of G){let Ae=me<F&&q[ae.k]<E?"near":"far",ot=Ae==="near"?q:de;if(Ae==="far"&&de[ae.k]>=P){pe=me;break}xe[Ae+ae.k+","+ot[ae.k]++]=ae}for(let me of M){let ae=me.w==="near"?q:de;me.im.count=ae[me.i];for(let Ae=0;Ae<ae[me.i];Ae++){let ot=xe[me.w+me.i+","+Ae];me.im.setMatrixAt(Ae,ot.m),me.im.setColorAt(Ae,ot.c)}me.im.instanceMatrix.needsUpdate=me.im.instanceColor.needsUpdate=!0,me.im.visible=me.im.count>0}y.uniforms.r1.value=pe}}}var Sb=(i,e,t)=>{let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new Ns(n);return s.colorSpace=Ot,s.wrapS=s.wrapT=Un,s.anisotropy=8,s};function Ab(i){let e=new St,t=At({color:15328472,roughness:.85}),n=At({color:2304043,roughness:.55,metalness:.3}),s=new Jt({color:1450538,roughness:.06,envMapIntensity:1.6}),r=At({map:ns("tra",!0,2),roughness:.8,color:13083514}),a=At({color:13223355,roughness:.9}),o=Sb(256,256,(P,I,D)=>{P.fillStyle="#8c3b26",P.fillRect(0,0,I,D);for(let F=0;F<8;F++)for(let O=0;O<9;O++){let V=P.createLinearGradient(O*32-F%2*16,0,O*32+32-F%2*16,0),N=Math.random()*18-9;V.addColorStop(0,`rgb(${110+N},${44+N*.5},28)`),V.addColorStop(.45,`rgb(${186+N},${84+N},52)`),V.addColorStop(1,`rgb(${96+N},${38+N*.5},24)`),P.fillStyle=V,P.fillRect(O*32-F%2*16,F*32,31,30)}}),l=(P,I,D,F,O,V,N,H,G=3)=>{let K=new St,oe=$e(P,I)-.15;if(K.position.set(P,oe,I),K.rotation.y=D,K.add(rt(new on(F,V+.6,O),N,0,V/2-.1,0)),G){let $=new si([[-O/2-.5,0],[O/2+.5,0],[0,G]].map(xe=>new se(...xe))),pe=rt(new ar(new si([[-O/2,0],[O/2,0],[0,G-.25]].map(xe=>new se(...xe))),{depth:F-.02,bevelEnabled:!1}).rotateY(pm/2).translate(-F/2,0,0),N,0,V+.2,0);K.add(pe);let q=dd(O/2+.6,G),de=Math.atan2(G,O/2+.6);for(let xe of[-1,1]){let me=new on(F+1.1,.16,q+.1),ae=me.attributes.uv;for(let ot=0;ot<ae.count;ot++)ae.setXY(ot,ae.getX(ot)*F/3,ae.getY(ot)*q/2.4);let Ae=rt(me,H,0,V+.22+G/2,xe*(O/4+.3));Ae.rotation.x=xe*de,K.add(Ae)}}else K.add(rt(new on(F+.8,.3,O+.8),H,0,V+.35,0));for(let $ of[-1,1])for(let pe=0,q=Math.floor(F/3.2);pe<q;pe++){let de=(pe+.5)*F/q-F/2;K.add(rt(new on(1.75,1.6,.1),t,de,1.75,$*(O/2+.01)),rt(new on(1.5,1.36,.14),s,de,1.75,$*(O/2+.015)),rt(new on(.06,1.36,.18),t,de,1.75,$*(O/2+.015)))}return e.add(K),K},c=At({map:o,roughness:.8}),h=At({color:3817798,roughness:.5,metalness:.5}),u=At({color:15722194,roughness:.9}),d=At({map:ns("tra",!0,1),color:7033922,roughness:.85}),f=l(696,81,.43,25,12,3.6,u,c,4.2);f.add(rt(new on(19,.18,5.2),r,0,.15,-8.6));for(let P=0;P<6;P++){let I=new St;I.add(rt(new Yt(.03,.03,2.5,10),n,0,1.25,0),rt(new Ml(1.5,.5,8,1,!0),At({color:16184038,side:Tt,roughness:.9}),0,2.45,0),rt(new Yt(.55,.55,.05,24),r,0,.74,0)),I.position.set(-7.5+P*3,.24,-8.6),f.add(I)}l(700,104,.43,10,7,2.6,u,c,2.4),l(631,78,1.42,74,9,3.4,d,h,0),l(205,311,.2,26,15,4.6,At({color:9147030,roughness:.6,metalness:.3}),h,2.2),l(228,292,.2,12,8,3.4,d,h,1.6),l(727,108,1.5,24,5,2.6,d,h,0);let p=(P,I,D,F,O)=>{let V=rt(new Zr(D.map(N=>new se(...N)),72),O,P,F,I);return e.add(V),V},b=$e(-28,689)-1;p(-28,689,[[7,0],[7,11],[8,13],[16,17],[29,23],[29.6,24],[29.6,27],[29,27.6],[28,27.7],[2,30],[0,30]],b,a);for(let P=0;P<24;P++){let I=P/24*2*pm,D=rt(new on(.5,3.2,.5),n,-28+FT(I)*29.7,b+25.5,689+NT(I)*29.7);D.rotation.y=-I,e.add(D)}let m=At({color:14473423,roughness:.85}),g=34;p(-238,-1330,[[9,0],[8,3],[7.6,30],[9,34],[14,40],[21,45.5],[23.6,49],[24,51],[23.8,53.5],[22,54.4],[9,55.6],[9,58],[0,58.4]],g,m);let v=p(-238,-1330,[[23.95,49.6],[24.35,50.2],[24.35,52.6],[23.9,53.2]],g,s),y=[["#d8ccb2","#bfb294"],["#c29a7c","#a8815f"],["#94594a","#7d4a3d"],["#dcd9d1","#bfbbb1"],["#8b948f","#757f79"]].map(([P,I])=>Sb(256,256,(F,O,V)=>{F.fillStyle=P,F.fillRect(0,0,O,V);for(let N=0;N<5e3;N++)F.fillStyle=Math.random()<.5?"rgba(0,0,0,.05)":"rgba(255,255,255,.06)",F.fillRect(Math.random()*O,Math.random()*V,3,2);F.fillStyle=I,F.fillRect(0,V-10,O,10);for(let N=0;N<4;N++){let H=N*64+14;F.fillStyle="#f4f2ec",F.fillRect(H-3,58,42,100),F.fillStyle="#1d2b35",F.fillRect(H,62,36,92);let G=F.createLinearGradient(0,62,0,154);G.addColorStop(0,"rgba(170,205,230,.75)"),G.addColorStop(1,"rgba(60,80,95,.2)"),F.fillStyle=G,F.fillRect(H,62,36,92),F.fillStyle="#f4f2ec",F.fillRect(H+17,62,3,92),N%2&&(F.fillStyle="#c9cdd0",F.fillRect(H-8,120,54,40),F.fillStyle="rgba(0,0,0,.25)",F.fillRect(H-8,160,54,8))}})),_=Mb(31),w=y.map(()=>[]),S=(P,I,D,F,O,V,N)=>{let H=new on(D,O*3,F),G=H.attributes.uv,K=H.attributes.normal;for(let $=0;$<G.count;$++){let pe=Math.abs(K.getX($))>.5,q=Math.abs(K.getY($))>.5;G.setXY($,q?.02:G.getX($)*(pe?F:D)/12,q?.02:G.getY($)*O)}H.rotateY(V),H.translate(P,$e(P,I)+O*1.5-.5,I),w[N].push(H);let oe=new on(D+.6,.4,F+.6).rotateY(V);if(oe.translate(P,$e(P,I)+O*3-.3,I),x.push(oe),D>18&&I>-345){for(let $=1;$<O;$++)for(let pe=0,q=Math.floor(D/6);pe<q;pe++)if((pe+N)%3<2){let de=(pe+.5)*D/q-D/2,xe=new on(3.4,.16,1.5).translate(de,$*3+.1,F/2+.75),me=new on(3.4,.95,.06).translate(de,$*3+.65,F/2+1.46);for(let[ae,Ae]of[[xe,M],[me,C]])ae.rotateY(V),ae.translate(P,$e(P,I)-.5,I),Ae.push(ae)}}},x=[],M=[],C=[];for(let P=0;P<4;P++)for(let I=330;I<1750;I+=46+_()*30){let D=-262-P*62-_()*16-(I>1350?30:0);S(I,D,24+_()*20,12,3+Math.floor(_()*4)+(_()<.1?4:0),(_()<.3?pm/2:0)+.05,Math.floor(_()*5))}for(let P=0;P<26;P++)S(-700+_()*2300,-640-_()*700,30+_()*26,13,4+Math.floor(_()*5),_()*3,Math.floor(_()*5));w.forEach((P,I)=>{if(P.length){let D=rt(Vu(P),At({map:y[I],roughness:.8}));D.castShadow=!1,e.add(D)}});let E=rt(Vu(x),h);E.castShadow=!1,e.add(E);for(let[P,I]of[[M,a],[C,At({color:7307142,roughness:.25,metalness:.2})]])if(P.length){let D=rt(Vu(P),I);D.castShadow=!1,e.add(D)}return i.add(e),e}var{sqrt:xm,sin:Ws,cos:ws,hypot:wi,min:qs,max:ua,abs:GT,exp:JR,PI:bm,pow:Rb}=Math,rn=.02135,mm=.054,Eo=1/120,ha=9.81,fd=.0187,Pt=[{id:"D",n:"Driver",s:"Dr",d:232,a:12,r:2600,l:1.14,t:"wood"},{id:"3W",n:"Tr\xE4 3",s:"3T",d:212,a:12.5,r:3500,l:1.09,t:"wood"},{id:"5W",n:"Tr\xE4 5",s:"5T",d:197,a:14,r:4200,l:1.06,t:"wood"},{id:"4H",n:"Hybrid 4",s:"4H",d:184,a:14.5,r:4600,l:1.01,t:"hybrid"},{id:"4I",n:"J\xE4rn 4",s:"4",d:174,a:14.5,r:4900,l:.98,t:"iron"},{id:"5I",n:"J\xE4rn 5",s:"5",d:164,a:15.5,r:5400,l:.965,t:"iron"},{id:"6I",n:"J\xE4rn 6",s:"6",d:154,a:17,r:6100,l:.95,t:"iron"},{id:"7I",n:"J\xE4rn 7",s:"7",d:143,a:19,r:6900,l:.94,t:"iron"},{id:"8I",n:"J\xE4rn 8",s:"8",d:132,a:21.5,r:7700,l:.925,t:"iron"},{id:"9I",n:"J\xE4rn 9",s:"9",d:121,a:24,r:8400,l:.915,t:"iron"},{id:"PW",n:"Pitching wedge",s:"PW",d:109,a:27,r:8900,l:.905,t:"wedge"},{id:"GW",n:"Gapwedge 52\xB0",s:"52",d:96,a:30,r:9300,l:.9,t:"wedge"},{id:"SW",n:"Sandwedge 56\xB0",s:"56",d:82,a:33.5,r:9700,l:.895,t:"wedge"},{id:"LW",n:"Lobbwedge 60\xB0",s:"60",d:67,a:38,r:9900,l:.89,t:"wedge"},{id:"P",n:"Putter",s:"P",d:30,a:0,r:0,l:.88,t:"putter"}],lc=[{n:"Full sving",k:1,a:1,r:1},{n:"L\xE5g punch",k:.78,a:.55,r:.75},{n:"Chipp",k:.32,a:.92,r:.75},{n:"Flopp",k:.42,a:1.42,r:1.05}],Ro={0:[.2,.5,.5],1:[.22,.55,.42],2:[.14,.7,.75],3:[.25,.6,.2],4:[.27,.5,.053],5:[.05,.9,1.4],6:[.1,.6,1],7:[.5,.4,.13],8:[.25,.58,.19],9:[.68,.3,.05]},gr={0:[.8,1.5,.6],1:[.88,1.5,.62],2:[.7,2.4,.4],3:[1,1,1],4:[1,1,1],5:[.8,1.7,.8],6:[.6,2,.5],7:[.93,1.4,.8],8:[1,.9,1],9:[.95,1.3,.9]},pd=i=>()=>{i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296};function md(i,e,t){return{x:i,y:t??$e(i,e)+rn,z:e,vx:0,vy:0,vz:0,wx:0,wy:0,wz:0,st:"rest",t:0,bn:0,ev:[],dry:[i,e],carry:0,sx:i,sz:e}}function vm(i,e){let t=ws(e.a),n=ws(e.dir),s=Ws(e.dir),r=e.rpm*bm/30;i.vx=e.sp*t*n,i.vz=e.sp*t*s,i.vy=e.sp*Ws(e.a);let a=-s,o=n;return i.wx=r*ws(e.tilt)*a,i.wz=r*ws(e.tilt)*o,i.wy=-r*Ws(e.tilt),i.st=e.a>.02?"air":"roll",i.t=0,i.bn=0,i.sx=i.x,i.sz=i.z,i.carry=0,i.dry=[i.x,i.z],i.r=pd(e.seed|0),i.hit=null,i.putt=!e.rpm,i.st==="roll"&&(i.vy=0),i}var Cb=(i,e,t)=>{let n=ua(0,i.y-(i.gy??0)),s=qs(1,.45+n*.03),r=i.vx-t[0]*s,a=i.vz-t[1]*s,o=i.vy,l=wi(r,o,a)||1e-6,c=wi(i.wx,i.wy,i.wz),h=qs(.6,c*rn/l),u=.205+.28*h,d=h>.001?qs(.34,.5*Rb(h,.42)):0,f=-fd*u*l*r,p=-ha-fd*u*l*o,b=-fd*u*l*a;if(c>1){let g=fd*d*l/c;f+=g*(i.wy*a-i.wz*o),p+=g*(i.wz*r-i.wx*a),b+=g*(i.wx*o-i.wy*r)}i.vx+=f*e,i.vy+=p*e,i.vz+=b*e;let m=1-e/24;i.wx*=m,i.wy*=m,i.wz*=m};function _m(i,e,t){let n=Eo;if(i.t+=n,i.t>60)return Ao(i,"rest");if(i.st==="air"){let s=i.x,r=i.z;i.gy=$e(i.x,i.z),Cb(i,n,e),i.x+=i.vx*n,i.y+=i.vy*n,i.z+=i.vz*n;let a=$e(i.x,i.z);if(Eb(i),t&&HT(i,t,s,r),i.y-rn<=a){let o=nn(i.x,i.z);if(o===6){let l=om(i.x,i.z);if(!l||i.y<=l.y+.05)return gm(i)}else VT(i,a,o)}else{let o=i.y<40&&nn(i.x,i.z)===6&&om(i.x,i.z);if(o&&i.y<o.y)return gm(i);nn(i.x,i.z)!==6&&!pr(i.x,i.z)&&(i.dry=[i.x,i.z])}if(i.x<-128||i.x>1758||i.z<-228||i.z>698)return Ao(i,"out")}else{let s=nn(i.x,i.z);if(s===6)return gm(i);pr(i.x,i.z)||(i.dry=[i.x,i.z]);let r=Ro[s],[a,o]=$u(i.x,i.z),l=wi(i.vx,i.vz),c=i.vx+i.wz*rn,h=i.vz-i.wx*rn,u=wi(c,h),d=-ha*a*5/7,f=-ha*o*5/7;if(u>.06&&!i.putt){let w=r[1]*.55*ha,S=qs(w*n,u*2/7)/u;i.vx-=c*S,i.vz-=h*S;let x=S*2.5/rn;i.wz-=c*x,i.wx+=h*x}else i.wz=-i.vx/rn,i.wx=i.vz/rn;i.wy*=.985;let p=r[2]*ha*(l>1.2,1),b=l;l>1e-5&&(d-=p*i.vx/l,f-=p*i.vz/l);let m=ha*5/7*wi(a,o);if(l<.035&&u<.3&&m<p*1.02)return Ao(i,pr(i.x,i.z)?"out":"rest");let g=i.vx+d*n,v=i.vz+f*n;if(l<.1&&m<p&&g*i.vx+v*i.vz<=0&&u<.3)return i.vx=i.vz=0,Ao(i,pr(i.x,i.z)?"out":"rest");i.vx=g,i.vz=v;let y=$e(i.x,i.z);i.x+=i.vx*n,i.z+=i.vz*n;let _=$e(i.x,i.z);if(b=wi(i.vx,i.vz),i.y=_+rn,b>3.2){let w=(_-y)/n;i.lv!==void 0&&i.lv-w>1.1&&(i.st="air",i.vy=i.lv,i.y+=.004),i.lv=w}else i.lv=void 0;if(Eb(i,1),t){let w=i.x-t.x,S=i.z-t.z,x=wi(w,S);if(x<mm){let M=1.55-.7*(x/mm);if(b<M)return Ao(i,"hole");if(!i.lip){i.lip=1,i.ev.push(["lip",i.x,i.y,i.z]);let C=x/mm,E=w*i.vz-S*i.vx>0?1:-1,P=E*C*.75,I=ws(P),D=Ws(P),F=.62;[i.vx,i.vz]=[(i.vx*I-i.vz*D)*F,(i.vx*D+i.vz*I)*F]}}else x>.15&&(i.lip=0)}}return null}var Ao=(i,e)=>(i.st="rest",i.vx=i.vy=i.vz=i.wx=i.wy=i.wz=0,i.end=e),gm=i=>(i.ev.push(["splash",i.x,i.y,i.z]),Ao(i,"water"));function VT(i,e,t){let[n,s]=$u(i.x,i.z,.6),r=1/xm(1+n*n+s*s),a=-n*r,o=r,l=-s*r;i.y=e+rn;let c=i.vx*a+i.vy*o+i.vz*l;if(c>0)return;let h=Ro[t];i.bn++,i.bn===1&&(i.carry=wi(i.x-i.sx,i.z-i.sz),i.land=[i.x,i.z]),i.ev.push(["bounce",i.x,i.y,i.z,t,-c]);let u=h[0]*(1-qs(.45,-c*.016));t===5&&-c>3&&(i.vx*=.12,i.vz*=.12,u=.02,i.wx*=.1,i.wz*=.1);let d=-(1+u)*c;i.vx+=d*a,i.vy+=d*o,i.vz+=d*l;let f=i.vx-rn*(i.wy*l-i.wz*o),p=i.vy-rn*(i.wz*a-i.wx*l),b=i.vz-rn*(i.wx*o-i.wy*a),m=f*a+p*o+b*l,g=f-m*a,v=p-m*o,y=b-m*l,_=wi(g,v,y);if(_>1e-4){let w=qs(h[1]*d,_*2/7)/_,S=-g*w,x=-v*w,M=-y*w;i.vx+=S,i.vy+=x,i.vz+=M;let C=-2.5/rn;i.wx+=C*(o*M-l*x),i.wy+=C*(l*S-a*M),i.wz+=C*(a*x-o*S)}if((t===3||t===8)&&(i.vx*=.84,i.vz*=.84),t===1||t===2){let w=t===1?.72:.45;i.vx*=w,i.vz*=w}c=i.vx*a+i.vy*o+i.vz*l,c<.42&&(i.st="roll",i.vx-=c*a,i.vz-=c*l,i.vy=0,i.lv=void 0)}function Eb(i,e){qx(i.x,i.z,t=>{let n=i.x-t.x,s=i.z-t.z,r=wi(n,s),a=i.y-t.y,o=(t.k?12:14.5)*t.s,l=.2*t.s;if(a>o||a<-1)return;if(r<l+rn&&(!t.k||a<o*.7)){let h=n/r,u=s/r,d=i.vx*h+i.vz*u;d<0&&(i.vx-=1.45*d*h,i.vz-=1.45*d*u,i.vx*=.7,i.vz*=.7,i.wx*=.3,i.wy*=.3,i.wz*=.3,i.x=t.x+h*(l+rn),i.z=t.z+u*(l+rn),i.ev.push(["wood",i.x,i.y,i.z]));return}if(e)return;let c=t.k?3.3*t.s*xm(ua(0,1-Rb((a-o*.64)/(o*.38),2))):a>o*.14?2.7*t.s*(1-(a-o*.14)/(o*.86)):0;if(r<c){let h=wi(i.vx,i.vy,i.vz),u=.055*h*Eo*(1+1.6*(1-r/c))*12;if(i.r&&i.r()<u){let d=.25+i.r()*.5;i.vx=i.vx*d+(i.r()-.5)*h*.16,i.vy=i.vy*d*.8+(i.r()-.5)*h*.1,i.vz=i.vz*d+(i.r()-.5)*h*.16,i.wx*=.4,i.wy*=.4,i.wz*=.4,i.ev.push(["leaf",i.x,i.y,i.z])}}})}function HT(i,e,t,n){let s=i.y-e.y;if(s<0||s>2.15||i.pin)return;let r=i.x-t,a=i.z-n,o=r*r+a*a||1e-9,l=ua(0,qs(1,((e.x-t)*r+(e.z-n)*a)/o));if(wi(t+r*l-e.x,n+a*l-e.z)<rn+.012){i.pin=1,i.x=t+r*l,i.z=n+a*l,i.ev.push(["pin",i.x,i.y,i.z]);let h=.16+i.r()*.12,u=(i.r()-.5)*2.4,d=-h,f=i.vx*d,p=i.vz*d;i.vx=f*ws(u)-p*Ws(u),i.vz=f*Ws(u)+p*ws(u),i.vy*=.4,i.wx*=.2,i.wy*=.2,i.wz*=.2}}var Pb=(i,e,t,n=0)=>{let s={x:0,y:0,z:0,vx:0,vy:0,vz:0,gy:0},r=t*bm/30;s.vx=i*ws(e),s.vy=i*Ws(e),s.wx=0,s.wz=r*ws(n),s.wy=-r*Ws(n);let a=0;for(let o=0;o<1600&&(Cb(s,1/60,[0,0]),s.x+=s.vx/60,s.y+=s.vy/60,s.z+=s.vz/60,a=ua(a,s.y),!(s.y<0&&s.vy<0));o++);return[s.x,s.z,a]},oc=new Map;function WT(i,e,t){let n=i.toFixed(1)+"|"+e.toFixed(3)+"|"+(t|0);if(oc.has(n))return oc.get(n);let s=1,r=95;for(let a=0;a<17;a++){let o=(s+r)/2;Pb(o,e,t)[0]<i?s=o:r=o}return oc.size>4e3&&oc.clear(),oc.set(n,r),r}var gd=(i,e=0)=>Pt[i].d*lc[e].k;function da(i){let e=Pt[i.club],t=gr[i.lie]||gr[3],n=pd((i.seed|0)^20907);if(e.t==="putter")return{sp:xm(2*Ro[4][2]*ha*ua(.02,i.power*i.max)),a:0,dir:i.dir+(i.miss||0)*.035,rpm:0,tilt:0,seed:i.seed};let s=lc[i.type||0],r=i.lie===5&&e.t!=="wedge"?.72:1,a=e.t==="wood"&&i.lie!==8&&i.lie!==3?.85:1,o=i.miss||0,l=ua(1.2,e.d*s.k*i.power*t[0]*r*a*(1-GT(o)*.13)),c=i.hi||0,h=qs(1.05,e.a*bm/180*s.a*(1+c*.26)),u=ua(600,e.r*s.r*t[2]*(1+(i.spin||0)*.42+c*.12)*(.55+.45*qs(1,i.power))),d=i.shape||0,f=d*.27,p=WT(l,h,u),b=Pb(p,h,u,f),m=Math.atan2(b[1],b[0]),g=(t[1]-.9)*.012,v=i.exact?0:1;return{sp:p*(1+v*(n()-.5)*t[1]*.012),a:h+v*(n()-.5)*.012*t[1],dir:i.dir-m+o*.045+v*(n()-.5)*g*2,rpm:u,tilt:f+o*.11,seed:i.seed}}function Co(i,e,t,n,s,r,a=9e3){let o=vm(md(i,e),t),l=null,c=0;for(;c<a&&!l;c++)l=_m(o,n,s),r&&c%6===0&&r.push(o.x,o.y,o.z);return o.end=l||"rest",o.time=c*Eo,o}function ym(i,e){let[t,n]=i.dry,s=Math.atan2(i.sz-n,i.sx-t);for(let r=0;r<40;r++){let a=t+ws(s)*(1.5+r*.8),o=n+Ws(s)*(1.5+r*.8),l=nn(a,o),[c,h]=$u(a,o);if(l!==6&&l!==4&&l!==5&&!pr(a,o)&&wi(c,h)<.3)return[a,o]}return[i.sx,i.sz]}var{hypot:Po,atan2:Io,min:fa,max:pa,abs:Sm,sqrt:Ib}=Math;function xd(i,e,t,n,s=nn(e,t)){let r=Po(n[0]-e,n[1]-t),a=gr[s][0];if(s===4||r<14&&s===3&&r<9)return{club:14,type:0,power:1,aim:[...n],d:r};if(r<36){let f=s===5||r<18?12:11,p=s===5?3:2,b=r*(s===5?.88:s===3||s===8?.66:.84),m=gd(f,p)*a;return b>m?{club:13,type:0,power:fa(1,r*.9/(Pt[13].d*a)),aim:[...n],d:r}:{club:f,type:p,power:b/m,aim:[...n],d:r}}let o=s===8?0:s===3?1:s===5?8:4,l=Pt[o].d*a,c=Bi[i],h=[...n],u=r;if(r>l*1.02){let[f]=Qu(i,e,t),p=null;for(let b=l*.55;b<=l*1;b+=7)for(let m of[0,-9,9,-18,18]){let g=vo(i,f+b*1.02),v=vo(i,f+b*1.02+6),y=Io(v[1]-g[1],v[0]-g[0])+1.571,_=g[0]+Math.cos(y)*m,w=g[1]+Math.sin(y)*m,S=Po(_-e,w-t);if(S>l*1.03)continue;let x=-Po(n[0]-_,n[1]-w)*.55-Sm(m)*.2;for(let[M,C]of[[0,0],[9,0],[-9,0],[0,9],[0,-9],[15,15],[-15,15],[15,-15],[-15,-15]]){let E=nn(_+M,w+C);x+=(M||C?1:2.2)*(E===3?6:E===1?0:E===6?-26:E===5?-9:pr(_+M,w+C)?-30:-5)}(!p||x>p[0])&&(p=[x,_,w,S])}p&&(h=[p[1],p[2]],u=p[3])}let d=13;for(let f=13;f>=o&&!(!(s===5&&f<10&&u<100)&&(d=f,Pt[f].d*a>=u*.97));f--);return{club:d,type:0,power:fa(1,u/(Pt[d].d*a)),aim:h,d:r}}function Lb(i,e,t,n,s){if(i.club===14||i.d>190||i.aim[0]!==s[0])return i;let r=nn(t,n),a=Io(s[1]-n,s[0]-t),o={x:s[0],z:s[1],y:$e(...s)},l=i.power,c=[1e9,l];for(let h=0;h<7;h++){let u=Co(t,n,da({club:i.club,type:i.type,power:l,shape:0,dir:a,lie:r,seed:1,exact:1}),[0,0],null,null,5e3),d=(u.x-t)*Math.cos(a)+(u.z-n)*Math.sin(a),f=Sm(d-i.d)+(u.end==="water"?40:0);if(f<c[0]&&(c=[f,l]),f<.4)break;l=pa(.05,fa(1,l*pa(.72,fa(1.3,1+(i.d-d)/i.d*.7))))}return{...i,power:c[0]<i.d*.3?c[1]:i.power}}function qT(i,e,t,n=0,s=Math.random){let r=Po(t.x-i,t.z-e),a=Io(t.z-e,t.x-i),o=null,l=$e(t.x,t.z)-$e(i,e),c=pa(.1,r+l*13+.35),h=(m,g)=>{let v={sp:Ib(2*Ro[4][2]*9.81*pa(.05,m)),a:0,dir:a+g,rpm:0,tilt:0,seed:1},y=Co(i,e,v,[0,0],t,null,2600),_=y.end==="hole"?-1+Sm(m-c)*.05:Po(y.x-t.x,y.z-t.z);return(!o||_<o[0])&&(o=[_,m,g]),_};for(let m of[.85,1,1.18])for(let g of[-.24,-.12,0,.12,.24])h(c*m,g);let u=.06,d=.1;for(let m=0;m<6;m++){let[,g,v]=o;for(let[y,_]of[[1,0],[-1,0],[0,1],[0,-1]])h(g*(1+y*d),v+_*u);u*=.55,d*=.6}let[,f,p]=o,b=()=>(s()+s()+s()-1.5)/.85;return{len:f*(1+b()*n*.9),da:p+b()*n*.22}}function Db(i,e,t,n,s,r,a){let o=i.bot||2,l=pd(a),c=()=>(l()+l()+l()-1.5)/.85,h=[0,.26,.13,.05][o],u=nn(t,n),d=xd(e,t,n,s,u),f={x:s[0],z:s[1],y:$e(...s)};if(d.club===14){let g=qT(t,n,f,h,l);return{club:14,s:{sp:Ib(2*Ro[4][2]*9.81*pa(.05,g.len)),a:0,dir:Io(f.z-n,f.x-t)+g.da,rpm:0,tilt:0,seed:a}}}let p=Io(d.aim[1]-n,d.aim[0]-t),b=d.power,m;for(let g=0;g<4;g++){m={club:d.club,type:d.type,power:fa(1.04,b),shape:0,dir:p,lie:u,seed:a,exact:1};let v=Co(t,n,da(m),r,f,null,4e3),y=d.d<200&&d.aim[0]===s[0]?v.x:v.land?.[0]??v.x,_=d.d<200&&d.aim[0]===s[0]?v.z:v.land?.[1]??v.z;if(v.end==="hole")break;let w=Po(d.aim[0]-t,d.aim[1]-n),S=((y-t)*(d.aim[0]-t)+(_-n)*(d.aim[1]-n))/w,x=((y-t)*(d.aim[1]-n)-(_-n)*(d.aim[0]-t))/w;if(v.hit||S<w*.4)break;b*=pa(.7,fa(1.3,1+(w-S)/w*.8)),p+=Io(x,w)*.85}return m.power=fa(1.04,pa(.03,b*(1+c()*h*.9))),m.dir=p+c()*h*.42,m.shape=c()*h*2.5,m.miss=c()*h*2.4,delete m.exact,{club:d.club,s:da(m)}}var Et=(i=0,e=0,t=0)=>new R(i,e,t),$n=()=>new wt,Lo=Jn.clamp,Tm=null;function Ob(i){Tm={};for(let e in i){let t=i[e],n=[];for(let s in t.t){let[r,a]=s.split("|"),o=t.t[s],l=a==="q"?4:3,c=o.length/l,h=Array.from({length:c},(d,f)=>f/t.fps),u=r.replace(/ /g,"_");n.push(a==="q"?new Ji(u+".quaternion",h,o):new ps(u+".position",h,o))}Tm[e]=new ks(e,(t.n-1)/t.fps,n)}}var Qn=Et(),Mm=Et(),Nb=Et(),Do=Et(),bd=Et(),xr=$n(),Xs=$n(),oi=$n(),Fb=new Ge,Ub=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n));function Am(i,e,t=$n()){return Qn.copy(i).normalize(),Mm.copy(e).addScaledVector(Qn,-e.dot(Qn)).normalize(),Nb.crossVectors(Qn,Mm),Fb.makeBasis(Qn,Mm,Nb),t.setFromRotationMatrix(Fb)}var cc={rest:[[.1,.25,.15,0],[.18,.3,.2,0],[.22,.35,.22,0],[.26,.4,.24,0],[.3,.42,.26,0]],pinch:[[.35,.3,.35,.25],[.75,.85,.35,0],[.72,.8,.4,0],[.8,.95,.5,0],[.9,1.1,.6,0]],open:[[-.1,.05,.05,-.1],[.05,.12,.1,0],[.05,.1,.1,0],[.1,.16,.1,0],[.14,.2,.14,0]],gun:[[.25,.5,.45,.1],[.25,.95,.5,0],[.95,1.35,.8,0],[1,1.35,.8,0],[1.05,1.35,.8,0]],trig:[[.25,.5,.45,.1],[.4,1.3,.7,0],[.95,1.35,.8,0],[1,1.35,.8,0],[1.05,1.35,.8,0]]},wm=["idle1","idle2","idle3","wait","look"],XT={m:1.214/1.2,f:1.456/1.2},vd=class{constructor(e,t){this.root=new St,this.body=Hu(e),this.root.add(this.body),this.g=t[0],this.char=t,this.b={},this.body.traverse(n=>{n.name.startsWith("Bip01")&&(this.b[n.name.replace("Bip01_","").replace("Bip01","root")]=n)}),this.mixer=new Ol(this.body),this.act={},this.cur=null,this.finger={};for(let n in this.b)/Finger/.test(n)&&(this.finger[n]=this.b[n].quaternion.clone());this.lids=["LEyeBlinkTop","REyeBlinkTop"].map(n=>this.b[n]).filter(Boolean).map(n=>({o:n,q:n.quaternion.clone()})),this.mod=["Spine","Neck","Head","L_UpperArm","L_Forearm","L_Hand","R_UpperArm","R_Forearm","R_Hand","Spine1","Spine2","Pelvis","L_Thigh","L_Calf","L_Foot","R_Thigh","R_Calf","R_Foot","L_Clavicle","R_Clavicle"].filter(n=>this.b[n]).map(n=>({o:this.b[n],q:this.b[n].quaternion.clone()})),this.base="idle1",this.idle(wm[Math.random()*3|0],0),this.mixer.setTime(Math.random()*10),this.look=Et(0,1.6,9),this.lookNow=this.look.clone(),this.t=Math.random()*9,this.blinkAt=1+Math.random()*4,this.lookW=1,this.hands={L:this.mkHand(),R:this.mkHand()},this.fing={L:cc.rest.map(n=>[...n]),R:cc.rest.map(n=>[...n])},this.grip={L:"rest",R:"rest"},this.curl("L",1),this.curl("R",1),this.pos=Et(),this.ry=0,this.goal=null,this.speed=0}mkHand(){return{p:Et(),x:Et(0,0,1),n:Et(0,-1,0),pole:Et(0,-1,0),on:!1,w:0,k:14,cp:Et(),cx:Et(0,0,1),cn:Et(0,-1,0)}}action(e){return e=this.g+"_"+e,this.act[e]??=this.mixer.clipAction(Tm[e])}idle(e,t=.5){let n=this.action(e);this.next=n.getClip().duration*2,n!==this.cur&&(n.reset().setLoop(Iu).fadeIn(t).play(),this.cur?.fadeOut(t),this.cur=n,this.name=e)}once(e,t){let n=this.action(e);n.reset(),n.setLoop(t?Jl:Pu),n.clampWhenFinished=!0,n.fadeIn(.3).play(),this.cur!==n&&this.cur?.fadeOut(.3),this.cur=n,this.name=e,this.next=t?6:n.getClip().duration-.3}place(e,t){this.pos.copy(e),this.ry=t,this.goal=null,this.speed=0,this.apply()}walk(e,t){if(!this.rag){if(this.pos.distanceTo(e)<.04){this.goal=null,this.to=t;return}this.goal=e.clone(),this.to=t}}apply(){this.root.position.copy(this.pos),this.root.rotation.y=this.ry}move(e){let t=(n,s)=>{let r=(n-this.ry)%(Math.PI*2);return r>Math.PI&&(r-=Math.PI*2),r<-Math.PI&&(r+=Math.PI*2),this.ry+=r*(1-Math.exp(-s*e)),Math.abs(r)};if(this.goal){Qn.copy(this.goal).sub(this.pos).setY(0);let n=Qn.length(),s=Math.min(1.35,Math.sqrt(2*1.9*n)+.12);this.speed=Ub(this.speed,s,6,e);let r=t(Math.atan2(Qn.x,Qn.z),8),a=Math.min(n,this.speed*e*(r>1.2?.35:1));this.pos.addScaledVector(Qn.normalize(),a),this.name!=="walk"&&(this.idle("walk",.22),this.cur.setLoop(Jl)),this.cur.timeScale=Lo(this.speed/XT[this.g],.5,1.5),n<.03&&(this.goal=null,this.speed=0)}else this.name==="walk"&&(this.cur.timeScale=1,this.idle(this.base,.3)),this.to!=null&&t(this.to,6);this.apply()}curl(e,t){let n=new Sn,s=cc[this.grip[e]],r=this.fing[e],a=1-Math.exp(-16*t);for(let o=0;o<5;o++){for(let l=0;l<4;l++)r[o][l]+=(s[o][l]-r[o][l])*a;["","1","2"].forEach((l,c)=>{let h=`${e}_Finger${o}${l}`,u=this.finger[h];u&&this.b[h].quaternion.copy(u).multiply(xr.setFromEuler(n.set(0,c?0:r[o][3]*(e==="R"?1:-1),r[o][c])))})}}update(e){if(this.rag){this.rag.step(e);for(let h of this.lids)h.o.quaternion.copy(h.q).multiply(xr.setFromAxisAngle(Qn.set(0,0,1),-.42));return}this.t+=e,this.move(e);for(let h of this.mod)h.o.quaternion.copy(h.q);this.mixer.update(e);for(let h of this.mod)h.q.copy(h.o.quaternion);!this.goal&&(this.next-=e)<0&&this.idle(this.calm?this.base:wm[Math.random()*wm.length|0],.7),this.lookNow.lerp(this.look,1-Math.exp(-5*e)),this.root.updateWorldMatrix(!0,!0),this.b.Head.getWorldPosition(bd),this.root.getWorldQuaternion(Xs).invert(),Do.copy(this.lookNow).sub(bd).applyQuaternion(Xs);let t=Lo(Math.atan2(Do.x,Do.z),-1.35,1.35),n=Lo(Math.atan2(Do.y,Math.hypot(Do.x,Do.z)),-.6,.35),s=this.root.getWorldQuaternion($n()),r=Et(0,1,0),a=this.b.Spine1;this.setWorld(a,$n().setFromAxisAngle(r,t*.16).multiply(a.getWorldQuaternion($n()))),this.leanA&&this.setWorld(this.b.Spine,$n().setFromAxisAngle(Et(1,0,0).applyQuaternion(s),this.leanA).multiply(this.b.Spine.getWorldQuaternion($n()))),this.b.Head.getWorldQuaternion(xr),this.root.getWorldQuaternion(Xs).invert(),Qn.set(0,1,0).applyQuaternion(xr).applyQuaternion(Xs);let o=Math.atan2(Qn.x,Qn.z),l=Math.asin(Lo(Qn.y,-1,1));this.turnHead((t-o*.93)*this.lookW,(n-l)*.85*this.lookW),this.blinkAt-=e;let c=this.blinkAt<0?Math.sin(Math.min(1,-this.blinkAt/.16)*Math.PI):0;this.blinkAt<-.16&&(this.blinkAt=1.8+Math.random()*4);for(let h of this.lids)h.o.quaternion.copy(h.q).multiply(xr.setFromAxisAngle(Qn.set(0,0,1),-c*.5));this.onPose?.(this);for(let h of"LR"){let u=this.hands[h];if(u.w=Ub(u.w,u.on?1:0,u.on?11:6,e),this.curl(h,e),u.w<.01){this.wrist(h,u.cp),u.cx.set(1,0,0).applyQuaternion(this.b[h+"_Hand"].getWorldQuaternion(oi)),u.cn.set(0,1,0).applyQuaternion(oi);continue}let d=u.snap?1:1-Math.exp(-u.k*e);u.snap=!1,u.cp.lerp(u.p,d),u.cx.lerp(u.x,d).normalize(),u.cn.lerp(u.n,d).normalize(),this.arm(h,u.cp,u.cx,u.cn,u.pole,u.w)}}turnHead(e,t){this.root.getWorldQuaternion(Xs);let n=Et(0,1,0).applyQuaternion(Xs),s=Et(1,0,0).applyQuaternion(Xs);for(let[h,u]of[["Neck",.4],["Head",.6]]){let d=this.b[h];d.getWorldQuaternion(oi),xr.setFromAxisAngle(n,e*u).multiply($n().setFromAxisAngle(s,-t*u)),oi.premultiply(xr),this.setWorld(d,oi)}let r=this.b.Head;r.getWorldQuaternion(oi);let a=Et(0,1,0).applyQuaternion(oi),o=Et(1,0,0).applyQuaternion(oi),l=Et().crossVectors(n,a).normalize(),c=Math.asin(Lo(o.dot(l),-1,1));oi.premultiply(xr.setFromAxisAngle(a,c*.75)),this.setWorld(r,oi)}setWorld(e,t){e.parent.getWorldQuaternion(Xs).invert(),e.quaternion.copy(Xs.multiply(t)),e.updateMatrixWorld(!0)}wrist(e,t=Et()){return this.b[e+"_Hand"].getWorldPosition(t)}shoulder(e,t=Et()){return this.b[e+"_UpperArm"].getWorldPosition(t)}inHand(e,t,n,s=0,r=Et()){let a=this.b[e+"_Hand"];return a.getWorldQuaternion(oi),r.set(t,n,s).applyQuaternion(oi).add(a.getWorldPosition(bd))}eye(e=Et()){let t=this.b.Head;return t.getWorldQuaternion(oi),e.set(.075,.1,0).applyQuaternion(oi).add(t.getWorldPosition(bd))}arm(e,t,n,s,r,a){let o=this.b[e+"_UpperArm"],l=this.b[e+"_Forearm"],c=this.b[e+"_Hand"],h=t.clone(),u=r.clone(),d=o.getWorldPosition(Et()),f=l.getWorldPosition(Et()),p=c.getWorldPosition(Et());h.lerp(p,1-a);let b=d.distanceTo(f),m=f.distanceTo(p),g=h.clone().sub(d),v=Math.min(g.length(),(b+m)*.995);g.normalize();let y=Lo((b*b+v*v-m*m)/(2*b*v),-1,1),_=u.addScaledVector(g,-u.dot(g)).normalize(),w=d.clone().addScaledVector(g,b*y).addScaledVector(_,b*Math.sqrt(Math.max(0,1-y*y))),S=d.clone().addScaledVector(g,v);a<1&&w.lerp(f,1-a);let x=(D,F,O)=>{let V=D.getWorldPosition(Et()),N=$n().setFromUnitVectors(F.clone().sub(V).normalize(),O.clone().sub(V).normalize());this.setWorld(D,N.multiply(D.getWorldQuaternion($n())))};x(o,f,w),x(l,c.getWorldPosition(Et()),S);let M=Am(n,s),C=Et(1,0,0).applyQuaternion(l.getWorldQuaternion(oi)).normalize(),E=Et(0,0,1).applyQuaternion(c.getWorldQuaternion($n())),P=Et(0,0,1).applyQuaternion(M);E.addScaledVector(C,-E.dot(C)).normalize(),P.addScaledVector(C,-P.dot(C)).normalize();let I=Math.atan2(Et().crossVectors(E,P).dot(C),E.dot(P));this.setWorld(l,$n().setFromAxisAngle(C,I*.55*a).multiply(l.getWorldQuaternion($n()))),this.setWorld(c,c.getWorldQuaternion($n()).slerp(M,a))}};var{PI:Ti,sin:hc,cos:jT,sqrt:oC,pow:No,abs:Em,sign:Bb,max:Im,min:KT}=Math,ma=(i,e,t,n=!0)=>{let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"),i,e);let r=new Ns(s);return n&&(r.colorSpace=Ot),r.wrapS=r.wrapT=Un,r.anisotropy=8,r},Rm;function _d(){if(Rm)return Rm;let i=ma(128,256,(r,a,o)=>{r.fillStyle="#808080",r.fillRect(0,0,a,o);for(let l=0;l<o;l+=8)for(let c=0;c<a;c+=8)r.fillStyle=(c+l)/8%2?"#3a3a3a":"#c8c8c8",r.beginPath(),r.arc(c+4,l+4,2.6,0,7),r.fill();r.fillStyle="#555";for(let l=0;l<o;l+=64)r.fillRect(0,l,a,7)},!1),e=ma(256,256,(r,a,o)=>{r.fillStyle="#8a8a8a",r.fillRect(0,0,a,o);for(let l=0;l<2600;l++){let c=100+Math.random()*90;r.fillStyle=`rgba(${c},${c},${c},.35)`,r.fillRect(Math.random()*a-40,Math.random()*o,40+Math.random()*120,1)}},!1),t=ma(64,64,r=>{for(let a=0;a<4;a++)for(let o=0;o<4;o++){let l=r.createLinearGradient(o*16,a*16,o*16+((o+a)%2?16:0),a*16+((o+a)%2?0:16));l.addColorStop(0,"#0d0f11"),l.addColorStop(.5,"#2a2f33"),l.addColorStop(1,"#0d0f11"),r.fillStyle=l,r.fillRect(o*16,a*16,16,16)}});t.repeat.set(9,9),e.repeat.set(3,3);let n=r=>ma(512,512,(a,o,l)=>{a.fillStyle=r?"#b9bdc0":"#8f9498",a.fillRect(0,0,o,l);for(let h=0;h<9e3;h++){let u=140+Math.random()*80;a.fillStyle=`rgba(${u},${u},${u},.25)`,a.fillRect(Math.random()*o,Math.random()*l,1.6,1.6)}a.fillStyle="#33383c";let c=r?17:11;for(let h=0;h<c;h++){let u=90+h*(330/c);r?a.fillRect(110,u,300,5):(a.fillRect(70,u,120,5),a.fillRect(322,u,120,5))}}),s=ma(256,256,(r,a,o)=>{r.clearRect(0,0,a,o),r.fillStyle="#fff",r.font="700 150px Familjen, sans-serif",r.textAlign="center",r.fillText("G",a/2,180)});return Rm={rubber:At({color:1513755,roughness:.9,bumpMap:i,bumpScale:1.4}),cap:At({color:16765498,roughness:.6}),steel:At({color:13225425,metalness:1,roughness:.22}),satin:At({color:11843772,metalness:1,roughness:.42,roughnessMap:e}),dark:At({color:2369580,metalness:.9,roughness:.4}),graph:new An({color:1316893,roughness:.3,clearcoat:1,clearcoatRoughness:.08}),band:At({color:16734774,roughness:.4}),crown:new An({map:t,color:14212578,roughness:.35,clearcoat:1,clearcoatRoughness:.04}),sole:At({color:9278102,metalness:1,roughness:.32}),fW:At({map:n(0),metalness:.85,roughness:.5}),fI:At({map:n(1),metalness:.95,roughness:.48}),red:At({color:13120028,roughness:.45}),ferr:At({color:789774,roughness:.35}),white:At({color:16052712,roughness:.5}),logo:new Jt({map:s,transparent:!0,roughness:.4})}}var YT=(i,e,t,n)=>{let s=[];if(n)for(let r=0;r<=12;r++){let a=-i*r/12,o=e+(t-e)*r/12;s.push([o,a]),r<12&&s.push([o,-i*(r+.97)/12])}else s.push([e,0],[t,-i]);return new Zr(s.map(r=>new se(...r)).reverse(),28)};function JT(i,e){let t=new St,n=_d(),s=.118*i,r=.112*i,a=.062*i,o=64,l=26,c=[],h=[],u=[];for(let x=0;x<=l;x++){let M=x/l,C=-a/2+a*M,E=M<.32?No(hc(M/.32*Ti/2),.5):No(Im(0,1-No((M-.32)/.68,2.3)),.55);for(let P=0;P<=o;P++){let I=P/o*2*Ti,D=jT(I),F=hc(I),O=Bb(D)*No(Em(D),.86)*r*.56*E,V=Bb(F)*No(Em(F),.84)*s*.5*E,N=.017*i+V*V*-1.1;O>N?O=N-(O-N)*.02-C*hc(e)*.9:O-=Im(0,.5-M)*.012,c.push(O-.012*i,C+a/2,V+s*.36),h.push(P/o,M)}}for(let x=0;x<l;x++)for(let M=0;M<o;M++){let C=x*(o+1)+M;u.push(C,C+o+1,C+1,C+1,C+o+1,C+o+2)}let d=[],f=[];for(let x=0;x<u.length;x+=3)((u[x]/(o+1)|0)>=l*.4?d:f).push(u[x],u[x+1],u[x+2]);let p=new bt;p.setAttribute("position",new Le(c,3)),p.setAttribute("uv",new Le(h,2)),p.setIndex([...f,...d]),p.addGroup(0,f.length,0),p.addGroup(f.length,d.length,1),p.computeVertexNormals();let b=p.attributes.normal;for(let x=0;x<=l;x++){let M=x*(o+1),C=M+o;b.setXYZ(M,b.getX(C),b.getY(C),b.getZ(C))}n.sole.side=n.crown.side=Tt;let m=new je(p,[n.sole,n.crown]);m.castShadow=!0,t.add(m);let g=new Ni(s*.72,a*.74,16,8),v=g.attributes.position;for(let x=0;x<v.count;x++){let M=v.getX(x),C=v.getY(x),E=No(Em(M)/(s*.36),2.6),P=C*(1-.28*E);v.setXYZ(x,.0172*i+.0014-M*M*1.1-P*hc(e)*.9-.012*i,P+a*.5,s*.36-M*-1)}g.computeVertexNormals();let y=new je(g,n.fW.clone());y.material.side=Tt,t.add(y);let _=rt(new Yt(.0068,.0082,.034*i,24),n.crown,-.004,a*.92,s*-.05);_.rotation.x=-.5,t.add(_);let w=rt(new on(.012,.0012,.004),n.white,.006*i,a*.985,s*.36);w.rotation.z=-.35,t.add(w);let S=rt(new Yt(.008,.008,.004,24),n.band,-.045*i,.003,s*.36);return t.add(S),t}function ZT(i,e){let t=new St,n=_d(),s=.079+e*6e-4,r=.056+e*9e-4,a=.031+e*8e-4,o=new si;o.moveTo(0,.004),o.quadraticCurveTo(s*.5,-.0035,s*.93,.003),o.quadraticCurveTo(s*1.05,.012,s*1.02,r*.62),o.quadraticCurveTo(s*.99,r*1.02,s*.84,r*.98),o.lineTo(.006,a*.92),o.quadraticCurveTo(-.004,a*.7,0,.004);let l=e>5,c=l?.0105:.0085,h=new ar(o,{depth:c,bevelEnabled:!0,bevelThickness:.0016,bevelSize:.0016,bevelSegments:5,curveSegments:28}),u=h.attributes.position;for(let w=0;w<u.count;w++){let S=u.getX(w),x=u.getY(w),M=u.getZ(w),C=M<.002?M*(1.9-x/r*1.25):M;u.setXYZ(w,S,x,M<c*.5?M-(1-KT(1,x/r))*(l?.012:.008):M)}h.computeVertexNormals();let d=new St,f=rt(h,l?n.steel:n.satin);d.add(f);let p=new or(new si([[.011,.005],[s*.9,.005],[s*.965,r*.6],[s*.84,r*.9],[.011,a*.84]].map(w=>new se(...w))),4),b=p.attributes.uv,m=p.attributes.position;for(let w=0;w<b.count;w++)b.setXY(w,m.getX(w)/s,m.getY(w)/r);let g=rt(p,n.fI,0,0,c+.0018);d.add(g);let v=new si([[.012,.01],[s*.88,.009],[s*.93,r*.55],[s*.82,r*.82],[.012,a*.7]].map(w=>new se(...w)));if(l){let w=rt(new Kr(.009,28),n.logo,s*.55,r*.45,-.0075);w.rotation.y=Ti,d.add(w)}else{let w=rt(new or(v),n.dark,0,0,-.0095);w.rotation.x=0,w.material.side=Tt;let S=rt(new on(s*.5,.006,.003),n.band,s*.48,.017,-.0085);d.add(w,S)}d.rotation.set(0,Ti/2,0),d.scale.x=-1;let y=new St;y.add(d),y.rotation.z=i,y.position.set(-.004,0,.012),t.add(y);let _=rt(new Yt(.0066,.0072,.062,24),l?n.steel:n.satin,-.004,.044,-.004);return _.rotation.x=-.46,t.add(_),t}function $T(){let i=new St,e=_d(),t=new si;t.moveTo(-.052,0),t.lineTo(.052,0),t.quadraticCurveTo(.055,0,.055,.004),t.lineTo(.055,.02),t.quadraticCurveTo(.055,.024,.05,.024),t.lineTo(-.05,.024),t.quadraticCurveTo(-.055,.024,-.055,.02),t.lineTo(-.055,.004),t.quadraticCurveTo(-.055,0,-.052,0);let n=rt(new ar(t,{depth:.012,bevelEnabled:!0,bevelSize:.0012,bevelThickness:.0012,bevelSegments:5,curveSegments:10}),e.satin);n.rotation.y=Ti/2,n.position.set(-.009,0,.03),i.add(n);let s=rt(new Ni(.062,.017),e.white,.0046,.012,.03);s.rotation.y=Ti/2,i.add(s);for(let o of[-1,1]){let l=rt(new Sl(.009,.052,8,20),e.dark,-.04,.011,.03+o*.036);l.rotation.z=Ti/2,i.add(l)}let r=rt(new Yt(.045,.045,.009,48,1,!1,Ti,Ti),e.dark,-.012,.0065,.03);i.add(r);for(let o of[-1,0,1])i.add(rt(new on(.05,.0012,o?.0014:.0026),o?e.white:e.band,-.036,.0118,.03+o*.0215));let a=rt(new Yt(.0055,.006,.06,20),e.steel,-.002,.05,.002);return a.rotation.x=-.34,i.add(a),i}var Lm=i=>Pt[i].t==="putter"?1.22:1+(1.14-Pt[i].l)*.55,Cm=new Map;function kb(i){if(Cm.has(i))return Cm.get(i).clone();let e=Pt[i],t=_d(),n=new St,s=e.l,r=e.t==="wood"||e.t==="hybrid",a=e.t==="putter",o=rt(new Yt(a?.0145:.0133,.0095,.265,32,1).translate(0,-.1325,0),t.rubber);if(o.scale.z=a?1.1:1,n.add(o,rt(new Yt(.0128,.0135,.004,32),t.cap,0,.001,0)),n.add(rt(YT(s-.275,.0074,.0045,!r).translate(0,-.26,0),r?t.graph:t.steel)),r)for(let h of[-.3,-.31])n.add(rt(new Yt(.0076,.0076,.005,24),t.band,0,h,0));n.add(rt(new Yt(.0068,.0058,.022,24),t.ferr,0,-s+.075,0));let l=r?JT(e.t==="hybrid"?.66:i===0?1:i===1?.82:.76,e.a/57.3*.8):a?$T():ZT(e.a/57.3*1.25,i-4),c=new St;return c.add(l),c.position.y=-s,c.rotation.x=Ti/2-Lm(i),n.add(c),n.userData.i=i,Cm.set(i,n),n.clone()}var Pm;function zb(i){let e=new Fs(.02135,48,32);Pm||(Pm=ma(1024,512,(n,s,r)=>{n.fillStyle="#c0c0c0",n.fillRect(0,0,s,r);let a=336;for(let o=0;o<a;o++){let l=1-(o+.5)*2/a,c=o*2.39996,h=Math.acos(l)/Ti*r,u=c%(2*Ti)/(2*Ti)*s,d=Im(.12,hc(Math.acos(l))),f=13;for(let p of[-s,0,s]){n.save(),n.translate(u+p,h),n.scale(1/d,1);let b=n.createRadialGradient(0,0,0,0,0,f);b.addColorStop(0,"#303030"),b.addColorStop(.75,"#666"),b.addColorStop(1,"#c0c0c0"),n.fillStyle=b,n.beginPath(),n.arc(0,0,f,0,7),n.fill(),n.restore()}}},!1));let t=ma(512,256,(n,s,r)=>{n.fillStyle="#f7f6f2",n.fillRect(0,0,s,r),n.fillStyle=i,n.fillRect(0,r/2-7,s,14),n.fillStyle="#1b2329",n.font="700 40px Familjen, sans-serif",n.textAlign="center",n.fillText("\xD6REBRO",s/4,r/2-22)});return rt(e,new An({map:t,bumpMap:Pm,bumpScale:1.6,roughness:.32,clearcoat:.7,clearcoatRoughness:.12}))}var nt=(i=0,e=0,t=0)=>new R(i,e,t),$t=()=>new wt,fC=Math.PI/180,{sin:br,cos:yd,min:ga,max:uc,sqrt:Gb}=Math,dc=(i,e,t)=>(t=Jn.clamp((t-i)/(e-i),0,1),t*t*(3-2*t));var Vb=nt(1,0,0),pC=nt(0,1,0),Hb=nt(0,0,1);cc.club=[[.42,.42,.22,.22],[.8,1.25,.8,0],[.92,1.35,.85,0],[.98,1.35,.85,0],[1.02,1.35,.9,0]];var QT=i=>{let e=Pt[i],t=e.t==="putter",n=e.t==="wood"||e.t==="hybrid",s=Lm(i),r=t?.255:.285,a=e.l*yd(s);return{gy:e.l*br(s)+.012,gz:r,bz:r+a+(n?.035:.03),bx:e.t==="wood"?.15:e.t==="hybrid"?.11:t?.05:.045}},e2=(i,e,t)=>{let n=Math.max(-1,ga(1,i.dot(e)));if(n>.9995)return i.clone().slerp(e,t);let s=Math.acos(n),r=br(s);if(r<.001)return i.clone().slerp(e,t);let a=br((1-t)*s)/r,o=br(t*s)/r;return $t().set(i.x*a+e.x*o,i.y*a+e.y*o,i.z*a+e.z*o,i.w*a+e.w*o).normalize()},Sd=null,Xb=i=>{Sd=i},jb=["tut","hip1","hip2","booty"],Fn=null,Wb=.62,qb=[.09,.025],Kb=i=>{Fn=i;for(let e in i.clips){let t=i.clips[e];t.imp=$t().fromArray(t.club,Math.round(t.hit*i.fps)*4).invert()}Fn.d={};for(let e in i.dir)Fn.d[e]=nt(...i.dir[e])},t2=(i,e)=>{let t=Pt[i];return t.t==="putter"?["putt",Jn.clamp(e/4,.22,1)]:e<21?["chip",Jn.clamp(.14+e/26,.26,1)]:["drive",Jn.clamp(.42+.58*e/(28+(t.d-67)*.245),.55,1)]},Fo={LeftHand:"-",RightHand:"-",Hips:"Pelvis",Spine:"Spine",Spine1:"Spine1",Spine2:"Spine2",Neck:"Neck",Head:"Head",LeftShoulder:"L_Clavicle",LeftArm:"L_UpperArm",LeftForeArm:"L_Forearm",RightShoulder:"R_Clavicle",RightArm:"R_UpperArm",RightForeArm:"R_Forearm",LeftUpLeg:"L_Thigh",LeftLeg:"L_Calf",LeftFoot:"L_Foot",RightUpLeg:"R_Thigh",RightLeg:"R_Calf",RightFoot:"R_Foot"},Dm={L_UpperArm:"L_Forearm",L_Forearm:"L_Hand",R_UpperArm:"R_Forearm",R_Forearm:"R_Hand",L_Thigh:"L_Calf",L_Calf:"L_Foot",R_Thigh:"R_Calf",R_Calf:"R_Foot"},Md=class extends vd{constructor(e,t){super(e,t),this.ci=-1,this.clubG=null,this.mode="idle",this.p=0,this.A=1,this.w=0,this.onPose=()=>this.pose(),this.base="idle1",this.calm=!0,this.H0=nt()}setClub(e){e!==this.ci&&(this.ci=e,this.clubG&&this.clubG.removeFromParent(),this.clubG=kb(e),this.root.parent?.add(this.clubG))}address(e,t,n,s,r){let a=QT(s),o=yd(n),l=br(n),c=-l,h=o;this.setClub(s),this.s=a;let u=this.geo?.[s+this.clip];u&&(a.bz=u.bz),this.dir=n;let d=e-c*a.bz-o*a.bx,f=t-h*a.bz-l*a.bx;this.place(nt(d,$e(d,f),f),Math.atan2(c,h)),this.by=$e(e,t)-this.pos.y,this.mode="swing",r&&(this.p=0,this.w=1),this.root.visible=!0}stop(){this.mode="idle"}setSwing(e,t){[this.clip,this.A]=t2(e,t)}bindPose(){let e;this.body.traverse(l=>{l.isSkinnedMesh&&(!e||l.skeleton.bones.length>e.bones.length)&&(e=l.skeleton)});let t={},n=nt(),s=nt(),r=new Ge;e.bones.forEach((l,c)=>{let h=$t(),u=nt();r.copy(e.boneInverses[c]).invert().decompose(u,h,s),t[l.name.replace("Bip01_","")]={q:h,p:u}}),this.R={};for(let l of Fn.bones){let c=Fo[l],h=t[c];if(!h||!this.b[c])continue;let u=h.q.clone();Dm[c]&&t[Dm[c]]&&u.premultiply($t().setFromUnitVectors(t[Dm[c]].p.clone().sub(h.p).normalize(),Fn.d[l])),this.R[l]=u}let a=l=>{let c=0;for(;l=l.parent;)c++;return c};this.order=Fn.bones.map((l,c)=>[l,c]).filter(([l])=>this.R[l]).sort((l,c)=>a(this.b[Fo[l[0]]])-a(this.b[Fo[c[0]]]));let o=(l,c)=>t[l].p.distanceTo(t[c].p);this.arm0=null}dance(e,t,n,s){this.place(nt(t,$e(t,n),n),s),this.mode="dance",this.dk=e,this.dt0=0,this.w=0,this.root.visible=!0,this.clubG&&(this.clubG.visible=!1);for(let r of"LR")this.hands[r].on=!1,this.hands[r].w=0,this.grip[r]="rest"}danceP(){let e=Sd.clips[this.dk],t=this.b,n=Fn.bones.length,s=Sd.fps,r=e.n-1,a=ga(12,r*.2),o=this.root.getWorldQuaternion($t()),l=this.root.getWorldPosition(nt());this.R||this.bindPose();let c=this.dt0*s,h=r-a,u=Math.floor(c/h),d=c-u*h,f=u>0&&d<a?1-dc(0,a,d):0,p=$t(),b=$t(),m=(I,D,F,O,V)=>{let N=ga(r-1,F|0),H=F-N;return[N*O*D+V*D,(N+1)*O*D+V*D,H]},g=(I,D)=>{let[F,O,V]=m(e.q,4,D,n,I);return p.fromArray(e.q,F).slerp(b.fromArray(e.q,O),V).clone()},v=(I,D,F,O)=>{let[V,N,H]=m(I,3,O,D,F);return nt(I[V]+(I[N]-I[V])*H,I[V+1]+(I[N+1]-I[V+1])*H,I[V+2]+(I[N+2]-I[V+2])*H)},y=I=>f?g(I,d).slerp(g(I,h+d),f):g(I,d),_=v(e.hip,1,0,h).sub(v(e.hip,1,0,0)).setY(0),w=_.clone().multiplyScalar(u),S=(I,D,F)=>{let O=v(I,D,F,d);return f&&O.lerp(v(I,D,F,h+d).sub(_),f),O.add(w)},x={};for(let I of"LR")x[I]=t[I+"_Foot"].getWorldPosition(nt()).y-l.y;let M=t.Pelvis.getWorldPosition(nt()),C=M.y-l.y,E=I=>I.multiplyScalar(C).applyQuaternion(o).add(l),P=E(S(e.hip,1,0));P.y+=$e(P.x,P.z)-l.y,this.now=P.clone(),this.body.position.copy(P.sub(M).applyQuaternion(o.clone().invert())),this.root.updateWorldMatrix(!0,!0);for(let[I,D]of this.order)this.setWorld(t[Fo[I]],o.clone().multiply(y(D)).multiply(this.R[I]));for(let I of"LR"){let D=I==="L"?"LeftHand":"RightHand",F=y(Fn.bones.indexOf(D)),O=Fn.d[D].clone().applyQuaternion(F).applyQuaternion(o),V=nt(0,-1,0).applyQuaternion(F).applyQuaternion(o);this.setWorld(t[I+"_Hand"],Am(O,V));let N=I==="L"?0:1,H=S(e.feet,2,N),G=(H.y-e.foot)*C,K=E(H),oe=t[I+"_Thigh"].getWorldPosition(nt()),$=t[I+"_Calf"].getWorldPosition(nt()),pe=t[I+"_Foot"].getWorldQuaternion($t());K.y=$e(K.x,K.z)+x[I]+uc(-.02,G);let q=$.sub(oe.lerp(K,.5));q.addScaledVector(nt(0,0,1).applyQuaternion(o),.05),this.leg(I,K,q),this.setWorld(t[I+"_Foot"],pe)}}pose(){if(this.mode==="dance"&&Sd&&Fn)return this.lookW=0,this.clubG&&(this.clubG.visible=!1),this.danceP();if(this.w+=((this.mode==="swing"?1:0)-this.w)*.25,this.w<.01||this.ci<0||!Fn){this.hands.L.on=this.hands.R.on=!1,this.lookW=1,this.clubG&&(this.clubG.visible=!1);return}this.R||this.bindPose(),this.lookW=0;let e=this.s,t=this.b,n=Fn.clips[this.clip??"drive"],s=this.A,r=this.p,a=this.root.getWorldQuaternion($t()),o=this.root.getWorldPosition(nt()),l=(z,Z,ie)=>nt(z,Z,ie).applyQuaternion(a).add(o),c=z=>z.clone().applyQuaternion(a),h=r<1?n.start+(n.top-n.start)*r:r<2?n.top+(n.hit-n.top)*(r-1):n.hit+(r-2),u=ga(n.n-1.001,h*Fn.fps),d=u|0,f=u-d,p=Fn.bones.length,b=Math.round(n.start*Fn.fps),m=$t(),g=$t(),v=(z,Z,ie)=>m.fromArray(z,Z*ie.n*4+ie.o*4).slerp(g.fromArray(z,(Z+1)*ie.n*4+ie.o*4),f),y=$t(),_=(z,Z,ie)=>{let fe=v(z,d,{n:Z,o:ie}).clone();return e2(y.fromArray(z,b*Z*4+ie*4),fe,s)},w=(z,Z,ie)=>{let fe=Oe=>nt(z[Oe*Z*3+ie*3],z[Oe*Z*3+ie*3+1],z[Oe*Z*3+ie*3+2]);return fe(b).clone().lerp(fe(d).lerp(fe(d+1),f),s)},S={};for(let z of"LR")S[z]=t[z+"_Foot"].getWorldPosition(nt()).y-o.y;let x=t.Pelvis.getWorldPosition(nt()),M=(x.y-o.y)/Fn.hip,C=w(n.hip,1,0),E=l(C.x*M,C.y*M,C.z*M);this.body.position.copy(E.sub(x).applyQuaternion(a.clone().invert())),this.root.updateWorldMatrix(!0,!0);for(let[z,Z]of this.order)this.setWorld(t[Fo[z]],a.clone().multiply(_(n.q,p,Z)).multiply(this.R[z]));if(r<2.1){let z=this.eye(),Z=l(e.bx,this.by,e.bz).sub(z).normalize(),ie=nt(0,1,0).applyQuaternion(t.Head.getWorldQuaternion($t())),fe=$t().setFromUnitVectors(ie,Z),le=2*Math.acos(ga(1,Math.abs(fe.w))),Oe=ga(1,.6/uc(le,.01))*(1-dc(2,2.1,r));this.setWorld(t.Neck,$t().slerp(fe,Oe*.4).multiply(t.Neck.getWorldQuaternion($t()))),this.setWorld(t.Head,$t().slerp(fe,Oe*.6).multiply(t.Head.getWorldQuaternion($t())));for(let[Pe,st]of this.order)/Shoulder|Arm/.test(Pe)&&this.setWorld(t[Fo[Pe]],a.clone().multiply(_(n.q,p,st)).multiply(this.R[Pe]))}if(r<.02){let z=t.Spine1;this.setWorld(z,$t().setFromAxisAngle(c(Vb),br(this.t*1.7)*.007).multiply(z.getWorldQuaternion($t())))}for(let z of"LR"){let Z=z==="L"?0:1,ie=w(n.feet,2,Z),fe=n.feet[b*6+Z*3+1],le=l(ie.x*M,0,ie.z*M),Oe=$e(le.x,le.z),Pe=t[z+"_Calf"].getWorldPosition(nt()),st=t[z+"_Thigh"].getWorldPosition(nt()),ht=t[z+"_Foot"].getWorldQuaternion($t());le.y=Oe+S[z]+uc(0,ie.y-fe)*M;let yt=Pe.sub(st.lerp(le,.5));yt.lengthSq()<1e-5&&yt.copy(c(Hb)),yt.addScaledVector(c(Hb),.04),this.leg(z,le,yt),this.setWorld(t[z+"_Foot"],ht)}let P=_(n.club,1,0),I=r<1?0:r<2?dc(.45,1,r-1):1-dc(0,.16,r-2);if(I>0){let z=y.identity().slerp(n.imp.clone().invert(),s).invert();P.premultiply($t().slerp(z,I))}let D=a.clone().invert(),F={},O=z=>z.getWorldPosition(nt()).sub(o).applyQuaternion(D);for(let z of"LR"){let Z=z==="L"?"LeftHand":"RightHand",ie=_(n.q,p,Fn.bones.indexOf(Z)),fe=Fn.d[Z].clone().applyQuaternion(ie),le=nt(0,-1,0).applyQuaternion(ie);le.addScaledVector(fe,-le.dot(fe)).normalize(),F[z]={x:fe,n:le,th:z==="L"?nt().crossVectors(le,fe):nt().crossVectors(fe,le),w:O(t[z+"_Hand"]),e:t[z+"_Forearm"].getWorldPosition(nt()),at:z==="L"?.052:.122}}let V=(z,Z)=>{let ie=Z.th.clone().multiplyScalar(yd(Wb)).addScaledVector(Z.x,br(Wb)),fe=$t().setFromUnitVectors(ie,z);return{x:Z.x.clone().applyQuaternion(fe),n:Z.n.clone().applyQuaternion(fe)}},N=z=>z.x.clone().multiplyScalar(qb[0]).addScaledVector(z.n,qb[1]),H=z=>{let Z=nt();for(let ie of"LR"){let fe=F[ie],le=V(z,fe);Z.addScaledVector(fe.w.clone().add(N(le)).addScaledVector(z,-fe.at),ie==="L"?.6:.4)}return Z},G=this.ci+this.clip,K=this.geo??={};if(this.mode==="swing"&&r<.001&&this.w>.6){let z=K[G]?.G?.clone()??nt(.05,e.gy,e.gz),Z=K[G]?.hx??e.bz-e.gz-.03,ie,fe=.012+this.by;for(let Pe=0;Pe<5;Pe++)ie=nt(e.bx-z.x,fe-z.y,Z).normalize(),z=H(ie),Z=Gb(uc(.04,Pt[this.ci].l**2-(z.y-fe)**2-(e.bx-z.x)**2));let le=z.z+Z+.03,Oe=le-e.bz;if(K[G]={G:z,hx:Z,bz:le},Math.abs(Oe)>.0015){e.bz=le;let Pe=-br(this.dir),st=yd(this.dir);this.pos.x-=Pe*Oe,this.pos.z-=st*Oe,this.root.position.copy(this.pos),this.root.updateMatrixWorld(!0),o.copy(this.root.position);for(let ht of"LR")F[ht].e=t[ht+"_Forearm"].getWorldPosition(nt())}}let oe=K[G]?.G??nt(.05,e.gy,e.gz),$=nt(e.bx,.012+this.by,e.bz-.03).sub(oe).normalize(),pe=Vb.clone().addScaledVector($,-$.x).normalize(),q=$.clone().applyQuaternion(P),de=pe.applyQuaternion(P),xe=r<1?1-dc(0,.12,r):I,me=H(q).lerp(oe,xe);this.arm0??=(()=>{let z=this.shoulder("L"),Z=t.L_Forearm.getWorldPosition(nt());return z.distanceTo(Z)+Z.distanceTo(t.L_Hand.getWorldPosition(nt()))})();let ae=l(me.x,me.y,me.z),Ae=c(q),ot=c(de),Ve={};for(let z of"LR"){let Z=V(q,F[z]);Ve[z]={x:c(Z.x),n:c(Z.n),o:c(N(Z))}}let ct=()=>{for(let z of"LR")this.hands[z].p.copy(ae).addScaledVector(Ae,F[z].at).sub(Ve[z].o)};for(let z=0;z<9&&(ct(),!(r<.01));z++){let Z=0;for(let ie of"LR"){let fe=this.hands[ie],le=this.shoulder(ie),Oe=fe.p.distanceTo(le),Pe=this.arm0*.985;Oe>Pe&&(ae.addScaledVector(le.sub(fe.p).normalize(),(Oe-Pe)*.9),Z=1)}if(!Z)break}for(let z of"LR"){let Z=this.hands[z],ie=this.shoulder(z);Z.x.copy(Ve[z].x),Z.n.copy(Ve[z].n),Z.pole.copy(F[z].e).sub(ie.lerp(Z.p,.5)),Z.pole.lengthSq()<4e-4&&Z.pole.copy(c(nt(z==="L"?.3:-.3,-1,-.3))),Z.pole.normalize(),Z.on=!0,Z.snap=!0,Z.w=this.w,this.grip[z]="club"}this.clubG.visible=this.root.visible;let _t=Ae.clone().negate();this.clubG.quaternion.setFromRotationMatrix(new Ge().makeBasis(ot,_t,nt().crossVectors(ot,_t))),this.clubG.position.copy(ae);{let z=this.clubG.children.at(-1),Z=K[G];Z&&(z.rotation.x=Math.atan2(Z.hx,oe.y-.012-this.by))}}leg(e,t,n){let s=this.b[e+"_Thigh"],r=this.b[e+"_Calf"],a=this.b[e+"_Foot"],o=s.getWorldPosition(nt()),l=r.getWorldPosition(nt()),c=a.getWorldPosition(nt()),h=o.distanceTo(l),u=l.distanceTo(c),d=t.clone().sub(o),f=ga(d.length(),(h+u)*.998);d.normalize();let p=Jn.clamp((h*h+f*f-u*u)/(2*h*f),-1,1),b=n.clone().addScaledVector(d,-n.dot(d)).normalize(),m=o.clone().addScaledVector(d,h*p).addScaledVector(b,h*Gb(uc(0,1-p*p))),g=o.clone().addScaledVector(d,f),v=(y,_,w)=>{let S=y.getWorldPosition(nt()),x=$t().setFromUnitVectors(_.clone().sub(S).normalize(),w.clone().sub(S).normalize());this.setWorld(y,x.multiply(y.getWorldQuaternion($t())))};v(s,l,m),v(r,a.getWorldPosition(nt()),g)}update(e){this.mode==="dance"&&(this.dt0+=e),this.body.position.set(0,0,0),this.cur&&(this.cur.timeScale=this.mode==="swing"||this.mode==="dance"?.25:1),super.update(e)}hide(){this.root.visible=!1,this.clubG&&(this.clubG.visible=!1)}drop2(){this.clubG?.removeFromParent(),this.root.removeFromParent()}};var fc=["#ffd23a","#ff5a36","#3d9bff","#e84a9a","#8f6bff","#25c7ad","#f4f1e8","#ff9a2b"],Yb=8,gi=Mi.holes.map(i=>i.par),Jb=Mi.holes.map(i=>i.hcp),xa=i=>gi[i]*2+2,pc=[{n:"18 h\xE5l",l:[...Array(18).keys()]},{n:"F\xF6rsta nio",l:[0,1,2,3,4,5,6,7,8]},{n:"Sista nio",l:[9,10,11,12,13,14,15,16,17]},{n:"Snabbrunda, 3 h\xE5l",l:[1,2,3]},{n:"Bara korth\xE5l",l:[1,3,7,13,16]}],Zb=["Lugnt","Lagom","Bl\xE5sigt"],n2=["Birger","Gunilla","Kjell","Siv","Roffe","Berit","Lasse"],ba=["m1","m2","m3","m4","m5","m6","f1","f2","f3","f4","f5","f6"],Nm=()=>Math.random().toString(36).slice(2,10)+Math.random().toString(36).slice(2,10),wd=i=>typeof i=="number"&&isFinite(i)&&Math.abs(i)<4e3,Td=class{constructor(e,t){this.code=e,this.empty=t,this.pl=[],this.phase="lobby",this.at=0,this.set={r:0,tee:0,wind:1},this.host=null,this.deadline=0,this.round=0,this.timers={},this.seed=1,this.wind=[0,0]}get list(){return pc[this.set.r].l}get hole(){return this.list[this.at]}send(e,t){let n=JSON.stringify(e);for(let s of this.pl)s.ws&&s!==t&&s.ws.send(n)}pub(){return{t:"state",code:this.code,phase:this.phase,set:this.set,at:this.at,hole:this.hole,round:this.round,seed:this.seed,wind:this.wind,host:this.host,now:Date.now(),deadline:this.deadline,pl:this.pl.map(e=>({id:e.id,name:e.name,color:e.color,look:e.look,bot:e.bot||0,on:!!(e.ws||e.bot),sc:e.sc,s:e.s,done:e.done,holed:e.holed,pos:e.pos}))}}sync(){this.send(this.pub())}after(e,t,n){clearTimeout(this.timers[e]),n&&(this.timers[e]=setTimeout(n,t),this.timers[e].unref?.())}free(e){return fc.includes(e)&&!this.pl.some(t=>t.color===e)?e:fc.find(t=>!this.pl.some(n=>n.color===t))||fc[0]}make(e){return{id:Nm().slice(0,6),token:Nm()+Nm(),sc:Array(18).fill(null),s:0,done:!1,holed:!1,pos:null,look:"m1",...e}}join(e,t){let n=t.token&&this.pl.find(s=>s.token===t.token&&!s.bot);if(this.after("empty"),n){if(n.ws&&n.ws!==e){let s=n.ws;n.ws=null,s.room=null,s.close?.()}n.name=t.name}else{if(this.pl.length>=Yb){let s=this.pl.findIndex(r=>!r.ws&&!r.bot);if(s<0)return null;this.pl.splice(s,1)}n=this.make({name:t.name}),n.color=this.free(t.color),ba.includes(t.look)&&(n.look=t.look),this.pl.push(n)}return n.ws=e,e.room=this,e.player=n,this.pl.some(s=>s.id===this.host&&s.ws)||(this.host=n.id),e.send(JSON.stringify({t:"joined",id:n.id,token:n.token,code:this.code})),this.sync(),n}leave(e,t){e.ws&&(e.ws.room=null,e.ws.player=null),e.ws=null,(t||this.phase==="lobby")&&(this.pl=this.pl.filter(s=>s!==e));let n=this.pl.filter(s=>s.ws);if(!n.length){this.after("empty",t?10:3e5,()=>{for(let s in this.timers)clearTimeout(this.timers[s]);this.empty?.(this)});return}this.host===e.id&&(this.host=n[0].id),this.check(),this.sync()}begin(e){if(e===0)for(let r of this.pl)r.sc=Array(18).fill(null);this.phase="play",this.at=e,this.round++,this.seed=Math.floor(Math.random()*1e9);let t=[[0,1.5],[1.5,5],[5,10]][this.set.wind],n=t[0]+Math.random()*(t[1]-t[0]),s=e===0?Math.random()*6.283:(this.wa??0)+(Math.random()-.5)*.9;this.wa=s,this.wind=[+(Math.cos(s)*n).toFixed(2),+(Math.sin(s)*n).toFixed(2)],this.deadline=0,this.after("dl"),this.after("nx"),clearTimeout(this.timers.res),this.timers.res=null;for(let r of this.pl)r.s=0,r.done=r.holed=!1,r.pos=null;this.sync()}finish(e,t){e.done||(e.done=!0,e.holed=t,e.sc[this.hole]=e.s=Math.min(xa(this.hole),Math.max(1,e.s)))}check(){if(this.phase!=="play")return;let e=this.pl.filter(t=>t.ws||t.bot);if(e.length){if(e.every(t=>t.done)){this.timers.res||(this.timers.res=setTimeout(()=>{this.timers.res=null,this.phase==="play"&&this.result()},11e3));return}!this.deadline&&e.length>1&&e.some(t=>t.done&&!t.bot)&&e.some(t=>!t.done)&&(this.deadline=Date.now()+24e4,this.after("dl",24e4,()=>{for(let t of this.pl)t.done||(t.s=xa(this.hole),this.finish(t,!1));this.result()}))}}result(){for(let t of this.pl)!t.done&&(t.ws||t.bot)&&(t.s=xa(this.hole),this.finish(t,!1));this.after("dl");let e=this.at===this.list.length-1;this.phase=e?"end":"result",this.deadline=e?0:Date.now()+12e3,e||this.after("nx",12e3,()=>this.begin(this.at+1)),this.sync()}handle(e,t){let n=e.id===this.host,s=t.as&&n&&this.pl.find(o=>o.id===t.as&&o.bot)||e,r=this.phase==="lobby"||this.phase==="end",a=this.phase==="play"&&t.r===this.round&&!s.done;switch(t.t){case"leave":return this.leave(e,!0);case"start":n&&r&&this.begin(0);return;case"set":if(n&&r){for(let[o,l]of[["r",pc.length],["tee",3],["wind",3]])Number.isInteger(t[o])&&t[o]>=0&&t[o]<l&&(this.set[o]=t[o]);this.phase==="end"&&(this.phase="lobby"),this.sync()}return;case"lobby":n&&this.phase==="end"&&(this.phase="lobby",this.pl=this.pl.filter(o=>o.ws||o.bot),this.sync());return;case"next":n&&this.phase==="result"?this.begin(this.at+1):n&&this.phase==="play"&&this.timers.res&&this.pl.filter(o=>o.ws||o.bot).every(o=>o.done)&&(clearTimeout(this.timers.res),this.timers.res=null,this.result());return;case"bot":if(n&&this.phase==="lobby"&&this.pl.length<Yb){let o=this.pl.map(d=>d.name),l=n2.find(d=>!o.includes(d))||"Bot",c=/Gunilla|Siv|Berit/.test(l),h=this.pl.map(d=>d.look),u=this.make({name:l,bot:[1,2,3].includes(t.lv)?t.lv:2});u.look=ba.filter(d=>d[0]==="f"===c&&!h.includes(d))[Math.floor(Math.random()*3)]||(c?"f2":"m4"),u.color=this.free(fc[1+Math.floor(Math.random()*7)]),this.pl.push(u),this.sync()}return;case"unbot":n&&this.phase==="lobby"&&(this.pl=this.pl.filter(o=>!(o.bot&&o.id===t.id)),this.sync());return;case"me":r&&(fc.includes(t.c)&&!this.pl.some(o=>o!==e&&o.color===t.c)&&(e.color=t.c),ba.includes(t.look)&&(e.look=t.look),typeof t.name=="string"&&t.name.trim()&&(e.name=t.name.replace(/\s+/g," ").trim().slice(0,14)),this.sync());return;case"aim":return!a||![t.x,t.z,t.d].every(wd)?void 0:this.send({t:"aim",id:s.id,x:t.x,z:t.z,d:t.d,c:t.c|0},e);case"shot":{let o=t.s;return!a||!o||![t.x,t.z,o.sp,o.a,o.dir,o.rpm,o.tilt,o.seed].every(l=>typeof l=="number"&&isFinite(l))||!wd(t.x)||!wd(t.z)||o.sp<0||o.sp>95||o.rpm>2e4?void 0:(s.s++,s.pos=[t.x,t.z],this.send({t:"shot",id:s.id,x:t.x,z:t.z,c:t.c|0,n:s.s,s:{sp:o.sp,a:o.a,dir:o.dir,rpm:o.rpm,tilt:o.tilt,seed:o.seed}},e),this.send({t:"s",id:s.id,s:s.s}))}case"rest":if(!a||![t.x,t.z].every(wd))return;s.pos=[t.x,t.z],t.pen&&s.s++,t.holed?this.finish(s,!0):s.s>=xa(this.hole)&&this.finish(s,!1),this.send({t:"rest",id:s.id,x:t.x,z:t.z,s:s.s,pen:t.pen?t.pen==="water"?"water":"out":0,holed:s.holed,done:s.done}),s.done&&(this.check(),this.sync());return;case"give":a&&(s.s=xa(this.hole),this.finish(s,!1),this.send({t:"rest",id:s.id,x:0,z:0,s:s.s,done:!0,give:1}),this.check(),this.sync());return;case"chat":{let o=String(t.s||"").replace(/\s+/g," ").trim().slice(0,160);o&&this.send({t:"chat",id:e.id,name:e.name,color:e.color,s:o});return}}}},is=i=>i.sc.reduce((e,t,n)=>t==null?e:[e[0]+t,e[1]+t-gi[n],e[2]+1],[0,0,0]),Ad=i=>i===0?"E":i>0?"+"+i:"\u2212"+-i;var xn,vr,Rd=!0,Ed,Fm=i=>{Rd=i,vr&&(vr.gain.value=i?.7:0)};function va(){if(xn){xn.state==="suspended"&&xn.resume();return}try{xn=new(window.AudioContext||window.webkitAudioContext)}catch{return}vr=xn.createGain(),vr.gain.value=Rd?.7:0,vr.connect(xn.destination),Ed=xn.createBuffer(1,xn.sampleRate*2,xn.sampleRate);let i=Ed.getChannelData(0);for(let s=0;s<i.length;s++)i[s]=Math.random()*2-1;$b();let e=xn.createBufferSource(),t=xn.createBiquadFilter(),n=xn.createGain();e.buffer=Ed,e.loop=!0,t.type="lowpass",t.frequency.value=260,n.gain.value=.035,e.connect(t).connect(n).connect(vr),e.start()}var cn=(i,e,t,n,s="sine",r=0)=>{let a=xn.currentTime+r,o=xn.createOscillator(),l=xn.createGain();o.type=s,o.frequency.setValueAtTime(i,a),o.frequency.exponentialRampToValueAtTime(e,a+t),l.gain.setValueAtTime(0,a),l.gain.linearRampToValueAtTime(n,a+.002),l.gain.exponentialRampToValueAtTime(1e-4,a+t),o.connect(l).connect(vr),o.start(a),o.stop(a+t+.02)},Vn=(i,e,t,n,s=0,r=i,a=0)=>{let o=xn.currentTime+s,l=xn.createBufferSource(),c=xn.createBiquadFilter(),h=xn.createGain();l.buffer=Ed,l.loop=!0,c.type="bandpass",c.Q.value=e,c.frequency.setValueAtTime(i,o),c.frequency.exponentialRampToValueAtTime(r,o+t),h.gain.setValueAtTime(a?1e-4:n,o),a&&h.gain.linearRampToValueAtTime(n,o+a),h.gain.exponentialRampToValueAtTime(1e-4,o+t),l.connect(c).connect(h).connect(vr),l.start(o,Math.random()),l.stop(o+t+.02)};function dn(i,e=1){if(!(!xn||!Rd))if(e=Math.min(1,e),i==="sving")Vn(500,.8,.32,.16*e,0,1500,.2);else if(i==="driver")cn(1500,640,.11,.34*e,"triangle"),cn(3400,2500,.16,.1*e),Vn(3e3,.8,.05,.5*e);else if(i==="jarn")cn(900,420,.05,.28*e,"triangle"),Vn(2200,.9,.045,.55*e),Vn(320,.7,.13,.5*e,.008);else if(i==="sand")Vn(900,.6,.22,.6*e),Vn(260,.7,.14,.4*e);else if(i==="putt")cn(1050,620,.05,.12+.2*e,"triangle"),Vn(2400,1,.02,.2);else if(i==="duns")Vn(190,.8,.12,.5*e),Vn(900,.8,.04,.12*e);else if(i==="tr\xE4")cn(380,210,.1,.5*e,"triangle"),Vn(1200,1,.05,.4*e);else if(i==="l\xF6v")Vn(3600,.6,.28,.22*e,0,2200);else if(i==="pinne")cn(1900,1700,.35,.22,"triangle"),cn(2900,2800,.22,.1);else if(i==="plask"){Vn(600,.7,.5,.6,0,2400),Vn(1400,.8,.7,.25,.08,420);for(let t=0;t<6;t++)cn(420+Math.random()*500,1e3+Math.random()*500,.07,.08,"sine",.2+t*.08)}else if(i==="kopp")cn(520,300,.1,.35,"triangle"),cn(610,330,.09,.26,"triangle",.09),cn(560,300,.08,.16,"triangle",.17);else if(i==="l\xE4pp")cn(900,620,.06,.2,"triangle");else if(i==="appl\xE5d")for(let t=0;t<90*e;t++){let n=Math.random()**.7*2.6;Vn(900+Math.random()*1500,1.2,.035,.05+Math.random()*.08*(1-n/3),n)}else if(i==="klick")cn(1400,1200,.03,.08,"triangle");else if(i==="perfekt")cn(1320,1320,.12,.1),cn(1980,1980,.2,.08,"sine",.06);else if(i==="beat"){let t=.15306122448979592,n=[55,0,0,55,0,0,65.4,0,55,0,49,0,0,0,82.4,73.4];for(let s=0;s<64;s++){let r=.25+s*t,a=s%16;if([0,3,7,10].includes(a)&&(cn(130,42,.2,.5,"sine",r),Vn(900,1,.02,.15,r)),(a===4||a===12)&&(Vn(1700,.7,.13,.32,r),cn(210,150,.08,.16,"triangle",r)),(a%2===0||a===15)&&Vn(8200,1.2,.035,a%4===2?.12:.07,r),n[a]&&cn(n[a],n[a]*.98,.24,.2,"triangle",r),s%32===14||s%32===30)for(let o of[440,523,659])cn(o,o,.2,.035,"square",r)}}else i==="ledsen"?[311,294,277,233].forEach((t,n)=>cn(t,t*(n===3?.94:1),n===3?.9:.32,.12,"triangle",.3+n*.36)):i==="fanfar"?[523,659,784,1047].forEach((t,n)=>cn(t,t,.3,.13,"triangle",n*.11)):i==="nej"&&cn(300,210,.25,.14,"triangle")}function $b(){if(xn&&Rd&&document.visibilityState==="visible"){let i=2600+Math.random()*1800,e=2+Math.random()*4|0;for(let t=0;t<e;t++)cn(i*(1+t%2*.12),i*(1.1-t%2*.2),.09,.012+Math.random()*.014,"sine",t*.13)}setTimeout($b,2500+Math.random()*6e3)}var W=i=>document.getElementById(i),{hypot:Qt,atan2:Ci,sin:Gt,cos:fn,min:Vt,max:Ft,abs:li,PI:Vo,round:ki,sqrt:i2}=Math,Wn=Jn.clamp,Aa=(i=0,e=0,t=0)=>new R(i,e,t),Js=i=>String(i).replace(/[&<>"']/g,e=>"&#"+e.charCodeAt(0)+";"),ov=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n)),Er={get(i,e){try{return JSON.parse(localStorage.getItem("golf_"+i))??e}catch{return e}},set(i,e){try{localStorage.setItem("golf_"+i,JSON.stringify(e))}catch{}}},jt={name:"",look:ba[Math.random()*12|0],color:null,sound:!0,hjalp:!0,gfx:"auto",...Er.get("cfg",{})},Ho=()=>Er.set("cfg",jt),xi=new ku({canvas:W("c"),antialias:!0,powerPreference:"high-performance"}),_a=Vt(devicePixelRatio,Ct?1.5:2);xi.setPixelRatio(_a);xi.toneMapping=zl;xi.toneMappingExposure=.82;xi.shadowMap.enabled=!0;xi.shadowMap.type=ea;var Xt=new ji,It=new pn(46,1,.08,4200),Sc=[],Om=()=>{xi.setSize(innerWidth,innerHeight,!1),It.aspect=innerWidth/innerHeight,It.fov=innerWidth<innerHeight?60:46,It.updateProjectionMatrix();for(let i of Sc)i.material.resolution.set(innerWidth,innerHeight);zo=!0},zo=!0,Bm=(i,e,t,n)=>{let s=new Zu(new oa,new fr({color:i,linewidth:e,transparent:!0,opacity:t,depthWrite:!1,toneMapped:!1,fog:!1,...n?{dashed:!0,dashSize:n,gapSize:n}:{}}));return s.frustumCulled=!1,s.visible=!1,s.renderOrder=8,Sc.push(s),Xt.add(s),s},lv=(i,e)=>{if(e.length<6){i.visible=!1;return}i.geometry.dispose(),i.geometry=new oa,i.geometry.setPositions(e),i.material.dashed&&i.computeLineDistances(),i.visible=!0},s2=29e5,Qb=0,Cd=async i=>{let e=await fetch(i);if(!e.ok)throw new Error(i);let t=await e.blob();return Qb+=t.size,W("lb").style.width=Vt(82,Qb/s2*82)+"%",t},Wo,Mc,Km,km,Ec,wa,Ks,wr,Sa,yr;var Ie=null,it=null,at=new Map,Bt=-1,zm=-1,Qe=null,Ai=null,Sr,Ei,Ta,Mr=0;var r2=1,a2=new Wu().setMeshoptDecoder(Ox),o2={},l2=i=>o2[i]??=a2.loadAsync("assets/"+i+".glb").then(e=>{if(!Ct){let t=[];e.scene.traverse(n=>{n.isSkinnedMesh&&n.material.name!=="opacity"&&t.push(n)}),Kx(t)}return e.scene.traverse(t=>{t.isMesh&&(t.castShadow=t.receiveShadow=!0,t.frustumCulled=!1,t.material.name==="opacity"&&(t.material.alphaTest=.35,t.material.transparent=!1,t.material.side=Tt),t.material.roughness=Ft(.62,t.material.roughness),t.material.metalness=0,t.material.envMapIntensity=.7)}),e.scene});async function c2(){let[i,e,t,n]=await Promise.all([Jx(Cd),Cd("assets/anim.json").then(c=>c.text()).then(JSON.parse),Cd("assets/sving.json").then(c=>c.text()).then(JSON.parse),Cd("assets/dans.json").then(c=>c.text()).then(JSON.parse),document.fonts?.load("700 20px Familjen").catch(()=>{})]);Ob(e),Kb(t),Xb(n);let s=mt*Zt,r=new Uint8Array(s),a=new Uint8Array(s),o=new Uint8Array(mt*Zt*4);for(let c=0;c<s;c++)r[c]=i.h[c*4],a[c]=i.h[c*4+1];for(let c=0;c<o.length;c++)o[c]=i.k[c*4];Wx(r,a,o,i.tr),Zx(),W("lb").style.width="88%",await ev(),Sa=wb(Xt,xi),Ec=Qx(Xt),wa=um(Xt,Ct?14e3:13e4,Ct?24:38),Wo=um(Xt,Ct?5e3:7e4,Ct?5:8.5,1),Mc=nb(Xt,Ct?500:2600),Km=new sd(xi),km=eb(xi),Ks=tb(Xt),wr=Tb(Xt,xi),Ab(Xt),W("lb").style.width="94%",await ev(),h2(),Ei=new je(new no(.82,1,64).rotateX(-Vo/2),new ii({color:16765498,transparent:!0,opacity:.9,depthTest:!1,toneMapped:!1,fog:!1})),Ei.renderOrder=9,Ei.visible=!1,Xt.add(Ei),Ta=Bm(16777215,3,.75,0),Ta.mid=Bm(16765498,4,.95,0),await new Promise(c=>{let h=performance.now(),u=()=>{[sn.tG.value,sn.tS.value].every(f=>f.image)||performance.now()-h>6e3?c():setTimeout(u,60)};u()}),await cv(120),wr.bake(),d2(),Ac(jt.gfx==="auto"?as:+jt.gfx),Om(),addEventListener("resize",Om),Ym(0,0,[2,1],!0),mv(),W("lb").style.width="100%",yv(),setTimeout(()=>{wr.bake()},2500),setTimeout(()=>{W("load").style.opacity=0,setTimeout(()=>W("load").remove(),700),W("menu").hidden=!1},200);let l=new URLSearchParams(location.search).get("runda");l&&(W("code").value=l,jt.name?Pc("join",l):Cr("Skriv ditt namn och tryck p\xE5 G\xE5 med."))}var cv=i=>new Promise(e=>setTimeout(e,i)),ev=()=>cv(0),Tr,Gm,Pd,Ud;function h2(){Sr=new St,Gm=rt(new Yt(.008,.01,2.2,14).translate(0,1,0),At({color:16184296,roughness:.4})),Sr.add(Gm);let i=new Ni(.56,.38,18,6).translate(.29,1.88,0);Tr=rt(i,At({color:16777215,side:Tt,roughness:.8})),Sr.add(Tr),Xt.add(Sr),Pd=new St;let e=new Jt({color:16052712,side:Tt,roughness:.7});Pd.add(new je(new Yt(.0545,.054,.1,40,1,!0).translate(0,-.075,0),e),new je(new Yt(.0545,.0545,.026,40,1,!0).translate(0,-.013,0),At({color:4864546,side:Tt})),new je(new Kr(.054,32).rotateX(-Vo/2).translate(0,-.12,0),At({color:1382426}))),Xt.add(Pd),Ud=new St,Xt.add(Ud)}var u2=i=>{let e=document.createElement("canvas");e.width=256,e.height=176;let t=e.getContext("2d");t.fillStyle="#ffd23a",t.fillRect(0,0,256,176),t.fillStyle="#1b2329",t.font="700 130px Familjen, sans-serif",t.textAlign="center",t.fillText(i,128,134);let n=new Ns(e);return n.colorSpace=Ot,n.anisotropy=8,n},bc=rt(new Yt(.0055,.0022,.034,14),At({color:16184296,roughness:.5}));bc.visible=!1;Xt.add(bc);var tv,nv;function Ym(i,e,t,n){Bt=i;let s=Bi[i];Qe=s.pins[e%4];let r=$e(...Qe);Ai={x:Qe[0],z:Qe[1],y:r},sn.cup.value.set(Qe[0],Qe[1],0);let a=s.line[1],o=s.line[s.line.length-1],l=Ci(o[1]-a[1],o[0]-a[0]);sn.sdir.value.set(fn(l),Gt(l)),Sr.position.set(Qe[0],r,Qe[1]),Pd.position.copy(Sr.position),Tr.material.map?.dispose(),Tr.material.map=u2(s.n),Tr.material.needsUpdate=!0,Sr.rotation.y=-Ci(t[1],t[0]),Ud.clear();let c=[16765498,16734774,4037631];s.tees.forEach(([d,f],p)=>{let b=s.line[1],m=Ci(b[1]-f,b[0]-d);for(let g of[-1,1]){let v=d-Gt(m)*g*2.3+fn(m)*.4,y=f+fn(m)*g*2.3+Gt(m)*.4;Ud.add(rt(new Fs(.075,24,16),At({color:c[p],roughness:.4}),v,$e(v,y)+.06,y))}});let h=s.line[s.line.length>>1],u;for(let d of Ks.group.children){d.geometry.boundingSphere||d.geometry.computeBoundingSphere();let f=d.geometry.boundingSphere.center,p=Qt(f.x-h[0],f.z-h[1]);(!u||p<u[0])&&(u=[p,f])}if(u[0]<420){tv??=new ur(xi);let d=Aa(Wn(u[1].x,h[0]-60,h[0]+60),u[1].y+1.2,u[1].z),f=It.position.clone();It.position.copy(d),It.updateMatrixWorld(),Ec.update(It,!0),wr.update(It,!0),Ks.group.visible=wa.mesh.visible=Wo.mesh.visible=Mc.mesh.visible=!1;let p=tv.fromScene(Xt,0,.5,3e3,{size:Ct?128:256,position:d});Ks.group.visible=wa.mesh.visible=Wo.mesh.visible=Mc.mesh.visible=!0,Ks.mat.envMap=p.texture,Ks.mat.needsUpdate=!0,nv?.dispose(),nv=p,It.position.copy(f),It.updateMatrixWorld(),wr.update(It,!0)}zo=!0}var gc;function d2(){gc=document.createElement("canvas"),gc.width=mt,gc.height=Zt;let i=gc.getContext("2d"),e=i.createImageData(mt,Zt),t={0:[58,88,44],1:[70,106,50],2:[120,118,66],3:[122,172,82],4:[176,222,118],5:[238,222,176],6:[58,112,150],7:[196,180,146],8:[176,214,110],9:[120,124,128]};for(let n=0;n<Zt;n++)for(let s=0;s<mt;s++){let r=t[Math.floor(Pn.c[n*2*mt*2+s*2]/20+.02)]||t[0],a=(n*mt+s)*4,o=1+Wn((Pn.h[n*mt+Vt(mt-1,s+1)]-Pn.h[n*mt+Ft(0,s-1)])*.35,-.25,.25);e.data[a]=r[0]*o,e.data[a+1]=r[1]*o,e.data[a+2]=r[2]*o,e.data[a+3]=255}i.putImageData(e,0,0);for(let n of Pn.trees)i.fillStyle=n.k?"#3f6b2c":"#25491f",i.beginPath(),i.arc(n.x-Nn,n.z-In,3.1*n.s,0,7),i.fill()}var Hn={a:0,s:1,cx:0,cy:0,w:0,h:0};function f2(){let i=W("map"),e=i.getBoundingClientRect();if(!e.width)return;let t=Vt(2,devicePixelRatio),n=i.width=e.width*t,s=i.height=e.height*t,r=i.getContext("2d"),a=Bi[Bt],o=it&&at.get(it),l=o?.pos||a.tees[Ie?.set.tee||0],h=o&&nn(...o.pos)===4||Qt(l[0]-Qe[0],l[1]-Qe[1])<60?l:a.tees[Ie?.set.tee||0],u=Qe,d=Ci(u[1]-h[1],u[0]-h[0]),f=1e9,p=-1e9,b=1e9,m=-1e9,g=fn(-d-Vo/2),v=Gt(-d-Vo/2),y=(E,P)=>[E*g-P*v,E*v+P*g],_=h===l&&h!==a.tees[Ie?.set.tee||0]?[h,u]:[...a.line,u,h];for(let E of _){let[P,I]=y(...E);f=Vt(f,P),p=Ft(p,P),b=Vt(b,I),m=Ft(m,I)}let w=h===l&&_.length===2?9:26,S=Vt(n/(p-f+w*2),s/(m-b+w*2));Object.assign(Hn,{ca:g,sa:v,s:S,cx:(f+p)/2,cy:(b+m)/2,w:n,h:s,k:t}),r.fillStyle="#33502a",r.fillRect(0,0,n,s),r.setTransform(g*S,v*S,-v*S,g*S,n/2-Hn.cx*S,s/2-Hn.cy*S),r.imageSmoothingEnabled=!0,r.drawImage(gc,Nn,In),r.setTransform(1,0,0,1,0,0);let x=(E,P)=>{let[I,D]=y(E,P);return[(I-Hn.cx)*S+n/2,(D-Hn.cy)*S+s/2]};if(He==="aim"&&o&&ee.path){r.strokeStyle="#ffd23a",r.lineWidth=2*t,r.beginPath();for(let I=0;I<ee.path.length;I+=3){let[D,F]=x(ee.path[I],ee.path[I+2]);I?r.lineTo(D,F):r.moveTo(D,F)}r.stroke();let[E,P]=x(ee.tx,ee.tz);r.beginPath(),r.arc(E,P,6*t,0,7),r.stroke()}let[M,C]=x(...Qe);r.fillStyle="#fff",r.fillRect(M-t*.7,C-14*t,1.6*t,14*t),r.fillStyle="#ff5a36",r.beginPath(),r.moveTo(M,C-14*t),r.lineTo(M+10*t,C-10*t),r.lineTo(M,C-6*t),r.fill();for(let E of at.values()){if(!E.b)continue;let[P,I]=x(E.b.x,E.b.z);r.fillStyle=E.color,r.strokeStyle="#0b2230",r.lineWidth=1.6*t,r.beginPath(),r.arc(P,I,(E.id===it?5:3.8)*t,0,7),r.fill(),r.stroke()}}W("map").addEventListener("pointerdown",i=>{if(He!=="aim")return;let e=W("map").getBoundingClientRect(),t=((i.clientX-e.left)*Hn.k-Hn.w/2)/Hn.s+Hn.cx,n=((i.clientY-e.top)*Hn.k-Hn.h/2)/Hn.s+Hn.cy,s=t*Hn.ca+n*Hn.sa,r=-t*Hn.sa+n*Hn.ca,a=at.get(it).pos,o=Qt(s-a[0],r-a[1]);if(!(o<1)){if(ee.dir=Ci(r-a[1],s-a[0]),Pt[ee.club].t!=="putter"){ee.type=0;let l=gr[nn(...a)][0],c=13;for(let h=13;h>=0&&(c=h,!(Pt[h].d*l>=o));h--);(o>Pt[ee.club].d*l*lc[ee.type].k||o<Pt[ee.club].d*l*.55)&&(ee.club=c),ee.pw=Wn(o/Go(),.05,1)}Ts()}});var Vm=class{constructor(e){this.id=e.id,this.b=null,this.pos=[0,0],this.q=[],this.t=0,this.set(e),this.mesh=zb(e.color),this.mesh.visible=!1,Xt.add(this.mesh),this.tr=Bm(e.color,5,.9,0),this.pts=[],this.look=e.look,l2(e.look).then(t=>{this.dead||(this.g=new Md(t,e.look),Xt.add(this.g.root),this.g.hide(),this.g.lk=null,this.show?.())})}set(e){this.name=e.name,this.color=e.color,this.bot=e.bot,this.done=e.done,this.s=e.s,this.on=e.on,this.sc=e.sc}free(){this.dead=!0,Xt.remove(this.mesh,this.tr),this.g?.drop2(),Sc.splice(Sc.indexOf(this.tr),1)}put(e,t){this.pos=[e,t],this.b=md(e,t),this.run=null,this.mesh.visible=!0,this.mesh.position.set(e,this.b.y,t)}stand(e,t,n){this.sh=[e,t];let s=()=>{this.g.setSwing(e,e===14?2:60),this.g.address(...this.pos,t,e,n),this.g.p=0};this.g?s():this.show=s}shoot(e,t,n,s,r){this.pts=[e,$e(e,t)+rn,t];let a=this.id===it;a||this.stand(s,n.dir,!0),this.run={s:n,x:e,z:t,club:s,end:r,t:a?0:-1.35,acc:0,hit:!1},this.g&&this.g.setSwing(s,n.sp),this.pos=[e,t],this.b=md(e,t)}step(e){let t=this.run,n=this.g;if(t&&(t.t+=e,t.t<0&&n&&(n.p=t.t<-.32?Wn((t.t+1.35)/.95,0,1):1+(t.t+.32)/.32),t.t>=0&&!t.hit&&(t.hit=!0,vm(this.b,t.s),p2(t.club,this.b,this.id===it?1:.35),g2(this.b,t.club,t.s)),t.hit)){n&&(n.p=2+t.t);let s=this.id===it&&Jm?5:1;t.acc+=e*s*(this.b.st==="air"&&t.t>.8?1.25:1);let r=null,a=0;for(;t.acc>Eo&&!r&&a++<400;)t.acc-=Eo,r=_m(this.b,Ie.wind,Ai),this.b.ev.length&&m2(this);let o=this.b,l=this.pts.length;Qt(o.x-this.pts[l-3],o.y-this.pts[l-2],o.z-this.pts[l-1])>(t.s.a?1.2:.15)&&this.pts.push(o.x,o.y,o.z),r&&(this.run=null,this.fade=3,t.end?.(r,o)),this.pts.length>6&&lv(this.tr,this.pts)}if(!t&&n&&n.p>2&&n.mode==="swing"&&(n.p+=e),this.fade?(this.fade-=e,this.tr.material.opacity=Wn(this.fade/1.4,0,.9),this.fade<=0&&(this.fade=0,this.tr.visible=!1)):this.tr.material.opacity=.9,this.b&&this.mesh.visible){let s=this.b,r=this.mesh,a=r.position.set(s.x,s.y,s.z).distanceTo(It.position),o=Ft(1,a*hv*2*(s.st==="air"?3.2:2.4)/innerHeight/rn/2);r.scale.setScalar(o),r.position.y+=(o-1)*rn,this.sh&&!this.run&&Pt[this.sh[0]].t==="wood"&&this.s===0?(r.position.y+=.026,bc.visible=this.id===it,bc.position.set(s.x,s.y-rn+.012,s.z)):this.id===it&&(bc.visible=!1);let l=Aa(s.wx,s.wy,s.wz),c=l.length();c>.1&&(s.st!=="air"?r.rotateOnWorldAxis(l.divideScalar(c),Vt(c,40)*e):r.rotateOnWorldAxis(l.divideScalar(c),Vt(c,60)*e))}if(n){let s=it&&at.get(it);if(s&&s!==this&&s.g&&this.b&&n.mode==="swing"&&!this.done){let r=!this.run&&(He==="aim"||He==="meter"||He==="fly"&&s.run&&!s.run.hit)&&Qt(this.pos[0]-s.pos[0],this.pos[1]-s.pos[1])<3.6;n.root.visible=!r}this.party&&(this.party.t+=e,this.party.on&&(n.root.visible=this.party.t<12.5||Ie?.phase!=="play"||[...at.values()].every(r=>r.done||!r.on))),n.update(e)}}},hv=.4,Jm=!1;var p2=(i,e,t)=>{let n=nn(e.x,e.z);dn("sving",t),dn(Pt[i].t==="putter"?"putt":n===5?"sand":Pt[i].t==="wood"||Pt[i].t==="hybrid"?"driver":"jarn",t)};function m2(i){let e=i.id===it?1:.3;for(let[t,n,s,r,a,o]of i.b.ev)t==="bounce"?(dn("duns",e*Vt(1,o/14)),o>4&&Id(n,s,r,a===5?15126430:a===6?10141904:6261301,a===5?26:9,a===5?1.6:.8)):t==="wood"?dn("tr\xE4",e):t==="leaf"?(dn("l\xF6v",e),Id(n,s,r,7051836,8,.8)):t==="pin"?dn("pinne",e):t==="lip"?dn("l\xE4pp",e):t==="splash"&&(dn("plask",e),Id(n,s+.1,r,13953264,60,3.4),x2(n,s,r));i.b.ev.length=0}var wc=260,ci={p:new Float32Array(wc*3),v:[],c:new Float32Array(wc*3),i:0},Rc=new bt;Rc.setAttribute("position",new Nt(ci.p.fill(-999),3));Rc.setAttribute("color",new Nt(ci.c,3));var Zm=new jr(Rc,new rr({size:.05,vertexColors:!0,sizeAttenuation:!0}));Zm.frustumCulled=!1;Xt.add(Zm);for(let i=0;i<wc;i++)ci.v.push(null);function Id(i,e,t,n,s,r){let a=new De(n);for(let o=0;o<s;o++){let l=ci.i=(ci.i+1)%wc,c=Math.random()*6.28,h=Math.random()*r*.55;ci.p.set([i,e,t],l*3),ci.c.set([a.r,a.g,a.b],l*3),ci.v[l]=[fn(c)*h,r*(.5+Math.random()),Gt(c)*h,e-.05]}Rc.attributes.color.needsUpdate=!0}var g2=(i,e,t)=>{let n=Pt[e].t,s=nn(i.x,i.z);n==="putter"||n==="wood"||Id(i.x,i.y,i.z,s===5?15126430:5533740,s===5?46:12,s===5?3:2)},Ld=[];function x2(i,e,t){for(let n=0;n<3;n++){let s=new je(new no(.9,1,48).rotateX(-Vo/2),new ii({color:14216434,transparent:!0,depthWrite:!1}));s.position.set(i,e+.06,t),s.t=-n*.22,Xt.add(s),Ld.push(s)}}function b2(i){for(let e=0;e<wc;e++){let t=ci.v[e];t&&(t[1]-=9.8*i,ci.p[e*3]+=t[0]*i,ci.p[e*3+1]+=t[1]*i,ci.p[e*3+2]+=t[2]*i,ci.p[e*3+1]<t[3]&&(ci.v[e]=null,ci.p[e*3+1]=-999))}Rc.attributes.position.needsUpdate=!0;for(let e=Ld.length;e--;){let t=Ld[e];t.t+=i;let n=Ft(0,t.t);t.scale.setScalar(.1+n*1.7),t.material.opacity=Ft(0,.5-n*.4)*(t.t>0?1:0),t.t>1.4&&(Xt.remove(t),t.geometry.dispose(),Ld.splice(e,1))}}var He="menu",ee={club:0,type:0,pw:1,dir:0,shape:0,hi:0,spin:0,max:10},vt=null,xc=()=>nn(...at.get(it).pos),bi=()=>Pt[ee.club].t==="putter",Go=()=>bi()?ee.max:gd(ee.club,ee.type)*gr[xc()][0]*(Pt[ee.club].t==="wood"&&xc()!==8&&xc()!==3?.85:1)*(xc()===5&&Pt[ee.club].t!=="wedge"?.72:1),v2=[2,4,7,12,20,35,60];function Bd(){let i=at.get(it);if(!i||Ie.phase!=="play"||i.done||i.wait)return;He="aim",Jm=!1;let[e,t]=i.pos,n=Lb(xd(Bt,e,t,Qe),Bt,e,t,Qe),s=Qt(Qe[0]-e,Qe[1]-t);Object.assign(ee,{club:n.club,type:n.type,pw:Wn(n.power,.04,1),dir:Ci(n.aim[1]-t,n.aim[0]-e),shape:0,hi:0,spin:0}),uv(s),W("shape").value=W("high").value=W("spin").value=0,Ts(!0),Rr=!1,W("shot").hidden=W("meter").hidden=!1,W("fly").className="",Zs(i.s===0&&Od()?"Dra i bilden eller klicka p\xE5 kartan f\xF6r att sikta. Tryck sedan p\xE5 Svinga.":ee.club===14?"Prickarna p\xE5 greenen r\xF6r sig \xE5t det h\xE5ll det lutar.":"")}var Od=()=>Er.get("n",0)<4,uv=i=>{let e=Ft(.6,i+(Ai.y-$e(...at.get(it).pos))*13);ee.max=v2.find(t=>t>e*1.18)||60,bi()&&(ee.pw=Wn((e+.3)/ee.max,.04,1))};function Ts(i){let e=at.get(it);if(!e||He!=="aim")return;let[t,n]=e.pos,s=nn(t,n),r=bi(),a=Pt[ee.club];ee.full=Go(),e.stand(ee.club,ee.dir,i);let o=da({...ee,power:ee.pw,dir:ee.dir,lie:s,seed:1,exact:1,miss:0});e.g&&e.g.setSwing(ee.club,o.sp);let l=[],c=Co(t,n,o,[0,0],r?Ai:null,l),h=l.length;if(r){if(jt.hjalp)l.push(c.x,c.y,c.z);else{let d=Vt(2.2,ee.pw*ee.max);l.length=0;for(let f=0;f<=12;f++){let p=t+fn(ee.dir)*d*f/12,b=n+Gt(ee.dir)*d*f/12;l.push(p,$e(p,b)+rn,b)}}for(let d=1;d<l.length;d+=3)l[d]+=.012;ee.tx=t+fn(ee.dir)*ee.pw*ee.max,ee.tz=n+Gt(ee.dir)*ee.pw*ee.max}else{let d=c.land||[c.x,c.z];ee.tx=d[0],ee.tz=d[1];let f=l.findIndex((p,b)=>b%3===0&&Qt(l[b]-t,l[b+2]-n)>=Qt(d[0]-t,d[1]-n)-.6);if(f>0&&Qt(d[0]-t,d[1]-n)>45)l.length=f+3;else for(let p=1;p<l.length;p+=3)l[p]+=.01}ee.path=l,lv(Ta.mid,l),Ei.visible=!r;let u=$e(ee.tx,ee.tz);Ei.position.set(ee.tx,u+.15,ee.tz),_2(),zo=!0,hi({t:"aim",x:t,z:n,d:ee.dir,c:ee.club})}function _2(){W("info").hidden=!1;let i=at.get(it),e=Pt[ee.club],t=bi(),[n,s]=i.pos,r=nn(n,s),a=Qt(Qe[0]-n,Qe[1]-s);W("cn").children[0].textContent=e.n,W("cn").children[1].textContent=t?"Skala "+ee.max+" m":"Full kraft "+ki(ee.full)+" m",W("types").hidden=t,W("sl").hidden=t,[...W("types").children].forEach((h,u)=>{h.setAttribute("aria-pressed",u===ee.type),h.hidden=u>1&&Pt[ee.club].t!=="wedge"});let o=(h,u,d)=>li(h)<.03?"Rakt":ki(li(h)*100)+" % "+(h<0?u:d);W("vs").textContent=o(ee.shape,"draw","fade"),W("vh").textContent=li(ee.hi)<.03?"Normal":ki(li(ee.hi)*100)+" % "+(ee.hi<0?"l\xE4gre":"h\xF6gre"),W("vb").textContent=li(ee.spin)<.03?"Normalt":ki(li(ee.spin)*100)+" % "+(ee.spin<0?"mindre":"mer"),W("dpin").textContent=a<20?a.toFixed(1).replace(".",",")+" m":ki(a)+" m";let l=Ai.y-$e(n,s);W("dh").textContent=(l>.05?"+":l<-.05?"\u2212":"")+li(l).toFixed(li(l)<10?1:0).replace(".",",")+" m",W("dl").textContent=am[r],W("mp").style.left=Ar(ee.pw);let c=t?ee.max:ee.full;W("ml").innerHTML=[.25,.5,.75,1].map(h=>`<span style="left:${Ar(h)}">${c*h<10?(c*h).toFixed(1).replace(".",","):ki(c*h)}</span>`).filter((h,u)=>li([.25,.5,.75,1][u]-ee.pw)>(innerWidth<760?.17:.125)).join("")+`<span class="p" style="left:${Ar(ee.pw)}">${c*ee.pw<10?(c*ee.pw).toFixed(1).replace(".",","):ki(c*ee.pw)} m</span>`}var Ar=i=>12+i*78+"%",Zs=i=>{W("tip").textContent=i||""};function Cc(){va(),He==="aim"?(vt={ph:1,p:0,pw:0,t:0},He="meter",W("hit").textContent="Kraft!",W("ma").style.display=W("ms").style.display="none",dn("klick"),Od()&&Zs("Tryck igen n\xE4r strecket n\xE5r kraften du vill ha.")):He==="meter"?vt.ph===1&&vt.p>.02?(vt.pw=Vt(1.08,vt.p),vt.ph=2,W("ma").style.display="block",W("ma").style.left=Ar(vt.pw),W("hit").textContent="Tr\xE4ff!",dn("klick"),Od()&&Zs("Tryck n\xE4r strecket \xE4r i den vita rutan.")):vt.ph===2&&vt.p<.5&&dv(vt.p):He==="fly"?Jm=!0:He==="watch"&&Ie?.phase==="play"&&Ie.host===it&&at.get(it).party?.t>.6?hi({t:"next"}):He==="intro"&&$m()}function dv(i){vt.ph=3;let e=bi(),t=e?.024:.018,n=i==null?1:li(i)<t?0:-Wn((li(i)-t*.5)*Math.sign(i)/.11,-1,1);vt.miss=n,W("ms").style.display="block",W("ms").style.left=Ar(i??-.11),vt.good=n===0}function y2(i){let e=at.get(it).g,t=bi(),n=t?.62:.82,s=t?1:1.55;if(vt.ph===1)vt.p+=i*n,e&&(e.p=Wn(vt.p/Ft(.15,ee.pw),0,1)),vt.p>1.09&&(vt.p=1.09,vt.t+=i,vt.t>.12&&(vt.pw=1.09,vt.ph=2,W("ma").style.display="block",W("ma").style.left=Ar(1.09),W("hit").textContent="Tr\xE4ff!"));else{vt.p-=i*s*Ft(.55,vt.pw);let r=Wn(1-vt.p/vt.pw,0,1);if(e&&(e.p=vt.ph===3&&vt.p<=0||r>=1?2:1+Ft(0,(r-.45)/.55)),vt.p<=0&&vt.ph===3)return iv();if(vt.p<-.115)return dv(null),iv()}W("mk").style.left=Ar(vt.p)}function iv(){let i=at.get(it),[e,t]=i.pos,n=Math.random()*1e9|0,s=nn(e,t),r=da({...ee,power:vt.pw,miss:vt.miss,lie:s,seed:n});He="fly",i.wait=!0,Ei.visible=Ta.mid.visible=!1,W("shot").hidden=W("meter").hidden=!0,W("hit").textContent="Svinga",W("mk").style.left=Ar(0),Zs(""),vt.good?(dn("perfekt"),ko("Perfekt tr\xE4ff","",900)):li(vt.miss)>.55&&ko(vt.miss>0?"Sen tr\xE4ff, bollen drar \xE5t h\xF6ger":"Tidig tr\xE4ff, bollen drar \xE5t v\xE4nster","",1300,1),hi({t:"shot",x:e,z:t,c:ee.club,s:r}),i.s++,i.from=[e,t],Dd=0;let a=bi();i.shoot(e,t,r,ee.club,(o,l)=>{let c=o==="water",h=o==="out",u=[l.x,l.z];c&&(u=ym(l,Qe)),h&&(u=i.from);let d=Qt(l.x-e,l.z-t),f=Qt(Qe[0]-l.x,Qe[1]-l.z);o==="hole"&&zd(i),hi({t:"rest",x:u[0],z:u[1],pen:c?"water":h?"out":0,holed:o==="hole"}),c||h?(i.s++,dn("nej"),ko(c?"I vattnet":"Utanf\xF6r banan","Ett pliktslag",1900)):o!=="hole"&&!a&&(fv(ki(d)+" m",am[nn(l.x,l.z)]+", "+(f<20?f.toFixed(1).replace(".",","):ki(f))+" m kvar"),nn(l.x,l.z)===4&&f<4&&d>30&&dn("appl\xE5d",.7));let p=i.s>=xa(Bt)&&o!=="hole";setTimeout(()=>{if(i.wait=!1,!(Ie?.phase!=="play"||i.done)){if(p){i.done=!0,ko("Max antal slag","Du g\xE5r vidare till n\xE4sta h\xE5l",2200),He="watch",Ys=0,kd(i,!1,300);return}i.put(...u),i.tr.visible=!1,i.fade=0,Bd(),Er.set("n",Er.get("n",0)+1)}},o==="hole"?10:c||h?1900:a?900:1900)})}var Dd=0,fv=(i,e)=>{W("fly").className="on",W("fly").children[0].textContent=i,W("fly").children[1].textContent=e},pv=Qt(ai.x,ai.z),Nd=ai.x/pv,Fd=ai.z/pv;function kd(i,e,t=1e3){if(i.party)return;let n=Ie.seed%9973;for(let h of i.id+Bt)n=(n*31+h.charCodeAt(0))%9973;let s=e?jb[n%4]:"sad",r=Ie.round,a=[...at.keys()].sort().indexOf(i.id),o=(a+1>>1)*(a%2?-1:1)*1.7;i.party={k:s,good:e,t:-t/1e3};let l=Qe[0]+Nd*1.6-Fd*(1.9+o+(o<0?-1.6:0)),c=Qe[1]+Fd*1.6+Nd*(1.9+o+(o<0?-1.6:0));setTimeout(()=>{if(!Ie||Ie.round!==r||i.dead||!i.party)return;let h=()=>i.g.dance(s,l,c,Ci(Nd,Fd));i.g?h():i.show=h,i.party.on=!0,i.party.x=l,i.party.z=c,i.id===it&&(e?dn("beat"):dn("ledsen"),Ie.host===it&&Zs(at.size>1?"Tryck f\xF6r att g\xE5 vidare n\xE4r alla \xE4r klara":"Tryck f\xF6r att g\xE5 vidare"))},t)}var sv=(i,e)=>i===1?"Hole in one!":{"-3":"Albatross!","-2":"Eagle!","-1":"Birdie!",0:"Par",1:"Bogey",2:"Dubbelbogey",3:"Trippelbogey"}[i-e]||i+" slag";function zd(i){if(dn("kopp"),setTimeout(()=>{Ie?.phase==="play"&&kd(i,i.s<=gi[Bt],10)},1100),i.mesh.visible=!1,i.done=!0,i.id===it){let e=i.s-gi[Bt];ko(sv(i.s,gi[Bt]),i.s+(i.s===1?" slag":" slag p\xE5 h\xE5l ")+(i.s===1?"":Bt+1),3200),e<0&&dn("fanfar"),dn("appl\xE5d",e<0?1:.6),He="watch",Ys=0}else Hm(i,sv(i.s,gi[Bt])+" p\xE5 "+i.s+" slag")}var rv;function ko(i,e,t,n){let s=W("big");s.innerHTML=Js(i)+(e?"<small>"+Js(e)+"</small>":""),s.style.fontSize=n?"30px":"",s.className="on",clearTimeout(rv),rv=setTimeout(()=>s.className="",t)}var Uo=Aa(0,60,0),Ma=Aa(),bn=Aa(),ss=Aa(),mc=0,Rr=!0,vc=!1,Ys=0,_c=0,S2={y:0,p:0},js=(i,e)=>(i.y=Ft(i.y,$e(i.x,i.z)+e),i);function mv(){let i=Mr*.012;bn.set(1048+Gt(i)*46,54+Gt(i*1.7)*3,30+fn(i)*12),ss.set(850+Gt(i)*10,22,-92)}function M2(i){let e=5,t=it&&at.get(it),n=t?.b;if(He==="menu"||!t||!n)mv(),e=1.2;else if(He==="intro"){_c+=i;let c=Bi[Bt],h=c.par===3?4.6:7,u=Wn(_c/h,0,1),d=u*u*(3-2*u),f=Qu(Bt,...Qe)[0],p=f*(1-d)+6*d,b=vo(Bt,Ft(0,p-34)),m=vo(Bt,Vt(f,p+26)),g=$e(...b)+15-6*d;bn.set(b[0],g,b[1]),ss.set(m[0],$e(...m)+1,m[1]),e=3,_c>h+.4&&$m()}else if(vc&&He!=="fly"){let c=Ci(Qe[1]-n.z,Qe[0]-n.x);bn.set(Qe[0]-fn(c)*19,Ai.y+11,Qe[1]-Gt(c)*19),js(bn,4),ss.set(Qe[0],Ai.y,Qe[1]),e=6}else if(He==="aim"||He==="meter"){let c=ee.dir+S2.y*.6,h=bi(),u=Qt(Qe[0]-n.x,Qe[1]-n.z),d=h?2.5+Vt(u,14)*.1:4.7,f=-Gt(ee.dir),p=fn(ee.dir),b=h?.55:.62;bn.set(n.x-fn(c)*d+f*b,n.y+(h?1.35+Vt(u,14)*.045:1.95),n.z-Gt(c)*d+p*b),js(bn,h?1:1.2);let m=h?Vt(u*.72,7):16;ss.set(n.x+fn(ee.dir)*m,n.y+(h?-.35:.1+Wn(($e(ee.tx,ee.tz)-n.y)/Ft(30,ee.full)*11,-1.5,3)),n.z+Gt(ee.dir)*m),e=7}else if(He==="fly"){Dd+=i;let c=Qt(n.vx,n.vz),h=n.x-t.from[0],u=n.z-t.from[1],d=Qt(h,u)||1,f=d>1?h/d:fn(ee.dir),p=d>1?u/d:Gt(ee.dir);if(ss.set(n.x,n.y,n.z),bi()){let b=Qt(Qe[0]-n.x,Qe[1]-n.z);Dd>.5&&(bn.set(n.x-fn(ee.dir)*2.3+-Gt(ee.dir)*.6,n.y+1.25,n.z-Gt(ee.dir)*2.3+fn(ee.dir)*.6),js(bn,.9)),e=3,ss.lerp(Aa(Ai.x,Ai.y,Ai.z),.25)}else if(Dd>1.05&&(t.run||n.st!=="rest")){let b=n.st==="air",m=b?15:6.5;bn.set(n.x-f*m-p*(b?2:1),n.y+(b?4.2:2.2),n.z-p*m+f*(b?2:1)),js(bn,1.8),e=2.6}else t.run||(bn.set(n.x-f*6.5-p,n.y+2.2,n.z-p*6.5+f),js(bn,1.6),e=2.4)}else if(t.party&&Ys<11.5){Ys+=i;let c=t.g?.now,h=c&&t.party.on?c.x:Qe[0],u=c&&t.party.on?c.z:Qe[1],d=Ci(Fd,Nd)+Gt(Ys*.45)*.42,f=innerWidth<innerHeight?5.6:4.3;bn.set(h+fn(d)*f,$e(h,u)+1.35,u+Gt(d)*f),js(bn,.7),ss.set(h,$e(h,u)+(t.party.on?.98:.5),u),e=3}else{Ys+=i;let c=[...at.values()].filter(u=>u.id!==it&&!u.done&&u.on&&u.b),h=c.find(u=>u.run)||c[0];if(h&&Ys>2.4){let u=h.b,d=h.sh?h.sh[1]:0,f=u.st==="air";bn.set(u.x-fn(d)*(f?14:5)-Gt(d)*1.2,u.y+(f?4:2),u.z-Gt(d)*(f?14:5)+fn(d)*1.2),js(bn,1.6),ss.set(u.x+fn(d)*3,u.y+.4,u.z+Gt(d)*3),e=2.5}else{let u=Mr*.16;bn.set(Qe[0]+fn(u)*7,Ai.y+2.4,Qe[1]+Gt(u)*7),js(bn,1.2),ss.set(Qe[0],Ai.y+.7,Qe[1]),e=1.6}}(Rr||Uo.distanceTo(bn)>260)&&(Uo.copy(bn),Ma.copy(ss),Rr=!1);let s=1-Math.exp(-e*i),r=1-Math.exp(-Ft(e,7)*i);Uo.lerp(bn,s),Ma.lerp(ss,He==="intro"||He==="menu"?s:r),js(Uo,.5),It.position.copy(Uo),It.lookAt(Ma);let a=innerWidth<innerHeight;mc=ov(mc,He==="aim"||He==="meter"?1:0,5,i);let l=He==="menu"&&innerWidth>900?-.17:0;mc>.01||l?It.setViewOffset(innerWidth,innerHeight,innerWidth*(l+mc*(a?-.12:0)),innerHeight*mc*(a?bi()?.04:.2:.07),innerWidth,innerHeight):It.view?.enabled&&It.clearViewOffset()}function $m(){if(He!=="intro")return;_c=0;let i=at.get(it);i&&!i.done?(He="aim",Bd()):He="watch"}var Ri=null,hi=i=>{Ri&&(["shot","rest","aim","give"].includes(i.t)&&(i.r=Ie.round),Ri.send(JSON.stringify(i)))};function w2(){yr=new Td("SOLO"),Ri={solo:!0,send:e=>{let t=JSON.parse(e);yr.handle(i.player,t)}};let i={send:e=>queueMicrotask(()=>gv(JSON.parse(e)))};Ri.pw=i,yr.join(i,{name:jt.name||"Du",color:jt.color,look:jt.look})}var yc=0,T2=null;function Pc(i,e){Cr("Ansluter\u2026"),T2={t:i,code:e};let t;try{t=new WebSocket((location.protocol==="https:"?"wss://":"ws://")+location.host+"/ws")}catch{return Um()}let n=!1,s=setTimeout(()=>{n||(t.close(),Um())},9e3);t.onopen=()=>{n=!0,clearTimeout(s),yc=0,Ri={send:a=>{t.readyState===1&&t.send(a)},w:t},t.send(JSON.stringify({t:i,code:e,name:jt.name||"Spelare",color:jt.color,look:jt.look,token:Er.get("tok",{})[e]}))},t.onmessage=a=>gv(JSON.parse(a.data)),t.onclose=()=>{if(clearTimeout(s),!n)return Um();Ri?.w===t&&!t.bye&&(Ri=null,Ie&&yc++<8?(W("dead").textContent="Tappade kontakten, f\xF6rs\xF6ker igen\u2026",setTimeout(()=>Pc("join",Ie.code),1200*yc)):Ic("Tappade kontakten med rundan."))},t.onerror=()=>{};let r=setInterval(()=>{if(t.readyState>1)return clearInterval(r);t.readyState===1&&t.send('{"t":"ping"}')},2e4)}var Um=()=>{if(Ie&&yc++<8)return setTimeout(()=>Pc("join",Ie.code),1500*yc);Cr("Online fungerar n\xE4r spelet ligger p\xE5 sin egen server. H\xE4r kan du spela sj\xE4lv eller mot datorn.")},Cr=i=>W("msg").textContent=i||"";function gv(i){let e=i.id&&at.get(i.id);if(i.t==="joined"){if(it=i.id,!Ri?.solo){let t=Er.get("tok",{});t[i.code]=i.token,Er.set("tok",t),history.replaceState(null,"","?runda="+i.code)}}else if(i.t==="error")Cr(i.msg),i.code==="noroom"&&Ie&&Ic(i.msg);else if(i.t==="state")A2(i);else if(i.t==="aim")e&&!e.run&&!e.done&&(Qt(e.pos[0]-i.x,e.pos[1]-i.z)>.3&&e.put(i.x,i.z),e.stand(i.c,i.d,!1),e.seen=Mr);else if(i.t==="shot")e&&(e.next=null,Qt(e.pos[0]-i.x,e.pos[1]-i.z)>.05&&e.put(i.x,i.z),e.shoot(i.x,i.z,i.s,i.c,t=>{t==="hole"&&zd(e),e.next&&(e.next(),e.next=null)}));else if(i.t==="s")e&&(e.s=Ft(e.s,i.s),Wm());else if(i.t==="rest"){if(!e||(e.s=i.s,Wm(),e.id===it))return;let t=()=>{i.done?(e.done=!0,e.mesh.visible=!1,setTimeout(()=>{Ie?.phase==="play"&&e.done&&kd(e,i.holed&&e.s<=gi[Bt],10)},1200)):e.put(i.x,i.z),i.pen&&Hm(e,i.pen==="water"?"i vattnet":"utanf\xF6r banan"),e.think=0};e.run?e.next=t:t()}else i.t==="chat"&&Hm(i,i.s)}function Hm(i,e){let t=document.createElement("p");for(t.innerHTML=`<b style="color:${/^#[0-9a-f]{6}$/i.test(i.color)?i.color:"#fff"}">${Js(i.name)}</b> ${Js(e)}`,W("cl").append(t);W("cl").children.length>5;)W("cl").firstChild.remove();setTimeout(()=>t.remove(),12e3)}function A2(i){let e=!Ie,t=Ie;Ie=i,W("dead").textContent="",Ie.off=Date.now()-i.now;let n=new Set(i.pl.map(r=>r.id));for(let[r,a]of at)(!n.has(r)||i.pl.find(o=>o.id===r).look!==a.look)&&(a.free(),at.delete(r));for(let r of i.pl){let a=at.get(r.id);a?a.set({...r,done:a.run?a.done:r.done,s:Ft(r.s,a.run?a.s:0)}):at.set(r.id,new Vm(r))}let s=i.phase==="play";if(i.phase==="lobby"){P2(),!e&&t.phase!=="lobby"&&(He="menu",Rr=!0),W("hud").hidden=!0,W("menu").hidden=!1,W("card").hidden=!0;for(let r of at.values())r.mesh.visible=!1,r.tr.visible=!1,r.g?.hide(),r.b=null,r.show=null;return}W("menu").hidden=!0,W("hud").hidden=!1,s&&i.round!==zm&&(zm=i.round,E2(i)),!s&&(!t||t.phase!==i.phase)&&(qm(!0),He="watch",W("shot").hidden=W("meter").hidden=!0,Zs(""),i.phase==="end"&&(dn("appl\xE5d"),dn("fanfar"))),Wm(),C2(),W("card").hidden||qm(!s)}function E2(i){W("card").hidden=!0,vc=!1,Ym(i.hole,i.seed,i.wind);let e=Bi[Bt].tees[i.set.tee],t=Bi[Bt].line[1],n=Ci(t[1]-e[1],t[0]-e[0]),s=0;for(let r of i.pl){let a=at.get(r.id);a.wait=!1,a.run=null,a.next=null,a.done=r.done,a.party=null,a.tr.visible=!1,a.fade=0,a.think=0,a.g?.hide(),a.show=null;let o=(s+1>>1)*(s%2?1:-1)*.7;s++,r.pos&&r.s?a.put(...r.pos):a.put(e[0]-Gt(n)*o,e[1]+fn(n)*o),r.done&&(a.mesh.visible=!1)}W("shot").hidden=W("meter").hidden=W("info").hidden=!0,W("fly").className="",at.get(it).s?(He="aim",Rr=!0,Bd()):(He="intro",_c=0,Rr=!0,ko("H\xE5l "+(Bt+1),"Par "+gi[Bt]+", "+Bi[Bt].len[i.set.tee]+" meter",3e3),Zs("Tryck f\xF6r att hoppa fram till utslaget"))}function R2(i){if(!(!Ie||Ie.phase!=="play"||Ie.host!==it))for(let e of at.values()){if(!e.bot||e.done||e.run||e.next||!e.b||He==="intro")continue;if(e.think=(e.think||0)+i,e.wt||(e.wt=2.5+Math.random()*4),e.think<e.wt){if(!e.up&&e.think>.6&&e.g){e.up=1;let o=xd(Bt,...e.pos,Qe);e.stand(o.club,Ci(o.aim[1]-e.pos[1],o.aim[0]-e.pos[0]),!0)}continue}e.wt=e.up=0,e.think=0;let[t,n]=e.pos,s=Db(e,Bt,t,n,Qe,Ie.wind,Math.random()*1e9|0),r=e.id,a=Ie.round;hi({t:"shot",as:r,x:t,z:n,c:s.club,s:s.s}),e.shoot(t,n,s.s,s.club,(o,l)=>{if(!Ie||Ie.round!==a||Ie.phase!=="play")return;let c=o==="water",h=o==="out",u=c?ym(l):h?[t,n]:[l.x,l.z];o==="hole"&&(e.s=Ft(e.s,1),zd(e)),hi({t:"rest",as:r,x:u[0],z:u[1],pen:c?"water":h?"out":0,holed:o==="hole"})})}}function C2(){let i=at.get(it);W("hn").textContent=Bt+1,W("hp").textContent="Par "+gi[Bt]+", index "+Jb[Bt],W("hl").textContent=Bi[Bt].len[Ie.set.tee]+" meter";let e=Qt(...Ie.wind);W("wv").textContent=e.toFixed(1).replace(".",",")+" m/s"}function Wm(){if(!Ie)return;let i=[...at.values()].map(t=>{let[n,s]=is(t);return{p:t,v:s}}).sort((t,n)=>t.v-n.v);W("board").innerHTML=i.map(({p:t,v:n})=>`<li class="${t.id===it?"me":""}"><i style="background:${t.color}"></i><span>${Js(t.name)}</span><span>${t.done?"klar":Ie.phase==="play"?t.s+" slag":""}</span><b>${Ad(n)}</b></li>`).join("");let e=at.get(it);W("hs").textContent=e?e.done?"":"Slag "+(e.s+1):""}function qm(i){let e=pc[Ie.set.r].l,t=[e.filter(o=>o<9),e.filter(o=>o>8)].filter(o=>o.length),n=Ie.host===it,s=(o,l)=>{if(o==null)return"";let c=o-gi[l];return`<s class="${c<=-2?"e":c===-1?"b":c===1?"o":c>1?"d":""}">${o}</s>`},r=[...at.values()].sort((o,l)=>is(o)[1]-is(l)[1]),a="<h2>Scorekort</h2>";if(Ie.phase==="end"){let o=r.filter(l=>is(l)[1]===is(r[0])[1]);a+=`<p class="win">${r.length>1?(o.length>1?"Delad seger: "+o.map(l=>Js(l.name)).join(" och "):Js(o[0].name)+" vinner")+" p\xE5 "+is(o[0])[0]+" slag":"Du gick p\xE5 "+is(r[0])[0]+" slag, "+(is(r[0])[1]?Ad(is(r[0])[1])+" mot par":"precis par")}</p>`}a+='<div class="sc"><table><tr class="h"><th>H\xE5l</th>'+t.map(o=>o.map(l=>`<td class="${Ie.phase!=="end"&&l===Bt?"on":""}">${l+1}</td>`).join("")+`<td class="sum">${t.length>1?o[0]<9?"Ut":"In":""}</td>`).join("")+'<td class="sum">Totalt</td><td class="sum">Mot par</td></tr><tr><th>Par</th>'+t.map(o=>o.map(l=>`<td>${gi[l]}</td>`).join("")+`<td class="sum">${o.reduce((l,c)=>l+gi[c],0)}</td>`).join("")+`<td class="sum">${e.reduce((o,l)=>o+gi[l],0)}</td><td class="sum"></td></tr>`+r.map(o=>{let l=is(o);return`<tr><th><i style="display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:8px;background:${o.color}"></i>${Js(o.name)}</th>`+t.map(c=>c.map(h=>`<td>${s(o.sc[h],h)}</td>`).join("")+`<td class="sum">${c.reduce((h,u)=>h+(o.sc[u]||0),0)||""}</td>`).join("")+`<td class="sum">${l[0]||""}</td><td class="sum">${l[2]?Ad(l[1]):""}</td></tr>`}).join("")+'</table></div><div class="btn">',Ie.phase==="result"?a+=n?'<button class="go" data-a="next">N\xE4sta h\xE5l</button><span id="cd"></span>':'<span id="cd"></span>':Ie.phase==="end"?a+=(n?'<button class="go" data-a="lobby">Ny runda</button>':"<span>V\xE4ntar p\xE5 att v\xE4rden startar en ny runda</span>")+'<button data-a="home">Till startsidan</button>':a+='<button data-a="close">St\xE4ng</button>',W("card").innerHTML=a+"</div>",W("card").hidden=!1}W("card").onclick=i=>{let e=i.target.dataset.a;e==="close"?W("card").hidden=!0:e==="home"?Ic():e&&hi({t:e})};function P2(){let i=Ie.host===it,e=Ri?.solo;W("home").hidden=!0,W("lobby").hidden=!1,W("inv").hidden=e,W("lcode").textContent=Ie.code,W("plist").innerHTML=Ie.pl.map(n=>`<li><img src="assets/face_${ba.includes(n.look)?n.look:"m1"}.webp" alt=""><i style="background:${n.color}"></i><span>${Js(n.name)}</span><small>${n.bot?["","L\xE4tt","Medel","Sv\xE5r"][n.bot]:n.id===Ie.host&&!e?"V\xE4rd":""}</small>${n.bot&&i?`<button data-x="${n.id}">Ta bort</button>`:""}</li>`).join(""),W("bots").hidden=!i||Ie.pl.length>7;let t=(n,s,r)=>W(n).innerHTML=s.map((a,o)=>`<button data-k="${r}" data-i="${o}" aria-pressed="${Ie.set[r]===o}" ${i?"":"disabled"}>${a}</button>`).join("");t("sr",pc.map(n=>n.n),"r"),t("st",Hx,"tee"),t("sw",Zb,"wind"),W("bstart").hidden=!i,Cr("")}W("lobby").onclick=i=>{let e=i.target.dataset;e.x?hi({t:"unbot",id:e.x}):e.k?hi({t:"set",[e.k]:+e.i}):e.l&&hi({t:"bot",lv:+e.l})};W("bstart").onclick=()=>{va(),hi({t:"start"})};var xv=()=>(jt.name=W("name").value.trim().slice(0,14),Ho(),jt.name?!0:(W("name").focus(),Cr("Skriv ditt namn f\xF6rst, s\xE5 vet polarna vem du \xE4r."),!1));W("bsolo").onclick=()=>{jt.name=W("name").value.trim().slice(0,14),Ho(),va(),w2()};W("bonline").onclick=()=>{va(),xv()&&Pc("create")};W("fjoin").onsubmit=i=>{i.preventDefault(),va();let e=W("code").value.trim().toUpperCase();xv()&&(e.length===5?Pc("join",e):Cr("Koden har fem tecken."))};W("bcopy").onclick=async()=>{let i=location.origin+location.pathname+"?runda="+Ie.code;try{await navigator.clipboard.writeText(i),W("bcopy").textContent="Kopierad"}catch{W("bcopy").textContent="Skicka koden i st\xE4llet"}setTimeout(()=>W("bcopy").textContent="Kopiera l\xE4nk",2e3)};W("bleave").onclick=()=>Ic();function Ic(i){if(hi({t:"leave"}),Ri?.w&&(Ri.w.bye=1,Ri.w.close()),yr){for(let e in yr.timers)clearTimeout(yr.timers[e]);yr=null}Ri=null,Ie=null,it=null,zm=-1;for(let e of at.values())e.free();at.clear(),He="menu",Rr=!0,Ei.visible=Ta.mid.visible=!1,W("hud").hidden=W("lobby").hidden=W("card").hidden=W("opts").hidden=W("clubs").hidden=!0,W("menu").hidden=W("home").hidden=!1,W("cl").innerHTML="",history.replaceState(null,"",location.pathname),Cr(i)}W("name").value=jt.name;W("looks").innerHTML=ba.map(i=>`<button data-l="${i}" aria-label="Golfare ${i}" style="background-image:url(assets/face_${i}.webp)" aria-pressed="${i===jt.look}"></button>`).join("");W("looks").onclick=i=>{let e=i.target.dataset.l;if(e){jt.look=e,Ho();for(let t of W("looks").children)t.setAttribute("aria-pressed",t.dataset.l===e)}};W("types").innerHTML=lc.map((i,e)=>`<button data-i="${e}">${i.n}</button>`).join("");W("types").onclick=i=>{let e=i.target.dataset.i;if(e==null||He!=="aim")return;let t=ee.full*ee.pw;ee.type=+e,ee.pw=Wn(t/Go(),.1,1),Ts()};var Tc=i=>{if(He!=="aim")return;let e=ee.full*ee.pw,t=bi();ee.club=Wn(i,0,14),Pt[ee.club].t!=="wedge"&&ee.type>1&&(ee.type=0),bi()?uv(Qt(Qe[0]-at.get(it).pos[0],Qe[1]-at.get(it).pos[1])):ee.pw=t||e>Go()*.97||e<Go()*.8?1:Wn(e/Go(),.1,1),Ts(),dn("klick")};W("cp").onclick=()=>Tc(ee.club-1);W("cm").onclick=()=>Tc(ee.club+1);W("cn").onclick=()=>{if(He!=="aim")return;let i=gr[xc()][0];W("clubs").innerHTML="<h2>V\xE4lj klubba</h2><div>"+Pt.map((e,t)=>`<button data-i="${t}" aria-pressed="${t===ee.club}">${e.n}<span>${e.t==="putter"?"":ki(e.d*i)+" m"}</span></button>`).join("")+"</div>",W("clubs").hidden=!1};W("clubs").onclick=i=>{let e=i.target.closest("button");e&&(W("clubs").hidden=!0,Tc(+e.dataset.i))};for(let[i,e]of[["shape","shape"],["high","hi"],["spin","spin"]])W(i).oninput=t=>{ee[e]=+t.target.value/100,li(ee[e])<.05&&(ee[e]=0),Ts()},W(i).ondblclick=t=>{t.target.value=0,ee[e]=0,Ts()},W(i).onchange=()=>W("c").focus();W("hit").onpointerdown=i=>{i.preventDefault(),Cc()};W("hit").onclick=i=>{i.detail===0&&Cc()};W("tcard").onclick=()=>{W("card").hidden?qm(Ie.phase!=="play"):Ie.phase==="play"&&(W("card").hidden=!0)};W("tgreen").onclick=()=>{vc=!vc,W("tgreen").textContent=vc?"Tillbaka":"Se greenen"};W("tset").onclick=()=>{W("opts").hidden=!W("opts").hidden,W("opts").innerHTML=`<h2>Meny</h2><label><input type="checkbox" id="os" ${jt.sound?"checked":""}>Ljud</label><label><input type="checkbox" id="oh" ${jt.hjalp?"checked":""}>Visa puttens linje (l\xE4ttare)</label><div class="f" style="margin-top:12px">Grafik<div class="seg" id="og">${[["auto","Auto"],["3","H\xF6gsta"],["2","H\xF6g"],["1","Medel"],["0","L\xE5g"]].map(([i,e])=>`<button data-g="${i}" aria-pressed="${String(jt.gfx)===i}">${e}</button>`).join("")}</div></div><p>Piltangenter: sikta och \xE4ndra kraft. Q och E: byt klubba. A och D: draw och fade. Mellanslag: svinga. G: se greenen. Tab: scorekort.</p><div class="btn"><button data-a="give">Ge upp h\xE5let</button><button data-a="home">L\xE4mna rundan</button><button class="go" data-a="x">Forts\xE4tt spela</button></div>`,W("os").onchange=i=>{jt.sound=i.target.checked,Fm(jt.sound),Ho()},W("oh").onchange=i=>{jt.hjalp=i.target.checked,Ho(),Ts()}};W("opts").onclick=i=>{let e=i.target.dataset.g;if(e){jt.gfx=e,Ho(),Ac(e==="auto"?Ct?1:3:+e),Oo=60,Bo=0,ya=null,jm=!1;for(let n of W("og").children)n.setAttribute("aria-pressed",n.dataset.g===e)}let t=i.target.dataset.a;t&&(W("opts").hidden=!0,t==="home"&&Ic(),t==="give"&&He==="aim"&&(hi({t:"give"}),at.get(it).done=!0,He="watch",Ys=0,kd(at.get(it),!1,200),W("shot").hidden=W("meter").hidden=!0,Ei.visible=Ta.mid.visible=!1,Zs("")))};Fm(jt.sound);W("chat").onsubmit=i=>{i.preventDefault();let e=W("ci").value.trim();e&&hi({t:"chat",s:e}),W("ci").value="",W("ci").blur()};var _r=null;W("c").addEventListener("pointerdown",i=>{va(),W("clubs").hidden=!0,He==="aim"?(_r={x:i.clientX,y:i.clientY,d:ee.dir,p:ee.pw},W("c").setPointerCapture(i.pointerId)):Cc()});W("c").addEventListener("pointermove",i=>{if(!_r||He!=="aim")return;let e=bi()?.0011:.0016;ee.dir=_r.d+(i.clientX-_r.x)*e,ee.pw=Wn(_r.p-(i.clientY-_r.y)*.0028,.03,1),Ts()});for(let i of["pointerup","pointercancel"])W("c").addEventListener(i,()=>{_r&&Od()&&He==="aim"&&at.get(it)?.s===0&&Zs("V\xE4lj klubba och skruv till v\xE4nster. Svinga n\xE4r du \xE4r n\xF6jd."),_r=null});var rs={};addEventListener("keydown",i=>{if(/INPUT/.test(i.target.tagName)&&i.target.type!=="range")return;if(i.key===" "){i.preventDefault(),!i.repeat&&Ie&&Cc();return}if(!Ie||W("hud").hidden)return;i.key==="Tab"&&(i.preventDefault(),i.repeat||W("tcard").click()),rs[i.key.toLowerCase()]=1,i.key.startsWith("Arrow")&&i.preventDefault();let e=i.key.toLowerCase();e==="q"&&Tc(ee.club-1),e==="e"&&Tc(ee.club+1),e==="g"&&!i.repeat&&W("tgreen").click(),e==="escape"&&(W("clubs").hidden=W("opts").hidden=!0),e==="enter"&&W("ci").focus()});addEventListener("keyup",i=>{rs[i.key.toLowerCase()]=0});addEventListener("blur",()=>{for(let i in rs)rs[i]=0});function I2(i){if(He!=="aim")return;let e=0,t=rs.shift?.25:1;rs.arrowleft&&(ee.dir-=i*.35*t,e=1),rs.arrowright&&(ee.dir+=i*.35*t,e=1),rs.arrowup&&(ee.pw=Vt(1,ee.pw+i*.4*t),e=1),rs.arrowdown&&(ee.pw=Ft(.03,ee.pw-i*.4*t),e=1),rs.a&&(ee.shape=Ft(-1,ee.shape-i),W("shape").value=ee.shape*100,e=1),rs.d&&(ee.shape=Vt(1,ee.shape+i),W("shape").value=ee.shape*100,e=1),e&&Ts()}var Xm=0,Oo=60,Bo=0,bv=!1,av=0;function vv(i){Mr+=i,la.value=Mr%3600,I2(i),He==="meter"&&y2(i);for(let c of at.values())c.step(i);R2(i),b2(i),M2(i),hv=Math.tan(It.fov/2*Vo/180);let e=it&&at.get(it),t=e?.b&&He!=="watch"&&He!=="intro"?e.b:{x:Ma.x,y:Ma.y,z:Ma.z},n=sn.focus.value;n.set(t.x,$e(t.x,t.z),t.z),Sa.follow(n),sn.grid.value=ov(sn.grid.value,e&&Ie?.phase==="play"&&(He==="aim"||He==="meter"||He==="fly")&&nn(...e.pos)===4&&!e.done?1:0,6,i),It.updateMatrixWorld(),Ec.update(It),wr.update(It),wa.update(It.position),Wo.update(It.position),Mc.update(It.position);let s=Sr.position.distanceTo(It.position),r=e?.b&&Qt(e.b.x-Qe[0],e.b.z-Qe[1]),a=Wn(s/95,1,2.6);Tr.scale.set(a,1,1),Gm.scale.set(a*1.2,1,a*1.2);let o=Ie?Qt(...Ie.wind):3,l=Tr.geometry.attributes.position;if(s<260){for(let c=0;c<l.count;c++){let h=l.getX(c);l.setZ(c,Gt(h*13-Mr*(4+o))*.05*Vt(1,h*3))}l.needsUpdate=!0,s<40&&Tr.geometry.computeVertexNormals()}if(Ei.visible&&Ei.scale.setScalar(Ft(1.6,Ei.position.distanceTo(It.position)*.022)*(1+Gt(Mr*4)*.04)),W("hud").classList.toggle("party",He==="watch"&&!!e?.party&&Ys<11.5&&Ie?.phase==="play"),Ie&&!W("hud").hidden){let c=new R;It.getWorldDirection(c);let h=Ci(Ie.wind[1],Ie.wind[0])-Ci(c.z,c.x);W("wa").setAttribute("transform",`rotate(${(h*57.296).toFixed(1)})`);let u=fn(h),d=Gt(h),f=Qt(...Ie.wind);if(W("wt").textContent=f<.5?"N\xE4stan vindstilla":li(u)>.75?u>0?"Medvind":"Motvind":li(u)<.35?d>0?"\xC5t h\xF6ger":"\xC5t v\xE4nster":(u>0?"Med, ":"Mot, ")+(d>0?"\xE5t h\xF6ger":"\xE5t v\xE4nster"),((av+=i)>.12||zo)&&(av=0,([...at.values()].some(p=>p.run)||zo)&&(f2(),zo=!1)),He==="fly"&&e?.run&&!bi()&&e.run.hit&&fv(ki(Qt(e.b.x-e.from[0],e.b.z-e.from[1]))+" m","H\xF6jd "+Ft(0,ki(e.b.y-$e(...e.from)))+" m"),Ie.deadline){let p=Ft(0,Math.ceil((Ie.deadline+Ie.off-Date.now())/1e3));Ie.phase==="result"&&W("cd")&&(W("cd").textContent="N\xE4sta h\xE5l om "+p+" s"),Ie.phase==="play"&&(W("dead").textContent=p<120&&e&&!e.done?"Skynda p\xE5, "+p+" s kvar":"")}}_v()}var L2=()=>[Ei,Ta?.mid,...Sc,Zm,Ks.group,wa.mesh,Wo.mesh,Mc.mesh].filter(Boolean);function _v(){window.__golf.mute||(as>=3?km.render(Xt,It,Ks,L2(),!0):km.render(Xt,It,Ks,[],!1),as>=1?Km.render(Xt,It,as>=2,as>=2):xi.render(Xt,It))}function yv(i=0){if(requestAnimationFrame(yv),bv)return;let e=(i-Xm)/1e3||.016;if(Xm=i,!document.hidden&&(vv(Vt(.05,Ft(.001,e))),e<.12)){Oo+=(1/Ft(e,.004)-Oo)*.04;let t=as>=2?48:36;jt.gfx==="auto"&&Mr>7&&!jm&&He!=="intro"&&(ya?(ya.t+=e)>5&&(Oo<ya.f*1.15&&(jm=!0,Ac(ya.from)),ya=null,Bo=0):as>0&&Oo<t?(Bo+=e)>4&&(ya={from:as,f:Oo,t:0},Bo=0,Ac(as-1)):Bo=Ft(0,Bo-e))}}var ya=null,jm=!1,as=Ct?1:3;function Ac(i){as=i;let e=devicePixelRatio;_a=[Ft(.75,Vt(e,1)*.85),Vt(e,1.25),Vt(e,1.5),Vt(2,Ft(e,1.25))][i],i>1&&(_a=Ft(Vt(1,e),Vt(_a,i2(34e5/(innerWidth*innerHeight))))),Ct&&(_a=Vt(_a,1.5)),xi.setPixelRatio(_a),Om();let t=[.22,.45,.75,1][i];wa.n=(Ct?14e3:13e4)*t,Wo.n=(Ct?5e3:7e4)*t,wr.range=Ct?[16*t,45]:[[14,24,34,42][i],[55,85,120,150][i]],Ec.q=[.6,.8,1,1.15][i];let n=Ct?1024:[1024,2048,4096,4096][i];Sa.sun.shadow.mapSize.x!==n&&(Sa.sun.shadow.mapSize.setScalar(n),Sa.sun.shadow.map?.dispose(),Sa.sun.shadow.map=null)}document.addEventListener("visibilitychange",()=>{Xm=performance.now()});window.__golf={lie:nn,sinkTest:i=>zd(i),sc:Xt,cam:It,rd:xi,frame:vv,aim:ee,P:at,U:sn,get fo(){return wr},get ter(){return Ec},get gra(){return wa},get bild(){return Km},get tier(){return as},setTier:i=>Ac(i),draw:()=>_v(),get q(){return r2},get sun(){return Sa},get S(){return Ie},get mode(){return He},set mode(i){He=i},get me(){return at.get(it)},get pin(){return Qe},get cup(){return Ai},get met(){return vt},set still(i){bv=i},set snap(i){Rr=i},cp:Uo,cl:Ma,re:Ts,hit:Cc,myTurn:Bd,endIntro:$m,setHole:Ym,send:hi,room:()=>yr};c2().catch(i=>{console.error(i),document.querySelector("#load p").textContent="Banan gick inte att ladda. Ladda om sidan och f\xF6rs\xF6k igen."});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
