import{r as jl}from"./config-D1U23iK4.js";/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ia="174",Ci={ROTATE:0,DOLLY:1,PAN:2},Ai={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Kl=0,ja=1,$l=2,sl=1,Jl=2,_n=3,Tn=0,Oe=1,vn=2,Sn=0,ei=1,Fn=2,Ka=3,$a=4,tc=5,Kn=100,ec=101,nc=102,ic=103,rc=104,sc=200,ac=201,oc=202,lc=203,Gs=204,Vs=205,cc=206,uc=207,hc=208,dc=209,fc=210,pc=211,mc=212,gc=213,_c=214,Ws=0,Xs=1,Qs=2,Ii=3,Ys=4,qs=5,Zs=6,js=7,al=0,vc=1,xc=2,On=0,ol=1,ll=2,cl=3,Ua=4,ul=5,hl=6,dl=7,fl=300,Ui=301,Ni=302,Ks=303,$s=304,ns=306,Js=1e3,Jn=1001,ta=1002,an=1003,Mc=1004,mr=1005,hn=1006,cs=1007,ti=1008,bn=1009,pl=1010,ml=1011,ar=1012,Na=1013,ii=1014,xn=1015,yn=1016,Fa=1017,Oa=1018,Fi=1020,gl=35902,_l=1021,vl=1022,sn=1023,xl=1024,Ml=1025,Pi=1026,Oi=1027,Sl=1028,Ba=1029,yl=1030,za=1031,ka=1033,Gr=33776,Vr=33777,Wr=33778,Xr=33779,ea=35840,na=35841,ia=35842,ra=35843,sa=36196,aa=37492,oa=37496,la=37808,ca=37809,ua=37810,ha=37811,da=37812,fa=37813,pa=37814,ma=37815,ga=37816,_a=37817,va=37818,xa=37819,Ma=37820,Sa=37821,Qr=36492,ya=36494,Ea=36495,El=36283,Ta=36284,ba=36285,Aa=36286,Sc=3200,yc=3201,Ec=0,Tc=1,Nn="",Ze="srgb",Bi="srgb-linear",$r="linear",oe="srgb",ui=7680,Ja=519,bc=512,Ac=513,wc=514,Tl=515,Rc=516,Cc=517,Pc=518,Dc=519,to=35044,eo="300 es",Mn=2e3,Jr=2001;class ai{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const r=n[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}}const be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let no=1234567;const er=Math.PI/180,or=180/Math.PI;function Hi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(be[i&255]+be[i>>8&255]+be[i>>16&255]+be[i>>24&255]+"-"+be[t&255]+be[t>>8&255]+"-"+be[t>>16&15|64]+be[t>>24&255]+"-"+be[e&63|128]+be[e>>8&255]+"-"+be[e>>16&255]+be[e>>24&255]+be[n&255]+be[n>>8&255]+be[n>>16&255]+be[n>>24&255]).toLowerCase()}function Zt(i,t,e){return Math.max(t,Math.min(e,i))}function Ha(i,t){return(i%t+t)%t}function Lc(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function Ic(i,t,e){return i!==t?(e-i)/(t-i):0}function nr(i,t,e){return(1-e)*i+e*t}function Uc(i,t,e,n){return nr(i,t,1-Math.exp(-e*n))}function Nc(i,t=1){return t-Math.abs(Ha(i,t*2)-t)}function Fc(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Oc(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Bc(i,t){return i+Math.floor(Math.random()*(t-i+1))}function zc(i,t){return i+Math.random()*(t-i)}function kc(i){return i*(.5-Math.random())}function Hc(i){i!==void 0&&(no=i);let t=no+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Gc(i){return i*er}function Vc(i){return i*or}function Wc(i){return(i&i-1)===0&&i!==0}function Xc(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Qc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Yc(i,t,e,n,r){const s=Math.cos,a=Math.sin,o=s(e/2),l=a(e/2),c=s((t+n)/2),f=a((t+n)/2),u=s((t-n)/2),d=a((t-n)/2),p=s((n-t)/2),g=a((n-t)/2);switch(r){case"XYX":i.set(o*f,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*f,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*f,o*c);break;case"XZX":i.set(o*f,l*g,l*p,o*c);break;case"YXY":i.set(l*p,o*f,l*g,o*c);break;case"ZYZ":i.set(l*g,l*p,o*f,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function bi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ce(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const zt={DEG2RAD:er,RAD2DEG:or,generateUUID:Hi,clamp:Zt,euclideanModulo:Ha,mapLinear:Lc,inverseLerp:Ic,lerp:nr,damp:Uc,pingpong:Nc,smoothstep:Fc,smootherstep:Oc,randInt:Bc,randFloat:zc,randFloatSpread:kc,seededRandom:Hc,degToRad:Gc,radToDeg:Vc,isPowerOfTwo:Wc,ceilPowerOfTwo:Xc,floorPowerOfTwo:Qc,setQuaternionFromProperEuler:Yc,normalize:Ce,denormalize:bi};class Dt{constructor(t=0,e=0){Dt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*r+t.x,this.y=s*r+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Qt{constructor(t,e,n,r,s,a,o,l,c){Qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c)}set(t,e,n,r,s,a,o,l,c){const f=this.elements;return f[0]=t,f[1]=r,f[2]=o,f[3]=e,f[4]=s,f[5]=l,f[6]=n,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],f=n[4],u=n[7],d=n[2],p=n[5],g=n[8],S=r[0],m=r[3],h=r[6],T=r[1],b=r[4],y=r[7],L=r[2],A=r[5],E=r[8];return s[0]=a*S+o*T+l*L,s[3]=a*m+o*b+l*A,s[6]=a*h+o*y+l*E,s[1]=c*S+f*T+u*L,s[4]=c*m+f*b+u*A,s[7]=c*h+f*y+u*E,s[2]=d*S+p*T+g*L,s[5]=d*m+p*b+g*A,s[8]=d*h+p*y+g*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return e*a*f-e*o*c-n*s*f+n*o*l+r*s*c-r*a*l}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],u=f*a-o*c,d=o*l-f*s,p=c*s-a*l,g=e*u+n*d+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const S=1/g;return t[0]=u*S,t[1]=(r*c-f*n)*S,t[2]=(o*n-r*a)*S,t[3]=d*S,t[4]=(f*e-r*l)*S,t[5]=(r*s-o*e)*S,t[6]=p*S,t[7]=(n*l-c*e)*S,t[8]=(a*e-n*s)*S,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-r*c,r*l,-r*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(us.makeScale(t,e)),this}rotate(t){return this.premultiply(us.makeRotation(-t)),this}translate(t,e){return this.premultiply(us.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const us=new Qt;function bl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ts(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function qc(){const i=ts("canvas");return i.style.display="block",i}const io={};function Zn(i){i in io||(io[i]=!0,console.warn(i))}function Zc(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function jc(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Kc(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ro=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),so=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $c(){const i={enabled:!0,workingColorSpace:Bi,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===oe&&(r.r=En(r.r),r.g=En(r.g),r.b=En(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===oe&&(r.r=Di(r.r),r.g=Di(r.g),r.b=Di(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Nn?$r:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Bi]:{primaries:t,whitePoint:n,transfer:$r,toXYZ:ro,fromXYZ:so,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ze},outputColorSpaceConfig:{drawingBufferColorSpace:Ze}},[Ze]:{primaries:t,whitePoint:n,transfer:oe,toXYZ:ro,fromXYZ:so,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ze}}}),i}const Jt=$c();function En(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Di(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let hi;class Jc{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{hi===void 0&&(hi=ts("canvas")),hi.width=t.width,hi.height=t.height;const n=hi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=hi}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ts("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=En(s[a]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(En(e[n]/255)*255):e[n]=En(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let tu=0;class Ga{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tu++}),this.uuid=Hi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(hs(r[a].image)):s.push(hs(r[a]))}else s=hs(r);n.url=s}return e||(t.images[this.uuid]=n),n}}function hs(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Jc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let eu=0;class Be extends ai{constructor(t=Be.DEFAULT_IMAGE,e=Be.DEFAULT_MAPPING,n=Jn,r=Jn,s=hn,a=ti,o=sn,l=bn,c=Be.DEFAULT_ANISOTROPY,f=Nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:eu++}),this.uuid=Hi(),this.name="",this.source=new Ga(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==fl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Js:t.x=t.x-Math.floor(t.x);break;case Jn:t.x=t.x<0?0:1;break;case ta:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Js:t.y=t.y-Math.floor(t.y);break;case Jn:t.y=t.y<0?0:1;break;case ta:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Be.DEFAULT_IMAGE=null;Be.DEFAULT_MAPPING=fl;Be.DEFAULT_ANISOTROPY=1;class pe{constructor(t=0,e=0,n=0,r=1){pe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s;const l=t.elements,c=l[0],f=l[4],u=l[8],d=l[1],p=l[5],g=l[9],S=l[2],m=l[6],h=l[10];if(Math.abs(f-d)<.01&&Math.abs(u-S)<.01&&Math.abs(g-m)<.01){if(Math.abs(f+d)<.1&&Math.abs(u+S)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(c+1)/2,y=(p+1)/2,L=(h+1)/2,A=(f+d)/4,E=(u+S)/4,R=(g+m)/4;return b>y&&b>L?b<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(b),r=A/n,s=E/n):y>L?y<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),n=A/r,s=R/r):L<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(L),n=E/s,r=R/s),this.set(n,r,s,e),this}let T=Math.sqrt((m-g)*(m-g)+(u-S)*(u-S)+(d-f)*(d-f));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(u-S)/T,this.z=(d-f)/T,this.w=Math.acos((c+p+h-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class nu extends ai{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e);const r={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Be(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const r=Object.assign({},t.textures[e].image);this.textures[e].source=new Ga(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class on extends nu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Al extends Be{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=an,this.minFilter=an,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class iu extends Be{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=an,this.minFilter=an,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ri{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,a,o){let l=n[r+0],c=n[r+1],f=n[r+2],u=n[r+3];const d=s[a+0],p=s[a+1],g=s[a+2],S=s[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=f,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=S;return}if(u!==S||l!==d||c!==p||f!==g){let m=1-o;const h=l*d+c*p+f*g+u*S,T=h>=0?1:-1,b=1-h*h;if(b>Number.EPSILON){const L=Math.sqrt(b),A=Math.atan2(L,h*T);m=Math.sin(m*A)/L,o=Math.sin(o*A)/L}const y=o*T;if(l=l*m+d*y,c=c*m+p*y,f=f*m+g*y,u=u*m+S*y,m===1-o){const L=1/Math.sqrt(l*l+c*c+f*f+u*u);l*=L,c*=L,f*=L,u*=L}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,r,s,a){const o=n[r],l=n[r+1],c=n[r+2],f=n[r+3],u=s[a],d=s[a+1],p=s[a+2],g=s[a+3];return t[e]=o*g+f*u+l*p-c*d,t[e+1]=l*g+f*d+c*u-o*p,t[e+2]=c*g+f*p+o*d-l*u,t[e+3]=f*g-o*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),f=o(r/2),u=o(s/2),d=l(n/2),p=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=d*f*u+c*p*g,this._y=c*p*u-d*f*g,this._z=c*f*g+d*p*u,this._w=c*f*u-d*p*g;break;case"YXZ":this._x=d*f*u+c*p*g,this._y=c*p*u-d*f*g,this._z=c*f*g-d*p*u,this._w=c*f*u+d*p*g;break;case"ZXY":this._x=d*f*u-c*p*g,this._y=c*p*u+d*f*g,this._z=c*f*g+d*p*u,this._w=c*f*u-d*p*g;break;case"ZYX":this._x=d*f*u-c*p*g,this._y=c*p*u+d*f*g,this._z=c*f*g-d*p*u,this._w=c*f*u+d*p*g;break;case"YZX":this._x=d*f*u+c*p*g,this._y=c*p*u+d*f*g,this._z=c*f*g-d*p*u,this._w=c*f*u-d*p*g;break;case"XZY":this._x=d*f*u-c*p*g,this._y=c*p*u-d*f*g,this._z=c*f*g+d*p*u,this._w=c*f*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],r=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],f=e[6],u=e[10],d=n+o+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(f-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(n>o&&n>u){const p=2*Math.sqrt(1+n-o-u);this._w=(f-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>u){const p=2*Math.sqrt(1+o-n-u);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+f)/p}else{const p=2*Math.sqrt(1+u-n-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,r=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+a*o+r*c-s*l,this._y=r*f+a*l+s*o-n*c,this._z=s*f+a*c+n*l-r*o,this._w=a*f-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,r=this._y,s=this._z,a=this._w;let o=a*t._w+n*t._x+r*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*r+e*this._y,this._z=p*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),f=Math.atan2(c,o),u=Math.sin((1-e)*f)/c,d=Math.sin(e*f)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(t=0,e=0,n=0){N.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ao.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ao.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,r=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*r-o*n),f=2*(o*e-s*r),u=2*(s*n-a*e);return this.x=e+l*c+a*u-o*f,this.y=n+l*f+o*c-s*u,this.z=r+l*u+s*f-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,r=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ds.copy(this).projectOnVector(t),this.sub(ds)}reflect(t){return this.sub(ds.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ds=new N,ao=new ri;class cr{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint($e.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint($e.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=$e.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,$e):$e.fromBufferAttribute(s,a),$e.applyMatrix4(t.matrixWorld),this.expandByPoint($e);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),gr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),gr.copy(n.boundingBox)),gr.applyMatrix4(t.matrixWorld),this.union(gr)}const r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,$e),$e.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qi),_r.subVectors(this.max,qi),di.subVectors(t.a,qi),fi.subVectors(t.b,qi),pi.subVectors(t.c,qi),wn.subVectors(fi,di),Rn.subVectors(pi,fi),Vn.subVectors(di,pi);let e=[0,-wn.z,wn.y,0,-Rn.z,Rn.y,0,-Vn.z,Vn.y,wn.z,0,-wn.x,Rn.z,0,-Rn.x,Vn.z,0,-Vn.x,-wn.y,wn.x,0,-Rn.y,Rn.x,0,-Vn.y,Vn.x,0];return!fs(e,di,fi,pi,_r)||(e=[1,0,0,0,1,0,0,0,1],!fs(e,di,fi,pi,_r))?!1:(vr.crossVectors(wn,Rn),e=[vr.x,vr.y,vr.z],fs(e,di,fi,pi,_r))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$e).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($e).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(dn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const dn=[new N,new N,new N,new N,new N,new N,new N,new N],$e=new N,gr=new cr,di=new N,fi=new N,pi=new N,wn=new N,Rn=new N,Vn=new N,qi=new N,_r=new N,vr=new N,Wn=new N;function fs(i,t,e,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Wn.fromArray(i,s);const o=r.x*Math.abs(Wn.x)+r.y*Math.abs(Wn.y)+r.z*Math.abs(Wn.z),l=t.dot(Wn),c=e.dot(Wn),f=n.dot(Wn);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}const ru=new cr,Zi=new N,ps=new N;class is{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):ru.setFromPoints(t).getCenter(n);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zi.subVectors(t,this.center);const e=Zi.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(Zi,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ps.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zi.copy(t.center).add(ps)),this.expandByPoint(Zi.copy(t.center).sub(ps))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const fn=new N,ms=new N,xr=new N,Cn=new N,gs=new N,Mr=new N,_s=new N;class rs{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=fn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fn.copy(this.origin).addScaledVector(this.direction,e),fn.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){ms.copy(t).add(e).multiplyScalar(.5),xr.copy(e).sub(t).normalize(),Cn.copy(this.origin).sub(ms);const s=t.distanceTo(e)*.5,a=-this.direction.dot(xr),o=Cn.dot(this.direction),l=-Cn.dot(xr),c=Cn.lengthSq(),f=Math.abs(1-a*a);let u,d,p,g;if(f>0)if(u=a*l-o,d=a*o-l,g=s*f,u>=0)if(d>=-g)if(d<=g){const S=1/f;u*=S,d*=S,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ms).addScaledVector(xr,d),p}intersectSphere(t,e){fn.subVectors(t.center,this.origin);const n=fn.dot(this.direction),r=fn.dot(fn)-n*n,s=t.radius*t.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,a,o,l;const c=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,r=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,r=(t.min.x-d.x)*c),f>=0?(s=(t.min.y-d.y)*f,a=(t.max.y-d.y)*f):(s=(t.max.y-d.y)*f,a=(t.min.y-d.y)*f),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,fn)!==null}intersectTriangle(t,e,n,r,s){gs.subVectors(e,t),Mr.subVectors(n,t),_s.crossVectors(gs,Mr);let a=this.direction.dot(_s),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Cn.subVectors(this.origin,t);const l=o*this.direction.dot(Mr.crossVectors(Cn,Mr));if(l<0)return null;const c=o*this.direction.dot(gs.cross(Cn));if(c<0||l+c>a)return null;const f=-o*Cn.dot(_s);return f<0?null:this.at(f/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class me{constructor(t,e,n,r,s,a,o,l,c,f,u,d,p,g,S,m){me.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c,f,u,d,p,g,S,m)}set(t,e,n,r,s,a,o,l,c,f,u,d,p,g,S,m){const h=this.elements;return h[0]=t,h[4]=e,h[8]=n,h[12]=r,h[1]=s,h[5]=a,h[9]=o,h[13]=l,h[2]=c,h[6]=f,h[10]=u,h[14]=d,h[3]=p,h[7]=g,h[11]=S,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new me().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,r=1/mi.setFromMatrixColumn(t,0).length(),s=1/mi.setFromMatrixColumn(t,1).length(),a=1/mi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,r=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),f=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const d=a*f,p=a*u,g=o*f,S=o*u;e[0]=l*f,e[4]=-l*u,e[8]=c,e[1]=p+g*c,e[5]=d-S*c,e[9]=-o*l,e[2]=S-d*c,e[6]=g+p*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*f,p=l*u,g=c*f,S=c*u;e[0]=d+S*o,e[4]=g*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*f,e[9]=-o,e[2]=p*o-g,e[6]=S+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*f,p=l*u,g=c*f,S=c*u;e[0]=d-S*o,e[4]=-a*u,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*f,e[9]=S-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*f,p=a*u,g=o*f,S=o*u;e[0]=l*f,e[4]=g*c-p,e[8]=d*c+S,e[1]=l*u,e[5]=S*c+d,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,p=a*c,g=o*l,S=o*c;e[0]=l*f,e[4]=S-d*u,e[8]=g*u+p,e[1]=u,e[5]=a*f,e[9]=-o*f,e[2]=-c*f,e[6]=p*u+g,e[10]=d-S*u}else if(t.order==="XZY"){const d=a*l,p=a*c,g=o*l,S=o*c;e[0]=l*f,e[4]=-u,e[8]=c*f,e[1]=d*u+S,e[5]=a*f,e[9]=p*u-g,e[2]=g*u-p,e[6]=o*f,e[10]=S*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(su,t,au)}lookAt(t,e,n){const r=this.elements;return Ge.subVectors(t,e),Ge.lengthSq()===0&&(Ge.z=1),Ge.normalize(),Pn.crossVectors(n,Ge),Pn.lengthSq()===0&&(Math.abs(n.z)===1?Ge.x+=1e-4:Ge.z+=1e-4,Ge.normalize(),Pn.crossVectors(n,Ge)),Pn.normalize(),Sr.crossVectors(Ge,Pn),r[0]=Pn.x,r[4]=Sr.x,r[8]=Ge.x,r[1]=Pn.y,r[5]=Sr.y,r[9]=Ge.y,r[2]=Pn.z,r[6]=Sr.z,r[10]=Ge.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],f=n[1],u=n[5],d=n[9],p=n[13],g=n[2],S=n[6],m=n[10],h=n[14],T=n[3],b=n[7],y=n[11],L=n[15],A=r[0],E=r[4],R=r[8],x=r[12],_=r[1],C=r[5],O=r[9],I=r[13],z=r[2],k=r[6],D=r[10],X=r[14],G=r[3],J=r[7],et=r[11],nt=r[15];return s[0]=a*A+o*_+l*z+c*G,s[4]=a*E+o*C+l*k+c*J,s[8]=a*R+o*O+l*D+c*et,s[12]=a*x+o*I+l*X+c*nt,s[1]=f*A+u*_+d*z+p*G,s[5]=f*E+u*C+d*k+p*J,s[9]=f*R+u*O+d*D+p*et,s[13]=f*x+u*I+d*X+p*nt,s[2]=g*A+S*_+m*z+h*G,s[6]=g*E+S*C+m*k+h*J,s[10]=g*R+S*O+m*D+h*et,s[14]=g*x+S*I+m*X+h*nt,s[3]=T*A+b*_+y*z+L*G,s[7]=T*E+b*C+y*k+L*J,s[11]=T*R+b*O+y*D+L*et,s[15]=T*x+b*I+y*X+L*nt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],f=t[2],u=t[6],d=t[10],p=t[14],g=t[3],S=t[7],m=t[11],h=t[15];return g*(+s*l*u-r*c*u-s*o*d+n*c*d+r*o*p-n*l*p)+S*(+e*l*p-e*c*d+s*a*d-r*a*p+r*c*f-s*l*f)+m*(+e*c*u-e*o*p-s*a*u+n*a*p+s*o*f-n*c*f)+h*(-r*o*f-e*l*u+e*o*d+r*a*u-n*a*d+n*l*f)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],u=t[9],d=t[10],p=t[11],g=t[12],S=t[13],m=t[14],h=t[15],T=u*m*c-S*d*c+S*l*p-o*m*p-u*l*h+o*d*h,b=g*d*c-f*m*c-g*l*p+a*m*p+f*l*h-a*d*h,y=f*S*c-g*u*c+g*o*p-a*S*p-f*o*h+a*u*h,L=g*u*l-f*S*l-g*o*d+a*S*d+f*o*m-a*u*m,A=e*T+n*b+r*y+s*L;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/A;return t[0]=T*E,t[1]=(S*d*s-u*m*s-S*r*p+n*m*p+u*r*h-n*d*h)*E,t[2]=(o*m*s-S*l*s+S*r*c-n*m*c-o*r*h+n*l*h)*E,t[3]=(u*l*s-o*d*s-u*r*c+n*d*c+o*r*p-n*l*p)*E,t[4]=b*E,t[5]=(f*m*s-g*d*s+g*r*p-e*m*p-f*r*h+e*d*h)*E,t[6]=(g*l*s-a*m*s-g*r*c+e*m*c+a*r*h-e*l*h)*E,t[7]=(a*d*s-f*l*s+f*r*c-e*d*c-a*r*p+e*l*p)*E,t[8]=y*E,t[9]=(g*u*s-f*S*s-g*n*p+e*S*p+f*n*h-e*u*h)*E,t[10]=(a*S*s-g*o*s+g*n*c-e*S*c-a*n*h+e*o*h)*E,t[11]=(f*o*s-a*u*s-f*n*c+e*u*c+a*n*p-e*o*p)*E,t[12]=L*E,t[13]=(f*S*r-g*u*r+g*n*d-e*S*d-f*n*m+e*u*m)*E,t[14]=(g*o*r-a*S*r-g*n*l+e*S*l+a*n*m-e*o*m)*E,t[15]=(a*u*r-f*o*r+f*n*l-e*u*l-a*n*d+e*o*d)*E,this}scale(t){const e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),r=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,f=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,f*o+n,f*l-r*a,0,c*l-r*o,f*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,a){return this.set(1,n,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){const r=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,f=a+a,u=o+o,d=s*c,p=s*f,g=s*u,S=a*f,m=a*u,h=o*u,T=l*c,b=l*f,y=l*u,L=n.x,A=n.y,E=n.z;return r[0]=(1-(S+h))*L,r[1]=(p+y)*L,r[2]=(g-b)*L,r[3]=0,r[4]=(p-y)*A,r[5]=(1-(d+h))*A,r[6]=(m+T)*A,r[7]=0,r[8]=(g+b)*E,r[9]=(m-T)*E,r[10]=(1-(d+S))*E,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){const r=this.elements;let s=mi.set(r[0],r[1],r[2]).length();const a=mi.set(r[4],r[5],r[6]).length(),o=mi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Je.copy(this);const c=1/s,f=1/a,u=1/o;return Je.elements[0]*=c,Je.elements[1]*=c,Je.elements[2]*=c,Je.elements[4]*=f,Je.elements[5]*=f,Je.elements[6]*=f,Je.elements[8]*=u,Je.elements[9]*=u,Je.elements[10]*=u,e.setFromRotationMatrix(Je),n.x=s,n.y=a,n.z=o,this}makePerspective(t,e,n,r,s,a,o=Mn){const l=this.elements,c=2*s/(e-t),f=2*s/(n-r),u=(e+t)/(e-t),d=(n+r)/(n-r);let p,g;if(o===Mn)p=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===Jr)p=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,r,s,a,o=Mn){const l=this.elements,c=1/(e-t),f=1/(n-r),u=1/(a-s),d=(e+t)*c,p=(n+r)*f;let g,S;if(o===Mn)g=(a+s)*u,S=-2*u;else if(o===Jr)g=s*u,S=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=S,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const mi=new N,Je=new me,su=new N(0,0,0),au=new N(1,1,1),Pn=new N,Sr=new N,Ge=new N,oo=new me,lo=new ri;class An{constructor(t=0,e=0,n=0,r=An.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const r=t.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],f=r[9],u=r[2],d=r[6],p=r[10];switch(e){case"XYZ":this._y=Math.asin(Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Zt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-f,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return oo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(oo,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return lo.setFromEuler(this),this.setFromQuaternion(lo,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}An.DEFAULT_ORDER="XYZ";class Va{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ou=0;const co=new N,gi=new ri,pn=new me,yr=new N,ji=new N,lu=new N,cu=new ri,uo=new N(1,0,0),ho=new N(0,1,0),fo=new N(0,0,1),po={type:"added"},uu={type:"removed"},_i={type:"childadded",child:null},vs={type:"childremoved",child:null};class ze extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ou++}),this.uuid=Hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ze.DEFAULT_UP.clone();const t=new N,e=new An,n=new ri,r=new N(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new me},normalMatrix:{value:new Qt}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=ze.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Va,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return gi.setFromAxisAngle(t,e),this.quaternion.multiply(gi),this}rotateOnWorldAxis(t,e){return gi.setFromAxisAngle(t,e),this.quaternion.premultiply(gi),this}rotateX(t){return this.rotateOnAxis(uo,t)}rotateY(t){return this.rotateOnAxis(ho,t)}rotateZ(t){return this.rotateOnAxis(fo,t)}translateOnAxis(t,e){return co.copy(t).applyQuaternion(this.quaternion),this.position.add(co.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(uo,t)}translateY(t){return this.translateOnAxis(ho,t)}translateZ(t){return this.translateOnAxis(fo,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(pn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?yr.copy(t):yr.set(t,e,n);const r=this.parent;this.updateWorldMatrix(!0,!1),ji.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pn.lookAt(ji,yr,this.up):pn.lookAt(yr,ji,this.up),this.quaternion.setFromRotationMatrix(pn),r&&(pn.extractRotation(r.matrixWorld),gi.setFromRotationMatrix(pn),this.quaternion.premultiply(gi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(po),_i.child=t,this.dispatchEvent(_i),_i.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(uu),vs.child=t,this.dispatchEvent(vs),vs.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),pn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),pn.multiply(t.parent.matrixWorld)),t.applyMatrix4(pn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(po),_i.child=t,this.dispatchEvent(_i),_i.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ji,t,lu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ji,cu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),f=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){const l=[];for(const c in o){const f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const r=t.children[n];this.add(r.clone())}return this}}ze.DEFAULT_UP=new N(0,1,0);ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const tn=new N,mn=new N,xs=new N,gn=new N,vi=new N,xi=new N,mo=new N,Ms=new N,Ss=new N,ys=new N,Es=new pe,Ts=new pe,bs=new pe;class rn{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),tn.subVectors(t,e),r.cross(tn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){tn.subVectors(r,e),mn.subVectors(n,e),xs.subVectors(t,e);const a=tn.dot(tn),o=tn.dot(mn),l=tn.dot(xs),c=mn.dot(mn),f=mn.dot(xs),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;const d=1/u,p=(c*l-o*f)*d,g=(a*f-o*l)*d;return s.set(1-p-g,g,p)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,gn)===null?!1:gn.x>=0&&gn.y>=0&&gn.x+gn.y<=1}static getInterpolation(t,e,n,r,s,a,o,l){return this.getBarycoord(t,e,n,r,gn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,gn.x),l.addScaledVector(a,gn.y),l.addScaledVector(o,gn.z),l)}static getInterpolatedAttribute(t,e,n,r,s,a){return Es.setScalar(0),Ts.setScalar(0),bs.setScalar(0),Es.fromBufferAttribute(t,e),Ts.fromBufferAttribute(t,n),bs.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(Es,s.x),a.addScaledVector(Ts,s.y),a.addScaledVector(bs,s.z),a}static isFrontFacing(t,e,n,r){return tn.subVectors(n,e),mn.subVectors(t,e),tn.cross(mn).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return tn.subVectors(this.c,this.b),mn.subVectors(this.a,this.b),tn.cross(mn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return rn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return rn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return rn.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return rn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return rn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,r=this.b,s=this.c;let a,o;vi.subVectors(r,n),xi.subVectors(s,n),Ms.subVectors(t,n);const l=vi.dot(Ms),c=xi.dot(Ms);if(l<=0&&c<=0)return e.copy(n);Ss.subVectors(t,r);const f=vi.dot(Ss),u=xi.dot(Ss);if(f>=0&&u<=f)return e.copy(r);const d=l*u-f*c;if(d<=0&&l>=0&&f<=0)return a=l/(l-f),e.copy(n).addScaledVector(vi,a);ys.subVectors(t,s);const p=vi.dot(ys),g=xi.dot(ys);if(g>=0&&p<=g)return e.copy(s);const S=p*c-l*g;if(S<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(xi,o);const m=f*g-p*u;if(m<=0&&u-f>=0&&p-g>=0)return mo.subVectors(s,r),o=(u-f)/(u-f+(p-g)),e.copy(r).addScaledVector(mo,o);const h=1/(m+S+d);return a=S*h,o=d*h,e.copy(n).addScaledVector(vi,a).addScaledVector(xi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const wl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dn={h:0,s:0,l:0},Er={h:0,s:0,l:0};function As(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class te{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,r=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Jt.toWorkingColorSpace(this,r),this}setHSL(t,e,n,r=Jt.workingColorSpace){if(t=Ha(t,1),e=Zt(e,0,1),n=Zt(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=As(a,s,t+1/3),this.g=As(a,s,t),this.b=As(a,s,t-1/3)}return Jt.toWorkingColorSpace(this,r),this}setStyle(t,e=Ze){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ze){const n=wl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=En(t.r),this.g=En(t.g),this.b=En(t.b),this}copyLinearToSRGB(t){return this.r=Di(t.r),this.g=Di(t.g),this.b=Di(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ze){return Jt.fromWorkingColorSpace(Ae.copy(this),t),Math.round(Zt(Ae.r*255,0,255))*65536+Math.round(Zt(Ae.g*255,0,255))*256+Math.round(Zt(Ae.b*255,0,255))}getHexString(t=Ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.fromWorkingColorSpace(Ae.copy(this),e);const n=Ae.r,r=Ae.g,s=Ae.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let l,c;const f=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=f<=.5?u/(a+o):u/(2-a-o),a){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=Jt.workingColorSpace){return Jt.fromWorkingColorSpace(Ae.copy(this),e),t.r=Ae.r,t.g=Ae.g,t.b=Ae.b,t}getStyle(t=Ze){Jt.fromWorkingColorSpace(Ae.copy(this),t);const e=Ae.r,n=Ae.g,r=Ae.b;return t!==Ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Dn),this.setHSL(Dn.h+t,Dn.s+e,Dn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Dn),t.getHSL(Er);const n=nr(Dn.h,Er.h,e),r=nr(Dn.s,Er.s,e),s=nr(Dn.l,Er.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ae=new te;te.NAMES=wl;let hu=0;class ur extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hu++}),this.uuid=Hi(),this.name="",this.type="Material",this.blending=ei,this.side=Tn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gs,this.blendDst=Vs,this.blendEquation=Kn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=Ii,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ja,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ui,this.stencilZFail=ui,this.stencilZPass=ui,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ei&&(n.blending=this.blending),this.side!==Tn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Gs&&(n.blendSrc=this.blendSrc),this.blendDst!==Vs&&(n.blendDst=this.blendDst),this.blendEquation!==Kn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ii&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ja&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ui&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ui&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ui&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(e){const s=r(t.textures),a=r(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ss extends ur{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=al,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ve=new N,Tr=new Dt;let du=0;class Le{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:du++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=to,this.updateRanges=[],this.gpuType=xn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Tr.fromBufferAttribute(this,e),Tr.applyMatrix3(t),this.setXY(e,Tr.x,Tr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix3(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix4(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyNormalMatrix(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.transformDirection(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=bi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ce(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=bi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=bi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=bi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=bi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ce(e,this.array),n=Ce(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=Ce(e,this.array),n=Ce(n,this.array),r=Ce(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=Ce(e,this.array),n=Ce(n,this.array),r=Ce(r,this.array),s=Ce(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==to&&(t.usage=this.usage),t}}class Rl extends Le{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Cl extends Le{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ie extends Le{constructor(t,e,n){super(new Float32Array(t),e,n)}}let fu=0;const qe=new me,ws=new ze,Mi=new N,Ve=new cr,Ki=new cr,ye=new N;class Xe extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fu++}),this.uuid=Hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bl(t)?Cl:Rl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Qt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return qe.makeRotationFromQuaternion(t),this.applyMatrix4(qe),this}rotateX(t){return qe.makeRotationX(t),this.applyMatrix4(qe),this}rotateY(t){return qe.makeRotationY(t),this.applyMatrix4(qe),this}rotateZ(t){return qe.makeRotationZ(t),this.applyMatrix4(qe),this}translate(t,e,n){return qe.makeTranslation(t,e,n),this.applyMatrix4(qe),this}scale(t,e,n){return qe.makeScale(t,e,n),this.applyMatrix4(qe),this}lookAt(t){return ws.lookAt(t),ws.updateMatrix(),this.applyMatrix4(ws.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mi).negate(),this.translate(Mi.x,Mi.y,Mi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let r=0,s=t.length;r<s;r++){const a=t[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ie(n,3))}else{const n=Math.min(t.length,e.count);for(let r=0;r<n;r++){const s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const s=e[n];Ve.setFromBufferAttribute(s),this.morphTargetsRelative?(ye.addVectors(this.boundingBox.min,Ve.min),this.boundingBox.expandByPoint(ye),ye.addVectors(this.boundingBox.max,Ve.max),this.boundingBox.expandByPoint(ye)):(this.boundingBox.expandByPoint(Ve.min),this.boundingBox.expandByPoint(Ve.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new is);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){const n=this.boundingSphere.center;if(Ve.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];Ki.setFromBufferAttribute(o),this.morphTargetsRelative?(ye.addVectors(Ve.min,Ki.min),Ve.expandByPoint(ye),ye.addVectors(Ve.max,Ki.max),Ve.expandByPoint(ye)):(Ve.expandByPoint(Ki.min),Ve.expandByPoint(Ki.max))}Ve.getCenter(n);let r=0;for(let s=0,a=t.count;s<a;s++)ye.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(ye));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)ye.fromBufferAttribute(o,c),l&&(Mi.fromBufferAttribute(t,c),ye.add(Mi)),r=Math.max(r,n.distanceToSquared(ye))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Le(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<n.count;R++)o[R]=new N,l[R]=new N;const c=new N,f=new N,u=new N,d=new Dt,p=new Dt,g=new Dt,S=new N,m=new N;function h(R,x,_){c.fromBufferAttribute(n,R),f.fromBufferAttribute(n,x),u.fromBufferAttribute(n,_),d.fromBufferAttribute(s,R),p.fromBufferAttribute(s,x),g.fromBufferAttribute(s,_),f.sub(c),u.sub(c),p.sub(d),g.sub(d);const C=1/(p.x*g.y-g.x*p.y);isFinite(C)&&(S.copy(f).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(C),m.copy(u).multiplyScalar(p.x).addScaledVector(f,-g.x).multiplyScalar(C),o[R].add(S),o[x].add(S),o[_].add(S),l[R].add(m),l[x].add(m),l[_].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let R=0,x=T.length;R<x;++R){const _=T[R],C=_.start,O=_.count;for(let I=C,z=C+O;I<z;I+=3)h(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const b=new N,y=new N,L=new N,A=new N;function E(R){L.fromBufferAttribute(r,R),A.copy(L);const x=o[R];b.copy(x),b.sub(L.multiplyScalar(L.dot(x))).normalize(),y.crossVectors(A,x);const C=y.dot(l[R])<0?-1:1;a.setXYZW(R,b.x,b.y,b.z,C)}for(let R=0,x=T.length;R<x;++R){const _=T[R],C=_.start,O=_.count;for(let I=C,z=C+O;I<z;I+=3)E(t.getX(I+0)),E(t.getX(I+1)),E(t.getX(I+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Le(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);const r=new N,s=new N,a=new N,o=new N,l=new N,c=new N,f=new N,u=new N;if(t)for(let d=0,p=t.count;d<p;d+=3){const g=t.getX(d+0),S=t.getX(d+1),m=t.getX(d+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,S),a.fromBufferAttribute(e,m),f.subVectors(a,s),u.subVectors(r,s),f.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,m),o.add(f),l.add(f),c.add(f),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)r.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),f.subVectors(a,s),u.subVectors(r,s),f.cross(u),n.setXYZ(d+0,f.x,f.y,f.z),n.setXYZ(d+1,f.x,f.y,f.z),n.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ye.fromBufferAttribute(t,e),ye.normalize(),t.setXYZ(e,ye.x,ye.y,ye.z)}toNonIndexed(){function t(o,l){const c=o.array,f=o.itemSize,u=o.normalized,d=new c.constructor(l.length*f);let p=0,g=0;for(let S=0,m=l.length;S<m;S++){o.isInterleavedBufferAttribute?p=l[S]*o.data.stride+o.offset:p=l[S]*f;for(let h=0;h<f;h++)d[g++]=c[p++]}return new Le(d,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Xe,n=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=t(l,n);e.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let f=0,u=c.length;f<u;f++){const d=c[f],p=t(d,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let u=0,d=c.length;u<d;u++){const p=c[u];f.push(p.toJSON(t.data))}f.length>0&&(r[l]=f,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const r=t.attributes;for(const c in r){const f=r[c];this.setAttribute(c,f.clone(e))}const s=t.morphAttributes;for(const c in s){const f=[],u=s[c];for(let d=0,p=u.length;d<p;d++)f.push(u[d].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,f=a.length;c<f;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const go=new me,Xn=new rs,br=new is,_o=new N,Ar=new N,wr=new N,Rr=new N,Rs=new N,Cr=new N,vo=new N,Pr=new N;class Ee extends ze{constructor(t=new Xe,e=new ss){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(r,t);const o=this.morphTargetInfluences;if(s&&o){Cr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const f=o[l],u=s[l];f!==0&&(Rs.fromBufferAttribute(u,t),a?Cr.addScaledVector(Rs,f):Cr.addScaledVector(Rs.sub(e),f))}e.add(Cr)}return e}raycast(t,e){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),br.copy(n.boundingSphere),br.applyMatrix4(s),Xn.copy(t.ray).recast(t.near),!(br.containsPoint(Xn.origin)===!1&&(Xn.intersectSphere(br,_o)===null||Xn.origin.distanceToSquared(_o)>(t.far-t.near)**2))&&(go.copy(s).invert(),Xn.copy(t.ray).applyMatrix4(go),!(n.boundingBox!==null&&Xn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Xn)))}_computeIntersections(t,e,n){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,f=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,S=d.length;g<S;g++){const m=d[g],h=a[m.materialIndex],T=Math.max(m.start,p.start),b=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let y=T,L=b;y<L;y+=3){const A=o.getX(y),E=o.getX(y+1),R=o.getX(y+2);r=Dr(this,h,t,n,c,f,u,A,E,R),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const g=Math.max(0,p.start),S=Math.min(o.count,p.start+p.count);for(let m=g,h=S;m<h;m+=3){const T=o.getX(m),b=o.getX(m+1),y=o.getX(m+2);r=Dr(this,a,t,n,c,f,u,T,b,y),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,S=d.length;g<S;g++){const m=d[g],h=a[m.materialIndex],T=Math.max(m.start,p.start),b=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=T,L=b;y<L;y+=3){const A=y,E=y+1,R=y+2;r=Dr(this,h,t,n,c,f,u,A,E,R),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const g=Math.max(0,p.start),S=Math.min(l.count,p.start+p.count);for(let m=g,h=S;m<h;m+=3){const T=m,b=m+1,y=m+2;r=Dr(this,a,t,n,c,f,u,T,b,y),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}}function pu(i,t,e,n,r,s,a,o){let l;if(t.side===Oe?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,t.side===Tn,o),l===null)return null;Pr.copy(o),Pr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Pr);return c<e.near||c>e.far?null:{distance:c,point:Pr.clone(),object:i}}function Dr(i,t,e,n,r,s,a,o,l,c){i.getVertexPosition(o,Ar),i.getVertexPosition(l,wr),i.getVertexPosition(c,Rr);const f=pu(i,t,e,n,Ar,wr,Rr,vo);if(f){const u=new N;rn.getBarycoord(vo,Ar,wr,Rr,u),r&&(f.uv=rn.getInterpolatedAttribute(r,o,l,c,u,new Dt)),s&&(f.uv1=rn.getInterpolatedAttribute(s,o,l,c,u,new Dt)),a&&(f.normal=rn.getInterpolatedAttribute(a,o,l,c,u,new N),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new N,materialIndex:0};rn.getNormal(Ar,wr,Rr,d.normal),f.face=d,f.barycoord=u}return f}class hr extends Xe{constructor(t=1,e=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],f=[],u=[];let d=0,p=0;g("z","y","x",-1,-1,n,e,t,a,s,0),g("z","y","x",1,-1,n,e,-t,a,s,1),g("x","z","y",1,1,t,n,e,r,a,2),g("x","z","y",1,-1,t,n,-e,r,a,3),g("x","y","z",1,-1,t,e,n,r,s,4),g("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Ie(c,3)),this.setAttribute("normal",new Ie(f,3)),this.setAttribute("uv",new Ie(u,2));function g(S,m,h,T,b,y,L,A,E,R,x){const _=y/E,C=L/R,O=y/2,I=L/2,z=A/2,k=E+1,D=R+1;let X=0,G=0;const J=new N;for(let et=0;et<D;et++){const nt=et*C-I;for(let pt=0;pt<k;pt++){const wt=pt*_-O;J[S]=wt*T,J[m]=nt*b,J[h]=z,c.push(J.x,J.y,J.z),J[S]=0,J[m]=0,J[h]=A>0?1:-1,f.push(J.x,J.y,J.z),u.push(pt/E),u.push(1-et/R),X+=1}}for(let et=0;et<R;et++)for(let nt=0;nt<E;nt++){const pt=d+nt+k*et,wt=d+nt+k*(et+1),Q=d+(nt+1)+k*(et+1),ot=d+(nt+1)+k*et;l.push(pt,wt,ot),l.push(wt,Q,ot),G+=6}o.addGroup(p,G,x),p+=G,d+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hr(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function zi(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function Pe(i){const t={};for(let e=0;e<i.length;e++){const n=zi(i[e]);for(const r in n)t[r]=n[r]}return t}function mu(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Pl(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}const lr={clone:zi,merge:Pe};var gu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_u=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class de extends ur{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gu,this.fragmentShader=_u,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zi(t.uniforms),this.uniformsGroups=mu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Wa extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Mn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ln=new N,xo=new Dt,Mo=new Dt;class je extends Wa{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=or*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(er*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return or*2*Math.atan(Math.tan(er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ln.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ln.x,Ln.y).multiplyScalar(-t/Ln.z),Ln.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ln.x,Ln.y).multiplyScalar(-t/Ln.z)}getViewSize(t,e){return this.getViewBounds(t,xo,Mo),e.subVectors(Mo,xo)}setViewOffset(t,e,n,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(er*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,e-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Si=-90,yi=1;class vu extends ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new je(Si,yi,t,e);r.layers=this.layers,this.add(r);const s=new je(Si,yi,t,e);s.layers=this.layers,this.add(s);const a=new je(Si,yi,t,e);a.layers=this.layers,this.add(a);const o=new je(Si,yi,t,e);o.layers=this.layers,this.add(o);const l=new je(Si,yi,t,e);l.layers=this.layers,this.add(l);const c=new je(Si,yi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,r,s,a,o,l]=e;for(const c of e)this.remove(c);if(t===Mn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Jr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,f]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const S=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,a),t.setRenderTarget(n,2,r),t.render(e,o),t.setRenderTarget(n,3,r),t.render(e,l),t.setRenderTarget(n,4,r),t.render(e,c),n.texture.generateMipmaps=S,t.setRenderTarget(n,5,r),t.render(e,f),t.setRenderTarget(u,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Dl extends Be{constructor(t,e,n,r,s,a,o,l,c,f){t=t!==void 0?t:[],e=e!==void 0?e:Ui,super(t,e,n,r,s,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class xu extends on{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Dl(r,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:hn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new hr(5,5,5),s=new de({name:"CubemapFromEquirect",uniforms:zi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Oe,blending:Sn});s.uniforms.tEquirect.value=e;const a=new Ee(r,s),o=e.minFilter;return e.minFilter===ti&&(e.minFilter=hn),new vu(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,r){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,r);t.setRenderTarget(s)}}class Lr extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Mu={type:"move"};class Cs{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Lr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Lr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Lr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const S of t.hand.values()){const m=e.getJointPose(S,n),h=this._getHandJoint(c,S);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}const f=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=f.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Mu)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Lr;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Ll extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Ps=new N,Su=new N,yu=new Qt;class Un{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const r=Ps.subVectors(n,e).cross(Su.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ps),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||yu.getNormalMatrix(t),r=this.coplanarPoint(Ps).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Qn=new is,Ir=new N;class Il{constructor(t=new Un,e=new Un,n=new Un,r=new Un,s=new Un,a=new Un){this.planes=[t,e,n,r,s,a]}set(t,e,n,r,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Mn){const n=this.planes,r=t.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],f=r[5],u=r[6],d=r[7],p=r[8],g=r[9],S=r[10],m=r[11],h=r[12],T=r[13],b=r[14],y=r[15];if(n[0].setComponents(l-s,d-c,m-p,y-h).normalize(),n[1].setComponents(l+s,d+c,m+p,y+h).normalize(),n[2].setComponents(l+a,d+f,m+g,y+T).normalize(),n[3].setComponents(l-a,d-f,m-g,y-T).normalize(),n[4].setComponents(l-o,d-u,m-S,y-b).normalize(),e===Mn)n[5].setComponents(l+o,d+u,m+S,y+b).normalize();else if(e===Jr)n[5].setComponents(o,u,S,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qn)}intersectsSprite(t){return Qn.center.set(0,0,0),Qn.radius=.7071067811865476,Qn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qn)}intersectsSphere(t){const e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const r=e[n];if(Ir.x=r.normal.x>0?t.max.x:t.min.x,Ir.y=r.normal.y>0?t.max.y:t.min.y,Ir.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Ir)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Eu extends ur{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const So=new me,wa=new rs,Ur=new is,Nr=new N;class Ra extends ze{constructor(t=new Xe,e=new Eu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ur.copy(n.boundingSphere),Ur.applyMatrix4(r),Ur.radius+=s,t.ray.intersectsSphere(Ur)===!1)return;So.copy(r).invert(),wa.copy(t.ray).applyMatrix4(So);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=d,S=p;g<S;g++){const m=c.getX(g);Nr.fromBufferAttribute(u,m),yo(Nr,m,l,r,t,e,this)}}else{const d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=d,S=p;g<S;g++)Nr.fromBufferAttribute(u,g),yo(Nr,g,l,r,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function yo(i,t,e,n,r,s,a){const o=wa.distanceSqToPoint(i);if(o<e){const l=new N;wa.closestPointToPoint(i,l),l.applyMatrix4(n);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Ul extends Be{constructor(t,e,n,r,s,a,o,l,c,f=Pi){if(f!==Pi&&f!==Oi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&f===Pi&&(n=ii),n===void 0&&f===Oi&&(n=Fi),super(null,r,s,a,o,l,f,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:an,this.minFilter=l!==void 0?l:an,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ga(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class dr extends Xe{constructor(t=1,e=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const f=[],u=[],d=[],p=[];let g=0;const S=[],m=n/2;let h=0;T(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(f),this.setAttribute("position",new Ie(u,3)),this.setAttribute("normal",new Ie(d,3)),this.setAttribute("uv",new Ie(p,2));function T(){const y=new N,L=new N;let A=0;const E=(e-t)/n;for(let R=0;R<=s;R++){const x=[],_=R/s,C=_*(e-t)+t;for(let O=0;O<=r;O++){const I=O/r,z=I*l+o,k=Math.sin(z),D=Math.cos(z);L.x=C*k,L.y=-_*n+m,L.z=C*D,u.push(L.x,L.y,L.z),y.set(k,E,D).normalize(),d.push(y.x,y.y,y.z),p.push(I,1-_),x.push(g++)}S.push(x)}for(let R=0;R<r;R++)for(let x=0;x<s;x++){const _=S[x][R],C=S[x+1][R],O=S[x+1][R+1],I=S[x][R+1];(t>0||x!==0)&&(f.push(_,C,I),A+=3),(e>0||x!==s-1)&&(f.push(C,O,I),A+=3)}c.addGroup(h,A,0),h+=A}function b(y){const L=g,A=new Dt,E=new N;let R=0;const x=y===!0?t:e,_=y===!0?1:-1;for(let O=1;O<=r;O++)u.push(0,m*_,0),d.push(0,_,0),p.push(.5,.5),g++;const C=g;for(let O=0;O<=r;O++){const z=O/r*l+o,k=Math.cos(z),D=Math.sin(z);E.x=x*D,E.y=m*_,E.z=x*k,u.push(E.x,E.y,E.z),d.push(0,_,0),A.x=k*.5+.5,A.y=D*.5*_+.5,p.push(A.x,A.y),g++}for(let O=0;O<r;O++){const I=L+O,z=C+O;y===!0?f.push(z,z+1,I):f.push(z+1,z,I),R+=3}c.addGroup(h,R,y===!0?1:2),h+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dr(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Xa extends dr{constructor(t=1,e=1,n=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Xa(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class si extends Xe{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};const s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(r),c=o+1,f=l+1,u=t/o,d=e/l,p=[],g=[],S=[],m=[];for(let h=0;h<f;h++){const T=h*d-a;for(let b=0;b<c;b++){const y=b*u-s;g.push(y,-T,0),S.push(0,0,1),m.push(b/o),m.push(1-h/l)}}for(let h=0;h<l;h++)for(let T=0;T<o;T++){const b=T+c*h,y=T+c*(h+1),L=T+1+c*(h+1),A=T+1+c*h;p.push(b,y,A),p.push(y,L,A)}this.setIndex(p),this.setAttribute("position",new Ie(g,3)),this.setAttribute("normal",new Ie(S,3)),this.setAttribute("uv",new Ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new si(t.width,t.height,t.widthSegments,t.heightSegments)}}class Qa extends Xe{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const f=[],u=new N,d=new N,p=[],g=[],S=[],m=[];for(let h=0;h<=n;h++){const T=[],b=h/n;let y=0;h===0&&a===0?y=.5/e:h===n&&l===Math.PI&&(y=-.5/e);for(let L=0;L<=e;L++){const A=L/e;u.x=-t*Math.cos(r+A*s)*Math.sin(a+b*o),u.y=t*Math.cos(a+b*o),u.z=t*Math.sin(r+A*s)*Math.sin(a+b*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),S.push(d.x,d.y,d.z),m.push(A+y,1-b),T.push(c++)}f.push(T)}for(let h=0;h<n;h++)for(let T=0;T<e;T++){const b=f[h][T+1],y=f[h][T],L=f[h+1][T],A=f[h+1][T+1];(h!==0||a>0)&&p.push(b,y,A),(h!==n-1||l<Math.PI)&&p.push(y,L,A)}this.setIndex(p),this.setAttribute("position",new Ie(g,3)),this.setAttribute("normal",new Ie(S,3)),this.setAttribute("uv",new Ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qa(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Tu extends de{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class bu extends ur{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Au extends ur{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Nl extends Wa{constructor(t=-1,e=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-t,a=n+t,o=r+e,l=r-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class wu extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class Ru{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Eo(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Eo();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Eo(){return performance.now()}const To=new me;class Cu{constructor(t,e,n=0,r=1/0){this.ray=new rs(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new Va,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return To.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(To),this}intersectObject(t,e=!0,n=[]){return Ca(t,this,n,e),n.sort(bo),n}intersectObjects(t,e=!0,n=[]){for(let r=0,s=t.length;r<s;r++)Ca(t[r],this,n,e);return n.sort(bo),n}}function bo(i,t){return i.distance-t.distance}function Ca(i,t,e,n){let r=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(r=!1),r===!0&&n===!0){const s=i.children;for(let a=0,o=s.length;a<o;a++)Ca(s[a],t,e,!0)}}class Ao{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Zt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Zt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Pu extends ai{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function wo(i,t,e,n){const r=Du(n);switch(e){case _l:return i*t;case xl:return i*t;case Ml:return i*t*2;case Sl:return i*t/r.components*r.byteLength;case Ba:return i*t/r.components*r.byteLength;case yl:return i*t*2/r.components*r.byteLength;case za:return i*t*2/r.components*r.byteLength;case vl:return i*t*3/r.components*r.byteLength;case sn:return i*t*4/r.components*r.byteLength;case ka:return i*t*4/r.components*r.byteLength;case Gr:case Vr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Wr:case Xr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case na:case ra:return Math.max(i,16)*Math.max(t,8)/4;case ea:case ia:return Math.max(i,8)*Math.max(t,8)/2;case sa:case aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case la:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ca:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ua:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ha:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case da:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case fa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case pa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ma:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ga:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case _a:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case va:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case xa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ma:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Sa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Qr:case ya:case Ea:return Math.ceil(i/4)*Math.ceil(t/4)*16;case El:case Ta:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ba:case Aa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Du(i){switch(i){case bn:case pl:return{byteLength:1,components:1};case ar:case ml:case yn:return{byteLength:2,components:1};case Fa:case Oa:return{byteLength:2,components:4};case ii:case Na:case xn:return{byteLength:4,components:1};case gl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ia}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ia);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Fl(){let i=null,t=!1,e=null,n=null;function r(s,a){e(s,a),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function Lu(i){const t=new WeakMap;function e(o,l){const c=o.array,f=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,f),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const f=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,f);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){const g=u[d],S=u[p];S.start<=g.start+g.count+1?g.count=Math.max(g.count,S.start+S.count-g.start):(++d,u[d]=S)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){const S=u[p];i.bufferSubData(c,S.start*f.BYTES_PER_ELEMENT,f,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var Iu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Uu=`#ifdef USE_ALPHAHASH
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
#endif`,Nu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ou=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zu=`#ifdef USE_AOMAP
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
#endif`,ku=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hu=`#ifdef USE_BATCHING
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
#endif`,Gu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qu=`#ifdef USE_IRIDESCENCE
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
#endif`,Yu=`#ifdef USE_BUMPMAP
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
#endif`,qu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ju=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ku=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$u=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ju=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,th=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,eh=`#if defined( USE_COLOR_ALPHA )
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
#endif`,nh=`#define PI 3.141592653589793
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
} // validated`,ih=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,rh=`vec3 transformedNormal = objectNormal;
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
#endif`,sh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ah=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,oh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ch="gl_FragColor = linearToOutputTexel( gl_FragColor );",uh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hh=`#ifdef USE_ENVMAP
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
#endif`,dh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,fh=`#ifdef USE_ENVMAP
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
#endif`,ph=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mh=`#ifdef USE_ENVMAP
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
#endif`,gh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_h=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mh=`#ifdef USE_GRADIENTMAP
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
}`,Sh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Eh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Th=`uniform bool receiveShadow;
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
#endif`,bh=`#ifdef USE_ENVMAP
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
#endif`,Ah=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ch=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ph=`PhysicalMaterial material;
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
#endif`,Dh=`struct PhysicalMaterial {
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
}`,Lh=`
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
#endif`,Ih=`#if defined( RE_IndirectDiffuse )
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
#endif`,Uh=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nh=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fh=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Oh=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bh=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gh=`#if defined( USE_POINTS_UV )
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
#endif`,Vh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qh=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Yh=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qh=`#ifdef USE_MORPHTARGETS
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
#endif`,Zh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kh=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$h=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,td=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ed=`#ifdef USE_NORMALMAP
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
#endif`,nd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,id=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ad=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,od=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ld=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ud=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,md=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_d=`float getShadowMask() {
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
}`,vd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xd=`#ifdef USE_SKINNING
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
#endif`,Md=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sd=`#ifdef USE_SKINNING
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
#endif`,yd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ed=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Td=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ad=`#ifdef USE_TRANSMISSION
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
#endif`,wd=`#ifdef USE_TRANSMISSION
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
#endif`,Rd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ld=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Id=`uniform sampler2D t2D;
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
}`,Ud=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Fd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Od=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bd=`#include <common>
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
}`,zd=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,kd=`#define DISTANCE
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
}`,Hd=`#define DISTANCE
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
}`,Gd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wd=`uniform float scale;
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
}`,Xd=`uniform vec3 diffuse;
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
}`,Qd=`#include <common>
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
}`,Yd=`uniform vec3 diffuse;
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
}`,qd=`#define LAMBERT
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
}`,Zd=`#define LAMBERT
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
}`,jd=`#define MATCAP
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
}`,Kd=`#define MATCAP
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
}`,$d=`#define NORMAL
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
}`,Jd=`#define NORMAL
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
}`,tf=`#define PHONG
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
}`,ef=`#define PHONG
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
}`,nf=`#define STANDARD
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
}`,rf=`#define STANDARD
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
}`,sf=`#define TOON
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
}`,af=`#define TOON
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
}`,of=`uniform float size;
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
}`,lf=`uniform vec3 diffuse;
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
}`,cf=`#include <common>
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
}`,uf=`uniform vec3 color;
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
}`,hf=`uniform float rotation;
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
}`,df=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:Iu,alphahash_pars_fragment:Uu,alphamap_fragment:Nu,alphamap_pars_fragment:Fu,alphatest_fragment:Ou,alphatest_pars_fragment:Bu,aomap_fragment:zu,aomap_pars_fragment:ku,batching_pars_vertex:Hu,batching_vertex:Gu,begin_vertex:Vu,beginnormal_vertex:Wu,bsdfs:Xu,iridescence_fragment:Qu,bumpmap_pars_fragment:Yu,clipping_planes_fragment:qu,clipping_planes_pars_fragment:Zu,clipping_planes_pars_vertex:ju,clipping_planes_vertex:Ku,color_fragment:$u,color_pars_fragment:Ju,color_pars_vertex:th,color_vertex:eh,common:nh,cube_uv_reflection_fragment:ih,defaultnormal_vertex:rh,displacementmap_pars_vertex:sh,displacementmap_vertex:ah,emissivemap_fragment:oh,emissivemap_pars_fragment:lh,colorspace_fragment:ch,colorspace_pars_fragment:uh,envmap_fragment:hh,envmap_common_pars_fragment:dh,envmap_pars_fragment:fh,envmap_pars_vertex:ph,envmap_physical_pars_fragment:bh,envmap_vertex:mh,fog_vertex:gh,fog_pars_vertex:_h,fog_fragment:vh,fog_pars_fragment:xh,gradientmap_pars_fragment:Mh,lightmap_pars_fragment:Sh,lights_lambert_fragment:yh,lights_lambert_pars_fragment:Eh,lights_pars_begin:Th,lights_toon_fragment:Ah,lights_toon_pars_fragment:wh,lights_phong_fragment:Rh,lights_phong_pars_fragment:Ch,lights_physical_fragment:Ph,lights_physical_pars_fragment:Dh,lights_fragment_begin:Lh,lights_fragment_maps:Ih,lights_fragment_end:Uh,logdepthbuf_fragment:Nh,logdepthbuf_pars_fragment:Fh,logdepthbuf_pars_vertex:Oh,logdepthbuf_vertex:Bh,map_fragment:zh,map_pars_fragment:kh,map_particle_fragment:Hh,map_particle_pars_fragment:Gh,metalnessmap_fragment:Vh,metalnessmap_pars_fragment:Wh,morphinstance_vertex:Xh,morphcolor_vertex:Qh,morphnormal_vertex:Yh,morphtarget_pars_vertex:qh,morphtarget_vertex:Zh,normal_fragment_begin:jh,normal_fragment_maps:Kh,normal_pars_fragment:$h,normal_pars_vertex:Jh,normal_vertex:td,normalmap_pars_fragment:ed,clearcoat_normal_fragment_begin:nd,clearcoat_normal_fragment_maps:id,clearcoat_pars_fragment:rd,iridescence_pars_fragment:sd,opaque_fragment:ad,packing:od,premultiplied_alpha_fragment:ld,project_vertex:cd,dithering_fragment:ud,dithering_pars_fragment:hd,roughnessmap_fragment:dd,roughnessmap_pars_fragment:fd,shadowmap_pars_fragment:pd,shadowmap_pars_vertex:md,shadowmap_vertex:gd,shadowmask_pars_fragment:_d,skinbase_vertex:vd,skinning_pars_vertex:xd,skinning_vertex:Md,skinnormal_vertex:Sd,specularmap_fragment:yd,specularmap_pars_fragment:Ed,tonemapping_fragment:Td,tonemapping_pars_fragment:bd,transmission_fragment:Ad,transmission_pars_fragment:wd,uv_pars_fragment:Rd,uv_pars_vertex:Cd,uv_vertex:Pd,worldpos_vertex:Dd,background_vert:Ld,background_frag:Id,backgroundCube_vert:Ud,backgroundCube_frag:Nd,cube_vert:Fd,cube_frag:Od,depth_vert:Bd,depth_frag:zd,distanceRGBA_vert:kd,distanceRGBA_frag:Hd,equirect_vert:Gd,equirect_frag:Vd,linedashed_vert:Wd,linedashed_frag:Xd,meshbasic_vert:Qd,meshbasic_frag:Yd,meshlambert_vert:qd,meshlambert_frag:Zd,meshmatcap_vert:jd,meshmatcap_frag:Kd,meshnormal_vert:$d,meshnormal_frag:Jd,meshphong_vert:tf,meshphong_frag:ef,meshphysical_vert:nf,meshphysical_frag:rf,meshtoon_vert:sf,meshtoon_frag:af,points_vert:of,points_frag:lf,shadow_vert:cf,shadow_frag:uf,sprite_vert:hf,sprite_frag:df},ft={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},un={basic:{uniforms:Pe([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:Pe([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new te(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:Pe([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:Pe([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:Pe([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new te(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:Pe([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:Pe([ft.points,ft.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:Pe([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:Pe([ft.common,ft.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:Pe([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:Pe([ft.sprite,ft.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:Pe([ft.common,ft.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:Pe([ft.lights,ft.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};un.physical={uniforms:Pe([un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};const Fr={r:0,b:0,g:0},Yn=new An,ff=new me;function pf(i,t,e,n,r,s,a){const o=new te(0);let l=s===!0?0:1,c,f,u=null,d=0,p=null;function g(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?e:t).get(y)),y}function S(b){let y=!1;const L=g(b);L===null?h(o,l):L&&L.isColor&&(h(L,1),y=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,y){const L=g(y);L&&(L.isCubeTexture||L.mapping===ns)?(f===void 0&&(f=new Ee(new hr(1,1,1),new de({name:"BackgroundCubeMaterial",uniforms:zi(un.backgroundCube.uniforms),vertexShader:un.backgroundCube.vertexShader,fragmentShader:un.backgroundCube.fragmentShader,side:Oe,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(A,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),Yn.copy(y.backgroundRotation),Yn.x*=-1,Yn.y*=-1,Yn.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Yn.y*=-1,Yn.z*=-1),f.material.uniforms.envMap.value=L,f.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(ff.makeRotationFromEuler(Yn)),f.material.toneMapped=Jt.getTransfer(L.colorSpace)!==oe,(u!==L||d!==L.version||p!==i.toneMapping)&&(f.material.needsUpdate=!0,u=L,d=L.version,p=i.toneMapping),f.layers.enableAll(),b.unshift(f,f.geometry,f.material,0,0,null)):L&&L.isTexture&&(c===void 0&&(c=new Ee(new si(2,2),new de({name:"BackgroundMaterial",uniforms:zi(un.background.uniforms),vertexShader:un.background.vertexShader,fragmentShader:un.background.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=L,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Jt.getTransfer(L.colorSpace)!==oe,L.matrixAutoUpdate===!0&&L.updateMatrix(),c.material.uniforms.uvTransform.value.copy(L.matrix),(u!==L||d!==L.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=L,d=L.version,p=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function h(b,y){b.getRGB(Fr,Pl(i)),n.buffers.color.setClear(Fr.r,Fr.g,Fr.b,y,a)}function T(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,y=1){o.set(b),l=y,h(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,h(o,l)},render:S,addToRenderList:m,dispose:T}}function mf(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null);let s=r,a=!1;function o(_,C,O,I,z){let k=!1;const D=u(I,O,C);s!==D&&(s=D,c(s.object)),k=p(_,I,O,z),k&&g(_,I,O,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,y(_,C,O,I),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function f(_){return i.deleteVertexArray(_)}function u(_,C,O){const I=O.wireframe===!0;let z=n[_.id];z===void 0&&(z={},n[_.id]=z);let k=z[C.id];k===void 0&&(k={},z[C.id]=k);let D=k[I];return D===void 0&&(D=d(l()),k[I]=D),D}function d(_){const C=[],O=[],I=[];for(let z=0;z<e;z++)C[z]=0,O[z]=0,I[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:O,attributeDivisors:I,object:_,attributes:{},index:null}}function p(_,C,O,I){const z=s.attributes,k=C.attributes;let D=0;const X=O.getAttributes();for(const G in X)if(X[G].location>=0){const et=z[G];let nt=k[G];if(nt===void 0&&(G==="instanceMatrix"&&_.instanceMatrix&&(nt=_.instanceMatrix),G==="instanceColor"&&_.instanceColor&&(nt=_.instanceColor)),et===void 0||et.attribute!==nt||nt&&et.data!==nt.data)return!0;D++}return s.attributesNum!==D||s.index!==I}function g(_,C,O,I){const z={},k=C.attributes;let D=0;const X=O.getAttributes();for(const G in X)if(X[G].location>=0){let et=k[G];et===void 0&&(G==="instanceMatrix"&&_.instanceMatrix&&(et=_.instanceMatrix),G==="instanceColor"&&_.instanceColor&&(et=_.instanceColor));const nt={};nt.attribute=et,et&&et.data&&(nt.data=et.data),z[G]=nt,D++}s.attributes=z,s.attributesNum=D,s.index=I}function S(){const _=s.newAttributes;for(let C=0,O=_.length;C<O;C++)_[C]=0}function m(_){h(_,0)}function h(_,C){const O=s.newAttributes,I=s.enabledAttributes,z=s.attributeDivisors;O[_]=1,I[_]===0&&(i.enableVertexAttribArray(_),I[_]=1),z[_]!==C&&(i.vertexAttribDivisor(_,C),z[_]=C)}function T(){const _=s.newAttributes,C=s.enabledAttributes;for(let O=0,I=C.length;O<I;O++)C[O]!==_[O]&&(i.disableVertexAttribArray(O),C[O]=0)}function b(_,C,O,I,z,k,D){D===!0?i.vertexAttribIPointer(_,C,O,z,k):i.vertexAttribPointer(_,C,O,I,z,k)}function y(_,C,O,I){S();const z=I.attributes,k=O.getAttributes(),D=C.defaultAttributeValues;for(const X in k){const G=k[X];if(G.location>=0){let J=z[X];if(J===void 0&&(X==="instanceMatrix"&&_.instanceMatrix&&(J=_.instanceMatrix),X==="instanceColor"&&_.instanceColor&&(J=_.instanceColor)),J!==void 0){const et=J.normalized,nt=J.itemSize,pt=t.get(J);if(pt===void 0)continue;const wt=pt.buffer,Q=pt.type,ot=pt.bytesPerElement,q=Q===i.INT||Q===i.UNSIGNED_INT||J.gpuType===Na;if(J.isInterleavedBufferAttribute){const K=J.data,ht=K.stride,vt=J.offset;if(K.isInstancedInterleavedBuffer){for(let it=0;it<G.locationSize;it++)h(G.location+it,K.meshPerAttribute);_.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let it=0;it<G.locationSize;it++)m(G.location+it);i.bindBuffer(i.ARRAY_BUFFER,wt);for(let it=0;it<G.locationSize;it++)b(G.location+it,nt/G.locationSize,Q,et,ht*ot,(vt+nt/G.locationSize*it)*ot,q)}else{if(J.isInstancedBufferAttribute){for(let K=0;K<G.locationSize;K++)h(G.location+K,J.meshPerAttribute);_.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let K=0;K<G.locationSize;K++)m(G.location+K);i.bindBuffer(i.ARRAY_BUFFER,wt);for(let K=0;K<G.locationSize;K++)b(G.location+K,nt/G.locationSize,Q,et,nt*ot,nt/G.locationSize*K*ot,q)}}else if(D!==void 0){const et=D[X];if(et!==void 0)switch(et.length){case 2:i.vertexAttrib2fv(G.location,et);break;case 3:i.vertexAttrib3fv(G.location,et);break;case 4:i.vertexAttrib4fv(G.location,et);break;default:i.vertexAttrib1fv(G.location,et)}}}}T()}function L(){R();for(const _ in n){const C=n[_];for(const O in C){const I=C[O];for(const z in I)f(I[z].object),delete I[z];delete C[O]}delete n[_]}}function A(_){if(n[_.id]===void 0)return;const C=n[_.id];for(const O in C){const I=C[O];for(const z in I)f(I[z].object),delete I[z];delete C[O]}delete n[_.id]}function E(_){for(const C in n){const O=n[C];if(O[_.id]===void 0)continue;const I=O[_.id];for(const z in I)f(I[z].object),delete I[z];delete O[_.id]}}function R(){x(),a=!0,s!==r&&(s=r,c(s.object))}function x(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:R,resetDefaultState:x,dispose:L,releaseStatesOfGeometry:A,releaseStatesOfProgram:E,initAttributes:S,enableAttribute:m,disableUnusedAttributes:T}}function gf(i,t,e){let n;function r(c){n=c}function s(c,f){i.drawArrays(n,c,f),e.update(f,n,1)}function a(c,f,u){u!==0&&(i.drawArraysInstanced(n,c,f,u),e.update(f,n,u))}function o(c,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,f,0,u);let p=0;for(let g=0;g<u;g++)p+=f[g];e.update(p,n,1)}function l(c,f,u,d){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],f[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,f,0,d,0,u);let g=0;for(let S=0;S<u;S++)g+=f[S]*d[S];e.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function _f(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(E){return!(E!==sn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){const R=E===yn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==bn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==xn&&!R)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:S,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:T,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:L,maxSamples:A}}function vf(i){const t=this;let e=null,n=0,r=!1,s=!1;const a=new Un,o=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||n!==0||r;return r=d,n=u.length,p},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=f(u,d,0)},this.setState=function(u,d,p){const g=u.clippingPlanes,S=u.clipIntersection,m=u.clipShadows,h=i.get(u);if(!r||g===null||g.length===0||s&&!m)s?f(null):c();else{const T=s?0:n,b=T*4;let y=h.clippingState||null;l.value=y,y=f(g,d,b,p);for(let L=0;L!==b;++L)y[L]=e[L];h.clippingState=y,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(u,d,p,g){const S=u!==null?u.length:0;let m=null;if(S!==0){if(m=l.value,g!==!0||m===null){const h=p+S*4,T=d.matrixWorldInverse;o.getNormalMatrix(T),(m===null||m.length<h)&&(m=new Float32Array(h));for(let b=0,y=p;b!==S;++b,y+=4)a.copy(u[b]).applyMatrix4(T,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,m}}function xf(i){let t=new WeakMap;function e(a,o){return o===Ks?a.mapping=Ui:o===$s&&(a.mapping=Ni),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Ks||o===$s)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new xu(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",r),e(c.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const wi=4,Ro=[.125,.215,.35,.446,.526,.582],$n=20,Ds=new Nl,Co=new te;let Ls=null,Is=0,Us=0,Ns=!1;const jn=(1+Math.sqrt(5))/2,Ei=1/jn,Po=[new N(-jn,Ei,0),new N(jn,Ei,0),new N(-Ei,0,jn),new N(Ei,0,jn),new N(0,jn,-Ei),new N(0,jn,Ei),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],Mf=new N;class Do{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100,s={}){const{size:a=256,position:o=Mf}=s;Ls=this._renderer.getRenderTarget(),Is=this._renderer.getActiveCubeFace(),Us=this._renderer.getActiveMipmapLevel(),Ns=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,r,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Io(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ls,Is,Us),this._renderer.xr.enabled=Ns,t.scissorTest=!1,Or(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ui||t.mapping===Ni?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ls=this._renderer.getRenderTarget(),Is=this._renderer.getActiveCubeFace(),Us=this._renderer.getActiveMipmapLevel(),Ns=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:hn,minFilter:hn,generateMipmaps:!1,type:yn,format:sn,colorSpace:Bi,depthBuffer:!1},r=Lo(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lo(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Sf(s)),this._blurMaterial=yf(s,t,e)}return r}_compileMaterial(t){const e=new Ee(this._lodPlanes[0],t);this._renderer.compile(e,Ds)}_sceneToCubeUV(t,e,n,r,s){const l=new je(90,1,e,n),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(Co),u.toneMapping=On,u.autoClear=!1;const g=new ss({name:"PMREM.Background",side:Oe,depthWrite:!1,depthTest:!1}),S=new Ee(new hr,g);let m=!1;const h=t.background;h?h.isColor&&(g.color.copy(h),t.background=null,m=!0):(g.color.copy(Co),m=!0);for(let T=0;T<6;T++){const b=T%3;b===0?(l.up.set(0,c[T],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+f[T],s.y,s.z)):b===1?(l.up.set(0,0,c[T]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+f[T],s.z)):(l.up.set(0,c[T],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+f[T]));const y=this._cubeSize;Or(r,b*y,T>2?y:0,y,y),u.setRenderTarget(r),m&&u.render(S,l),u.render(t,l)}S.geometry.dispose(),S.material.dispose(),u.toneMapping=p,u.autoClear=d,t.background=h}_textureToCubeUV(t,e){const n=this._renderer,r=t.mapping===Ui||t.mapping===Ni;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uo()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Io());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new Ee(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const l=this._cubeSize;Or(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Ds)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Po[(r-s-1)%Po.length];this._blur(t,s-1,s,a,o)}e.autoClear=n}_blur(t,e,n,r,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,r,"latitudinal",s),this._halfBlur(a,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,u=new Ee(this._lodPlanes[r],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*$n-1),S=s/g,m=isFinite(s)?1+Math.floor(f*S):$n;m>$n&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${$n}`);const h=[];let T=0;for(let E=0;E<$n;++E){const R=E/S,x=Math.exp(-R*R/2);h.push(x),E===0?T+=x:E<m&&(T+=2*x)}for(let E=0;E<h.length;E++)h[E]=h[E]/T;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=h,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-n;const y=this._sizeLods[r],L=3*y*(r>b-wi?r-b+wi:0),A=4*(this._cubeSize-y);Or(e,L,A,3*y,2*y),l.setRenderTarget(e),l.render(u,Ds)}}function Sf(i){const t=[],e=[],n=[];let r=i;const s=i-wi+1+Ro.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);e.push(o);let l=1/o;a>i-wi?l=Ro[a-i+wi-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),f=-c,u=1+c,d=[f,f,u,f,u,u,f,f,u,u,f,u],p=6,g=6,S=3,m=2,h=1,T=new Float32Array(S*g*p),b=new Float32Array(m*g*p),y=new Float32Array(h*g*p);for(let A=0;A<p;A++){const E=A%3*2/3-1,R=A>2?0:-1,x=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];T.set(x,S*g*A),b.set(d,m*g*A);const _=[A,A,A,A,A,A];y.set(_,h*g*A)}const L=new Xe;L.setAttribute("position",new Le(T,S)),L.setAttribute("uv",new Le(b,m)),L.setAttribute("faceIndex",new Le(y,h)),t.push(L),r>wi&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Lo(i,t,e){const n=new on(i,t,e);return n.texture.mapping=ns,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Or(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function yf(i,t,e){const n=new Float32Array($n),r=new N(0,1,0);return new de({name:"SphericalGaussianBlur",defines:{n:$n,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Ya(),fragmentShader:`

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
		`,blending:Sn,depthTest:!1,depthWrite:!1})}function Io(){return new de({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ya(),fragmentShader:`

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
		`,blending:Sn,depthTest:!1,depthWrite:!1})}function Uo(){return new de({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ya(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Sn,depthTest:!1,depthWrite:!1})}function Ya(){return`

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
	`}function Ef(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Ks||l===$s,f=l===Ui||l===Ni;if(c||f){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Do(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const p=o.image;return c&&p&&p.height>0||f&&p&&r(p)?(e===null&&(e=new Do(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function r(o){let l=0;const c=6;for(let f=0;f<c;f++)o[f]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Tf(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const r=e(n);return r===null&&Zn("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function bf(i,t,e,n){const r={},s=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete r[d.id];const p=s.get(d);p&&(t.remove(p),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return r[d.id]===!0||(d.addEventListener("dispose",a),r[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const p in d)t.update(d[p],i.ARRAY_BUFFER)}function c(u){const d=[],p=u.index,g=u.attributes.position;let S=0;if(p!==null){const T=p.array;S=p.version;for(let b=0,y=T.length;b<y;b+=3){const L=T[b+0],A=T[b+1],E=T[b+2];d.push(L,A,A,E,E,L)}}else if(g!==void 0){const T=g.array;S=g.version;for(let b=0,y=T.length/3-1;b<y;b+=3){const L=b+0,A=b+1,E=b+2;d.push(L,A,A,E,E,L)}}else return;const m=new(bl(d)?Cl:Rl)(d,1);m.version=S;const h=s.get(u);h&&t.remove(h),s.set(u,m)}function f(u){const d=s.get(u);if(d){const p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:f}}function Af(i,t,e){let n;function r(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,p){i.drawElements(n,p,s,d*a),e.update(p,n,1)}function c(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,s,d*a,g),e.update(p,n,g))}function f(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,d,0,g);let m=0;for(let h=0;h<g;h++)m+=p[h];e.update(m,n,1)}function u(d,p,g,S){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<d.length;h++)c(d[h]/a,p[h],S[h]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,s,d,0,S,0,g);let h=0;for(let T=0;T<g;T++)h+=p[T]*S[T];e.update(h,n,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function wf(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(s/3);break;case i.LINES:e.lines+=o*(s/2);break;case i.LINE_STRIP:e.lines+=o*(s-1);break;case i.LINE_LOOP:e.lines+=o*s;break;case i.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function Rf(i,t,e){const n=new WeakMap,r=new pe;function s(a,o,l){const c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=f!==void 0?f.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let x=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",x)};d!==void 0&&d.texture.dispose();const p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],T=o.morphAttributes.color||[];let b=0;p===!0&&(b=1),g===!0&&(b=2),S===!0&&(b=3);let y=o.attributes.position.count*b,L=1;y>t.maxTextureSize&&(L=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const A=new Float32Array(y*L*4*u),E=new Al(A,y,L,u);E.type=xn,E.needsUpdate=!0;const R=b*4;for(let _=0;_<u;_++){const C=m[_],O=h[_],I=T[_],z=y*L*4*_;for(let k=0;k<C.count;k++){const D=k*R;p===!0&&(r.fromBufferAttribute(C,k),A[z+D+0]=r.x,A[z+D+1]=r.y,A[z+D+2]=r.z,A[z+D+3]=0),g===!0&&(r.fromBufferAttribute(O,k),A[z+D+4]=r.x,A[z+D+5]=r.y,A[z+D+6]=r.z,A[z+D+7]=0),S===!0&&(r.fromBufferAttribute(I,k),A[z+D+8]=r.x,A[z+D+9]=r.y,A[z+D+10]=r.z,A[z+D+11]=I.itemSize===4?r.w:1)}}d={count:u,texture:E,size:new Dt(y,L)},n.set(o,d),o.addEventListener("dispose",x)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let S=0;S<c.length;S++)p+=c[S];const g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function Cf(i,t,e,n){let r=new WeakMap;function s(l){const c=n.render.frame,f=l.geometry,u=t.get(l,f);if(r.get(u)!==c&&(t.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return u}function a(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:a}}const Ol=new Be,No=new Ul(1,1),Bl=new Al,zl=new iu,kl=new Dl,Fo=[],Oo=[],Bo=new Float32Array(16),zo=new Float32Array(9),ko=new Float32Array(4);function Gi(i,t,e){const n=i[0];if(n<=0||n>0)return i;const r=t*e;let s=Fo[r];if(s===void 0&&(s=new Float32Array(r),Fo[r]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(s,o)}return s}function Me(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Se(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function as(i,t){let e=Oo[t];e===void 0&&(e=new Int32Array(t),Oo[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Pf(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Df(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2fv(this.addr,t),Se(e,t)}}function Lf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Me(e,t))return;i.uniform3fv(this.addr,t),Se(e,t)}}function If(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4fv(this.addr,t),Se(e,t)}}function Uf(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,n))return;ko.set(n),i.uniformMatrix2fv(this.addr,!1,ko),Se(e,n)}}function Nf(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,n))return;zo.set(n),i.uniformMatrix3fv(this.addr,!1,zo),Se(e,n)}}function Ff(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,n))return;Bo.set(n),i.uniformMatrix4fv(this.addr,!1,Bo),Se(e,n)}}function Of(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Bf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2iv(this.addr,t),Se(e,t)}}function zf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;i.uniform3iv(this.addr,t),Se(e,t)}}function kf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4iv(this.addr,t),Se(e,t)}}function Hf(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Gf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2uiv(this.addr,t),Se(e,t)}}function Vf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;i.uniform3uiv(this.addr,t),Se(e,t)}}function Wf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4uiv(this.addr,t),Se(e,t)}}function Xf(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(No.compareFunction=Tl,s=No):s=Ol,e.setTexture2D(t||s,r)}function Qf(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||zl,r)}function Yf(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||kl,r)}function qf(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||Bl,r)}function Zf(i){switch(i){case 5126:return Pf;case 35664:return Df;case 35665:return Lf;case 35666:return If;case 35674:return Uf;case 35675:return Nf;case 35676:return Ff;case 5124:case 35670:return Of;case 35667:case 35671:return Bf;case 35668:case 35672:return zf;case 35669:case 35673:return kf;case 5125:return Hf;case 36294:return Gf;case 36295:return Vf;case 36296:return Wf;case 35678:case 36198:case 36298:case 36306:case 35682:return Xf;case 35679:case 36299:case 36307:return Qf;case 35680:case 36300:case 36308:case 36293:return Yf;case 36289:case 36303:case 36311:case 36292:return qf}}function jf(i,t){i.uniform1fv(this.addr,t)}function Kf(i,t){const e=Gi(t,this.size,2);i.uniform2fv(this.addr,e)}function $f(i,t){const e=Gi(t,this.size,3);i.uniform3fv(this.addr,e)}function Jf(i,t){const e=Gi(t,this.size,4);i.uniform4fv(this.addr,e)}function tp(i,t){const e=Gi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ep(i,t){const e=Gi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function np(i,t){const e=Gi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ip(i,t){i.uniform1iv(this.addr,t)}function rp(i,t){i.uniform2iv(this.addr,t)}function sp(i,t){i.uniform3iv(this.addr,t)}function ap(i,t){i.uniform4iv(this.addr,t)}function op(i,t){i.uniform1uiv(this.addr,t)}function lp(i,t){i.uniform2uiv(this.addr,t)}function cp(i,t){i.uniform3uiv(this.addr,t)}function up(i,t){i.uniform4uiv(this.addr,t)}function hp(i,t,e){const n=this.cache,r=t.length,s=as(e,r);Me(n,s)||(i.uniform1iv(this.addr,s),Se(n,s));for(let a=0;a!==r;++a)e.setTexture2D(t[a]||Ol,s[a])}function dp(i,t,e){const n=this.cache,r=t.length,s=as(e,r);Me(n,s)||(i.uniform1iv(this.addr,s),Se(n,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||zl,s[a])}function fp(i,t,e){const n=this.cache,r=t.length,s=as(e,r);Me(n,s)||(i.uniform1iv(this.addr,s),Se(n,s));for(let a=0;a!==r;++a)e.setTextureCube(t[a]||kl,s[a])}function pp(i,t,e){const n=this.cache,r=t.length,s=as(e,r);Me(n,s)||(i.uniform1iv(this.addr,s),Se(n,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||Bl,s[a])}function mp(i){switch(i){case 5126:return jf;case 35664:return Kf;case 35665:return $f;case 35666:return Jf;case 35674:return tp;case 35675:return ep;case 35676:return np;case 5124:case 35670:return ip;case 35667:case 35671:return rp;case 35668:case 35672:return sp;case 35669:case 35673:return ap;case 5125:return op;case 36294:return lp;case 36295:return cp;case 36296:return up;case 35678:case 36198:case 36298:case 36306:case 35682:return hp;case 35679:case 36299:case 36307:return dp;case 35680:case 36300:case 36308:case 36293:return fp;case 36289:case 36303:case 36311:case 36292:return pp}}class gp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Zf(e.type)}}class _p{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=mp(e.type)}}class vp{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(t,e[o.id],n)}}}const Fs=/(\w+)(\])?(\[|\.)?/g;function Ho(i,t){i.seq.push(t),i.map[t.id]=t}function xp(i,t,e){const n=i.name,r=n.length;for(Fs.lastIndex=0;;){const s=Fs.exec(n),a=Fs.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Ho(e,c===void 0?new gp(o,i,t):new _p(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new vp(o),Ho(e,u)),e=u}}}class Yr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=t.getActiveUniform(e,r),a=t.getUniformLocation(e,s.name);xp(s,a,this)}}setValue(t,e,n,r){const s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){const r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,a=e.length;s!==a;++s){const o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,r)}}static seqWithValue(t,e){const n=[];for(let r=0,s=t.length;r!==s;++r){const a=t[r];a.id in e&&n.push(a)}return n}}function Go(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Mp=37297;let Sp=0;function yp(i,t){const e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Vo=new Qt;function Ep(i){Jt._getMatrix(Vo,Jt.workingColorSpace,i);const t=`mat3( ${Vo.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(i)){case $r:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Wo(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=i.getShaderInfoLog(t).trim();if(n&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+yp(i.getShaderSource(t),a)}else return r}function Tp(i,t){const e=Ep(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function bp(i,t){let e;switch(t){case ol:e="Linear";break;case ll:e="Reinhard";break;case cl:e="Cineon";break;case Ua:e="ACESFilmic";break;case hl:e="AgX";break;case dl:e="Neutral";break;case ul:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Br=new N;function Ap(){Jt.getLuminanceCoefficients(Br);const i=Br.x.toFixed(4),t=Br.y.toFixed(4),e=Br.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ji).join(`
`)}function Rp(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Cp(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(t,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ji(i){return i!==""}function Xo(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Qo(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Pp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pa(i){return i.replace(Pp,Lp)}const Dp=new Map;function Lp(i,t){let e=Yt[t];if(e===void 0){const n=Dp.get(t);if(n!==void 0)e=Yt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Pa(e)}const Ip=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yo(i){return i.replace(Ip,Up)}function Up(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function qo(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Np(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===sl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Jl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===_n&&(t="SHADOWMAP_TYPE_VSM"),t}function Fp(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ui:case Ni:t="ENVMAP_TYPE_CUBE";break;case ns:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Op(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ni:t="ENVMAP_MODE_REFRACTION";break}return t}function Bp(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case al:t="ENVMAP_BLENDING_MULTIPLY";break;case vc:t="ENVMAP_BLENDING_MIX";break;case xc:t="ENVMAP_BLENDING_ADD";break}return t}function zp(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function kp(i,t,e,n){const r=i.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Np(e),c=Fp(e),f=Op(e),u=Bp(e),d=zp(e),p=wp(e),g=Rp(s),S=r.createProgram();let m,h,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ji).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ji).join(`
`),h.length>0&&(h+=`
`)):(m=[qo(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ji).join(`
`),h=[qo(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==On?"#define TONE_MAPPING":"",e.toneMapping!==On?Yt.tonemapping_pars_fragment:"",e.toneMapping!==On?bp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,Tp("linearToOutputTexel",e.outputColorSpace),Ap(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ji).join(`
`)),a=Pa(a),a=Xo(a,e),a=Qo(a,e),o=Pa(o),o=Xo(o,e),o=Qo(o,e),a=Yo(a),o=Yo(o),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",e.glslVersion===eo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===eo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const b=T+m+a,y=T+h+o,L=Go(r,r.VERTEX_SHADER,b),A=Go(r,r.FRAGMENT_SHADER,y);r.attachShader(S,L),r.attachShader(S,A),e.index0AttributeName!==void 0?r.bindAttribLocation(S,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(S,0,"position"),r.linkProgram(S);function E(C){if(i.debug.checkShaderErrors){const O=r.getProgramInfoLog(S).trim(),I=r.getShaderInfoLog(L).trim(),z=r.getShaderInfoLog(A).trim();let k=!0,D=!0;if(r.getProgramParameter(S,r.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,S,L,A);else{const X=Wo(r,L,"vertex"),G=Wo(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(S,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+O+`
`+X+`
`+G)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(I===""||z==="")&&(D=!1);D&&(C.diagnostics={runnable:k,programLog:O,vertexShader:{log:I,prefix:m},fragmentShader:{log:z,prefix:h}})}r.deleteShader(L),r.deleteShader(A),R=new Yr(r,S),x=Cp(r,S)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let x;this.getAttributes=function(){return x===void 0&&E(this),x};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(S,Mp)),_},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(S),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Sp++,this.cacheKey=t,this.usedTimes=1,this.program=S,this.vertexShader=L,this.fragmentShader=A,this}let Hp=0;class Gp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Vp(t),e.set(t,n)),n}}class Vp{constructor(t){this.id=Hp++,this.code=t,this.usedTimes=0}}function Wp(i,t,e,n,r,s,a){const o=new Va,l=new Gp,c=new Set,f=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures;let p=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,_,C,O,I){const z=O.fog,k=I.geometry,D=x.isMeshStandardMaterial?O.environment:null,X=(x.isMeshStandardMaterial?e:t).get(x.envMap||D),G=X&&X.mapping===ns?X.image.height:null,J=g[x.type];x.precision!==null&&(p=r.getMaxPrecision(x.precision),p!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",p,"instead."));const et=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,nt=et!==void 0?et.length:0;let pt=0;k.morphAttributes.position!==void 0&&(pt=1),k.morphAttributes.normal!==void 0&&(pt=2),k.morphAttributes.color!==void 0&&(pt=3);let wt,Q,ot,q;if(J){const ee=un[J];wt=ee.vertexShader,Q=ee.fragmentShader}else wt=x.vertexShader,Q=x.fragmentShader,l.update(x),ot=l.getVertexShaderID(x),q=l.getFragmentShaderID(x);const K=i.getRenderTarget(),ht=i.state.buffers.depth.getReversed(),vt=I.isInstancedMesh===!0,it=I.isBatchedMesh===!0,xt=!!x.map,Vt=!!x.matcap,Ct=!!X,P=!!x.aoMap,Rt=!!x.lightMap,Ft=!!x.bumpMap,Bt=!!x.normalMap,Mt=!!x.displacementMap,Wt=!!x.emissiveMap,bt=!!x.metalnessMap,w=!!x.roughnessMap,M=x.anisotropy>0,V=x.clearcoat>0,j=x.dispersion>0,tt=x.iridescence>0,Z=x.sheen>0,Tt=x.transmission>0,lt=M&&!!x.anisotropyMap,dt=V&&!!x.clearcoatMap,Xt=V&&!!x.clearcoatNormalMap,at=V&&!!x.clearcoatRoughnessMap,_t=tt&&!!x.iridescenceMap,Lt=tt&&!!x.iridescenceThicknessMap,It=Z&&!!x.sheenColorMap,St=Z&&!!x.sheenRoughnessMap,qt=!!x.specularMap,Ot=!!x.specularColorMap,Kt=!!x.specularIntensityMap,F=Tt&&!!x.transmissionMap,ct=Tt&&!!x.thicknessMap,Y=!!x.gradientMap,$=!!x.alphaMap,ut=x.alphaTest>0,gt=!!x.alphaHash,Ht=!!x.extensions;let ue=On;x.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(ue=i.toneMapping);const ge={shaderID:J,shaderType:x.type,shaderName:x.name,vertexShader:wt,fragmentShader:Q,defines:x.defines,customVertexShaderID:ot,customFragmentShaderID:q,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:p,batching:it,batchingColor:it&&I._colorsTexture!==null,instancing:vt,instancingColor:vt&&I.instanceColor!==null,instancingMorph:vt&&I.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Bi,alphaToCoverage:!!x.alphaToCoverage,map:xt,matcap:Vt,envMap:Ct,envMapMode:Ct&&X.mapping,envMapCubeUVHeight:G,aoMap:P,lightMap:Rt,bumpMap:Ft,normalMap:Bt,displacementMap:d&&Mt,emissiveMap:Wt,normalMapObjectSpace:Bt&&x.normalMapType===Tc,normalMapTangentSpace:Bt&&x.normalMapType===Ec,metalnessMap:bt,roughnessMap:w,anisotropy:M,anisotropyMap:lt,clearcoat:V,clearcoatMap:dt,clearcoatNormalMap:Xt,clearcoatRoughnessMap:at,dispersion:j,iridescence:tt,iridescenceMap:_t,iridescenceThicknessMap:Lt,sheen:Z,sheenColorMap:It,sheenRoughnessMap:St,specularMap:qt,specularColorMap:Ot,specularIntensityMap:Kt,transmission:Tt,transmissionMap:F,thicknessMap:ct,gradientMap:Y,opaque:x.transparent===!1&&x.blending===ei&&x.alphaToCoverage===!1,alphaMap:$,alphaTest:ut,alphaHash:gt,combine:x.combine,mapUv:xt&&S(x.map.channel),aoMapUv:P&&S(x.aoMap.channel),lightMapUv:Rt&&S(x.lightMap.channel),bumpMapUv:Ft&&S(x.bumpMap.channel),normalMapUv:Bt&&S(x.normalMap.channel),displacementMapUv:Mt&&S(x.displacementMap.channel),emissiveMapUv:Wt&&S(x.emissiveMap.channel),metalnessMapUv:bt&&S(x.metalnessMap.channel),roughnessMapUv:w&&S(x.roughnessMap.channel),anisotropyMapUv:lt&&S(x.anisotropyMap.channel),clearcoatMapUv:dt&&S(x.clearcoatMap.channel),clearcoatNormalMapUv:Xt&&S(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&S(x.clearcoatRoughnessMap.channel),iridescenceMapUv:_t&&S(x.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&S(x.iridescenceThicknessMap.channel),sheenColorMapUv:It&&S(x.sheenColorMap.channel),sheenRoughnessMapUv:St&&S(x.sheenRoughnessMap.channel),specularMapUv:qt&&S(x.specularMap.channel),specularColorMapUv:Ot&&S(x.specularColorMap.channel),specularIntensityMapUv:Kt&&S(x.specularIntensityMap.channel),transmissionMapUv:F&&S(x.transmissionMap.channel),thicknessMapUv:ct&&S(x.thicknessMap.channel),alphaMapUv:$&&S(x.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Bt||M),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!k.attributes.uv&&(xt||$),fog:!!z,useFog:x.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ht,skinning:I.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:pt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ue,decodeVideoTexture:xt&&x.map.isVideoTexture===!0&&Jt.getTransfer(x.map.colorSpace)===oe,decodeVideoTextureEmissive:Wt&&x.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(x.emissiveMap.colorSpace)===oe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===vn,flipSided:x.side===Oe,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ht&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&x.extensions.multiDraw===!0||it)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ge.vertexUv1s=c.has(1),ge.vertexUv2s=c.has(2),ge.vertexUv3s=c.has(3),c.clear(),ge}function h(x){const _=[];if(x.shaderID?_.push(x.shaderID):(_.push(x.customVertexShaderID),_.push(x.customFragmentShaderID)),x.defines!==void 0)for(const C in x.defines)_.push(C),_.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(T(_,x),b(_,x),_.push(i.outputColorSpace)),_.push(x.customProgramCacheKey),_.join()}function T(x,_){x.push(_.precision),x.push(_.outputColorSpace),x.push(_.envMapMode),x.push(_.envMapCubeUVHeight),x.push(_.mapUv),x.push(_.alphaMapUv),x.push(_.lightMapUv),x.push(_.aoMapUv),x.push(_.bumpMapUv),x.push(_.normalMapUv),x.push(_.displacementMapUv),x.push(_.emissiveMapUv),x.push(_.metalnessMapUv),x.push(_.roughnessMapUv),x.push(_.anisotropyMapUv),x.push(_.clearcoatMapUv),x.push(_.clearcoatNormalMapUv),x.push(_.clearcoatRoughnessMapUv),x.push(_.iridescenceMapUv),x.push(_.iridescenceThicknessMapUv),x.push(_.sheenColorMapUv),x.push(_.sheenRoughnessMapUv),x.push(_.specularMapUv),x.push(_.specularColorMapUv),x.push(_.specularIntensityMapUv),x.push(_.transmissionMapUv),x.push(_.thicknessMapUv),x.push(_.combine),x.push(_.fogExp2),x.push(_.sizeAttenuation),x.push(_.morphTargetsCount),x.push(_.morphAttributeCount),x.push(_.numDirLights),x.push(_.numPointLights),x.push(_.numSpotLights),x.push(_.numSpotLightMaps),x.push(_.numHemiLights),x.push(_.numRectAreaLights),x.push(_.numDirLightShadows),x.push(_.numPointLightShadows),x.push(_.numSpotLightShadows),x.push(_.numSpotLightShadowsWithMaps),x.push(_.numLightProbes),x.push(_.shadowMapType),x.push(_.toneMapping),x.push(_.numClippingPlanes),x.push(_.numClipIntersection),x.push(_.depthPacking)}function b(x,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),x.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),x.push(o.mask)}function y(x){const _=g[x.type];let C;if(_){const O=un[_];C=lr.clone(O.uniforms)}else C=x.uniforms;return C}function L(x,_){let C;for(let O=0,I=f.length;O<I;O++){const z=f[O];if(z.cacheKey===_){C=z,++C.usedTimes;break}}return C===void 0&&(C=new kp(i,_,x,s),f.push(C)),C}function A(x){if(--x.usedTimes===0){const _=f.indexOf(x);f[_]=f[f.length-1],f.pop(),x.destroy()}}function E(x){l.remove(x)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:y,acquireProgram:L,releaseProgram:A,releaseShaderCache:E,programs:f,dispose:R}}function Xp(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function Qp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Zo(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function jo(){const i=[];let t=0;const e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function a(u,d,p,g,S,m){let h=i[t];return h===void 0?(h={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:S,group:m},i[t]=h):(h.id=u.id,h.object=u,h.geometry=d,h.material=p,h.groupOrder=g,h.renderOrder=u.renderOrder,h.z=S,h.group=m),t++,h}function o(u,d,p,g,S,m){const h=a(u,d,p,g,S,m);p.transmission>0?n.push(h):p.transparent===!0?r.push(h):e.push(h)}function l(u,d,p,g,S,m){const h=a(u,d,p,g,S,m);p.transmission>0?n.unshift(h):p.transparent===!0?r.unshift(h):e.unshift(h)}function c(u,d){e.length>1&&e.sort(u||Qp),n.length>1&&n.sort(d||Zo),r.length>1&&r.sort(d||Zo)}function f(){for(let u=t,d=i.length;u<d;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:o,unshift:l,finish:f,sort:c}}function Yp(){let i=new WeakMap;function t(n,r){const s=i.get(n);let a;return s===void 0?(a=new jo,i.set(n,[a])):r>=s.length?(a=new jo,s.push(a)):a=s[r],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function qp(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new te};break;case"SpotLight":e={position:new N,direction:new N,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function Zp(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let jp=0;function Kp(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function $p(i){const t=new qp,e=Zp(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);const r=new N,s=new me,a=new me;function o(c){let f=0,u=0,d=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let p=0,g=0,S=0,m=0,h=0,T=0,b=0,y=0,L=0,A=0,E=0;c.sort(Kp);for(let x=0,_=c.length;x<_;x++){const C=c[x],O=C.color,I=C.intensity,z=C.distance,k=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)f+=O.r*I,u+=O.g*I,d+=O.b*I;else if(C.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(C.sh.coefficients[D],I);E++}else if(C.isDirectionalLight){const D=t.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const X=C.shadow,G=e.get(C);G.shadowIntensity=X.intensity,G.shadowBias=X.bias,G.shadowNormalBias=X.normalBias,G.shadowRadius=X.radius,G.shadowMapSize=X.mapSize,n.directionalShadow[p]=G,n.directionalShadowMap[p]=k,n.directionalShadowMatrix[p]=C.shadow.matrix,T++}n.directional[p]=D,p++}else if(C.isSpotLight){const D=t.get(C);D.position.setFromMatrixPosition(C.matrixWorld),D.color.copy(O).multiplyScalar(I),D.distance=z,D.coneCos=Math.cos(C.angle),D.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),D.decay=C.decay,n.spot[S]=D;const X=C.shadow;if(C.map&&(n.spotLightMap[L]=C.map,L++,X.updateMatrices(C),C.castShadow&&A++),n.spotLightMatrix[S]=X.matrix,C.castShadow){const G=e.get(C);G.shadowIntensity=X.intensity,G.shadowBias=X.bias,G.shadowNormalBias=X.normalBias,G.shadowRadius=X.radius,G.shadowMapSize=X.mapSize,n.spotShadow[S]=G,n.spotShadowMap[S]=k,y++}S++}else if(C.isRectAreaLight){const D=t.get(C);D.color.copy(O).multiplyScalar(I),D.halfWidth.set(C.width*.5,0,0),D.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=D,m++}else if(C.isPointLight){const D=t.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),D.distance=C.distance,D.decay=C.decay,C.castShadow){const X=C.shadow,G=e.get(C);G.shadowIntensity=X.intensity,G.shadowBias=X.bias,G.shadowNormalBias=X.normalBias,G.shadowRadius=X.radius,G.shadowMapSize=X.mapSize,G.shadowCameraNear=X.camera.near,G.shadowCameraFar=X.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=C.shadow.matrix,b++}n.point[g]=D,g++}else if(C.isHemisphereLight){const D=t.get(C);D.skyColor.copy(C.color).multiplyScalar(I),D.groundColor.copy(C.groundColor).multiplyScalar(I),n.hemi[h]=D,h++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ft.LTC_FLOAT_1,n.rectAreaLTC2=ft.LTC_FLOAT_2):(n.rectAreaLTC1=ft.LTC_HALF_1,n.rectAreaLTC2=ft.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=d;const R=n.hash;(R.directionalLength!==p||R.pointLength!==g||R.spotLength!==S||R.rectAreaLength!==m||R.hemiLength!==h||R.numDirectionalShadows!==T||R.numPointShadows!==b||R.numSpotShadows!==y||R.numSpotMaps!==L||R.numLightProbes!==E)&&(n.directional.length=p,n.spot.length=S,n.rectArea.length=m,n.point.length=g,n.hemi.length=h,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=y+L-A,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=E,R.directionalLength=p,R.pointLength=g,R.spotLength=S,R.rectAreaLength=m,R.hemiLength=h,R.numDirectionalShadows=T,R.numPointShadows=b,R.numSpotShadows=y,R.numSpotMaps=L,R.numLightProbes=E,n.version=jp++)}function l(c,f){let u=0,d=0,p=0,g=0,S=0;const m=f.matrixWorldInverse;for(let h=0,T=c.length;h<T;h++){const b=c[h];if(b.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),u++}else if(b.isSpotLight){const y=n.spot[p];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),p++}else if(b.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),a.identity(),s.copy(b.matrixWorld),s.premultiply(m),a.extractRotation(s),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){const y=n.point[d];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){const y=n.hemi[S];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(m),S++}}}return{setup:o,setupView:l,state:n}}function Ko(i){const t=new $p(i),e=[],n=[];function r(f){c.camera=f,e.length=0,n.length=0}function s(f){e.push(f)}function a(f){n.push(f)}function o(){t.setup(e)}function l(f){t.setupView(e,f)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function Jp(i){let t=new WeakMap;function e(r,s=0){const a=t.get(r);let o;return a===void 0?(o=new Ko(i),t.set(r,[o])):s>=a.length?(o=new Ko(i),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const tm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,em=`uniform sampler2D shadow_pass;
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
}`;function nm(i,t,e){let n=new Il;const r=new Dt,s=new Dt,a=new pe,o=new bu({depthPacking:yc}),l=new Au,c={},f=e.maxTextureSize,u={[Tn]:Oe,[Oe]:Tn,[vn]:vn},d=new de({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:tm,fragmentShader:em}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new Xe;g.setAttribute("position",new Le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const S=new Ee(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sl;let h=this.type;this.render=function(A,E,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const x=i.getRenderTarget(),_=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Sn),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const I=h!==_n&&this.type===_n,z=h===_n&&this.type!==_n;for(let k=0,D=A.length;k<D;k++){const X=A[k],G=X.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);const J=G.getFrameExtents();if(r.multiply(J),s.copy(G.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/J.x),r.x=s.x*J.x,G.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/J.y),r.y=s.y*J.y,G.mapSize.y=s.y)),G.map===null||I===!0||z===!0){const nt=this.type!==_n?{minFilter:an,magFilter:an}:{};G.map!==null&&G.map.dispose(),G.map=new on(r.x,r.y,nt),G.map.texture.name=X.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();const et=G.getViewportCount();for(let nt=0;nt<et;nt++){const pt=G.getViewport(nt);a.set(s.x*pt.x,s.y*pt.y,s.x*pt.z,s.y*pt.w),O.viewport(a),G.updateMatrices(X,nt),n=G.getFrustum(),y(E,R,G.camera,X,this.type)}G.isPointLightShadow!==!0&&this.type===_n&&T(G,R),G.needsUpdate=!1}h=this.type,m.needsUpdate=!1,i.setRenderTarget(x,_,C)};function T(A,E){const R=t.update(S);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new on(r.x,r.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(E,null,R,d,S,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(E,null,R,p,S,null)}function b(A,E,R,x){let _=null;const C=R.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)_=C;else if(_=R.isPointLight===!0?l:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const O=_.uuid,I=E.uuid;let z=c[O];z===void 0&&(z={},c[O]=z);let k=z[I];k===void 0&&(k=_.clone(),z[I]=k,E.addEventListener("dispose",L)),_=k}if(_.visible=E.visible,_.wireframe=E.wireframe,x===_n?_.side=E.shadowSide!==null?E.shadowSide:E.side:_.side=E.shadowSide!==null?E.shadowSide:u[E.side],_.alphaMap=E.alphaMap,_.alphaTest=E.alphaTest,_.map=E.map,_.clipShadows=E.clipShadows,_.clippingPlanes=E.clippingPlanes,_.clipIntersection=E.clipIntersection,_.displacementMap=E.displacementMap,_.displacementScale=E.displacementScale,_.displacementBias=E.displacementBias,_.wireframeLinewidth=E.wireframeLinewidth,_.linewidth=E.linewidth,R.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const O=i.properties.get(_);O.light=R}return _}function y(A,E,R,x,_){if(A.visible===!1)return;if(A.layers.test(E.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&_===_n)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,A.matrixWorld);const I=t.update(A),z=A.material;if(Array.isArray(z)){const k=I.groups;for(let D=0,X=k.length;D<X;D++){const G=k[D],J=z[G.materialIndex];if(J&&J.visible){const et=b(A,J,x,_);A.onBeforeShadow(i,A,E,R,I,et,G),i.renderBufferDirect(R,null,I,et,A,G),A.onAfterShadow(i,A,E,R,I,et,G)}}}else if(z.visible){const k=b(A,z,x,_);A.onBeforeShadow(i,A,E,R,I,k,null),i.renderBufferDirect(R,null,I,k,A,null),A.onAfterShadow(i,A,E,R,I,k,null)}}const O=A.children;for(let I=0,z=O.length;I<z;I++)y(O[I],E,R,x,_)}function L(A){A.target.removeEventListener("dispose",L);for(const R in c){const x=c[R],_=A.target.uuid;_ in x&&(x[_].dispose(),delete x[_])}}}const im={[Ws]:Xs,[Qs]:Zs,[Ys]:js,[Ii]:qs,[Xs]:Ws,[Zs]:Qs,[js]:Ys,[qs]:Ii};function rm(i,t){function e(){let F=!1;const ct=new pe;let Y=null;const $=new pe(0,0,0,0);return{setMask:function(ut){Y!==ut&&!F&&(i.colorMask(ut,ut,ut,ut),Y=ut)},setLocked:function(ut){F=ut},setClear:function(ut,gt,Ht,ue,ge){ge===!0&&(ut*=ue,gt*=ue,Ht*=ue),ct.set(ut,gt,Ht,ue),$.equals(ct)===!1&&(i.clearColor(ut,gt,Ht,ue),$.copy(ct))},reset:function(){F=!1,Y=null,$.set(-1,0,0,0)}}}function n(){let F=!1,ct=!1,Y=null,$=null,ut=null;return{setReversed:function(gt){if(ct!==gt){const Ht=t.get("EXT_clip_control");ct?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT);const ue=ut;ut=null,this.setClear(ue)}ct=gt},getReversed:function(){return ct},setTest:function(gt){gt?K(i.DEPTH_TEST):ht(i.DEPTH_TEST)},setMask:function(gt){Y!==gt&&!F&&(i.depthMask(gt),Y=gt)},setFunc:function(gt){if(ct&&(gt=im[gt]),$!==gt){switch(gt){case Ws:i.depthFunc(i.NEVER);break;case Xs:i.depthFunc(i.ALWAYS);break;case Qs:i.depthFunc(i.LESS);break;case Ii:i.depthFunc(i.LEQUAL);break;case Ys:i.depthFunc(i.EQUAL);break;case qs:i.depthFunc(i.GEQUAL);break;case Zs:i.depthFunc(i.GREATER);break;case js:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}$=gt}},setLocked:function(gt){F=gt},setClear:function(gt){ut!==gt&&(ct&&(gt=1-gt),i.clearDepth(gt),ut=gt)},reset:function(){F=!1,Y=null,$=null,ut=null,ct=!1}}}function r(){let F=!1,ct=null,Y=null,$=null,ut=null,gt=null,Ht=null,ue=null,ge=null;return{setTest:function(ee){F||(ee?K(i.STENCIL_TEST):ht(i.STENCIL_TEST))},setMask:function(ee){ct!==ee&&!F&&(i.stencilMask(ee),ct=ee)},setFunc:function(ee,Ue,ke){(Y!==ee||$!==Ue||ut!==ke)&&(i.stencilFunc(ee,Ue,ke),Y=ee,$=Ue,ut=ke)},setOp:function(ee,Ue,ke){(gt!==ee||Ht!==Ue||ue!==ke)&&(i.stencilOp(ee,Ue,ke),gt=ee,Ht=Ue,ue=ke)},setLocked:function(ee){F=ee},setClear:function(ee){ge!==ee&&(i.clearStencil(ee),ge=ee)},reset:function(){F=!1,ct=null,Y=null,$=null,ut=null,gt=null,Ht=null,ue=null,ge=null}}}const s=new e,a=new n,o=new r,l=new WeakMap,c=new WeakMap;let f={},u={},d=new WeakMap,p=[],g=null,S=!1,m=null,h=null,T=null,b=null,y=null,L=null,A=null,E=new te(0,0,0),R=0,x=!1,_=null,C=null,O=null,I=null,z=null;const k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let D=!1,X=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(G)[1]),D=X>=1):G.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),D=X>=2);let J=null,et={};const nt=i.getParameter(i.SCISSOR_BOX),pt=i.getParameter(i.VIEWPORT),wt=new pe().fromArray(nt),Q=new pe().fromArray(pt);function ot(F,ct,Y,$){const ut=new Uint8Array(4),gt=i.createTexture();i.bindTexture(F,gt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<Y;Ht++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(ct,0,i.RGBA,1,1,$,0,i.RGBA,i.UNSIGNED_BYTE,ut):i.texImage2D(ct+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ut);return gt}const q={};q[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),K(i.DEPTH_TEST),a.setFunc(Ii),Ft(!1),Bt(ja),K(i.CULL_FACE),P(Sn);function K(F){f[F]!==!0&&(i.enable(F),f[F]=!0)}function ht(F){f[F]!==!1&&(i.disable(F),f[F]=!1)}function vt(F,ct){return u[F]!==ct?(i.bindFramebuffer(F,ct),u[F]=ct,F===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ct),F===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ct),!0):!1}function it(F,ct){let Y=p,$=!1;if(F){Y=d.get(ct),Y===void 0&&(Y=[],d.set(ct,Y));const ut=F.textures;if(Y.length!==ut.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let gt=0,Ht=ut.length;gt<Ht;gt++)Y[gt]=i.COLOR_ATTACHMENT0+gt;Y.length=ut.length,$=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,$=!0);$&&i.drawBuffers(Y)}function xt(F){return g!==F?(i.useProgram(F),g=F,!0):!1}const Vt={[Kn]:i.FUNC_ADD,[ec]:i.FUNC_SUBTRACT,[nc]:i.FUNC_REVERSE_SUBTRACT};Vt[ic]=i.MIN,Vt[rc]=i.MAX;const Ct={[sc]:i.ZERO,[ac]:i.ONE,[oc]:i.SRC_COLOR,[Gs]:i.SRC_ALPHA,[fc]:i.SRC_ALPHA_SATURATE,[hc]:i.DST_COLOR,[cc]:i.DST_ALPHA,[lc]:i.ONE_MINUS_SRC_COLOR,[Vs]:i.ONE_MINUS_SRC_ALPHA,[dc]:i.ONE_MINUS_DST_COLOR,[uc]:i.ONE_MINUS_DST_ALPHA,[pc]:i.CONSTANT_COLOR,[mc]:i.ONE_MINUS_CONSTANT_COLOR,[gc]:i.CONSTANT_ALPHA,[_c]:i.ONE_MINUS_CONSTANT_ALPHA};function P(F,ct,Y,$,ut,gt,Ht,ue,ge,ee){if(F===Sn){S===!0&&(ht(i.BLEND),S=!1);return}if(S===!1&&(K(i.BLEND),S=!0),F!==tc){if(F!==m||ee!==x){if((h!==Kn||y!==Kn)&&(i.blendEquation(i.FUNC_ADD),h=Kn,y=Kn),ee)switch(F){case ei:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fn:i.blendFunc(i.ONE,i.ONE);break;case Ka:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $a:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case ei:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ka:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $a:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}T=null,b=null,L=null,A=null,E.set(0,0,0),R=0,m=F,x=ee}return}ut=ut||ct,gt=gt||Y,Ht=Ht||$,(ct!==h||ut!==y)&&(i.blendEquationSeparate(Vt[ct],Vt[ut]),h=ct,y=ut),(Y!==T||$!==b||gt!==L||Ht!==A)&&(i.blendFuncSeparate(Ct[Y],Ct[$],Ct[gt],Ct[Ht]),T=Y,b=$,L=gt,A=Ht),(ue.equals(E)===!1||ge!==R)&&(i.blendColor(ue.r,ue.g,ue.b,ge),E.copy(ue),R=ge),m=F,x=!1}function Rt(F,ct){F.side===vn?ht(i.CULL_FACE):K(i.CULL_FACE);let Y=F.side===Oe;ct&&(Y=!Y),Ft(Y),F.blending===ei&&F.transparent===!1?P(Sn):P(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),s.setMask(F.colorWrite);const $=F.stencilWrite;o.setTest($),$&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Wt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(F){_!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),_=F)}function Bt(F){F!==Kl?(K(i.CULL_FACE),F!==C&&(F===ja?i.cullFace(i.BACK):F===$l?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ht(i.CULL_FACE),C=F}function Mt(F){F!==O&&(D&&i.lineWidth(F),O=F)}function Wt(F,ct,Y){F?(K(i.POLYGON_OFFSET_FILL),(I!==ct||z!==Y)&&(i.polygonOffset(ct,Y),I=ct,z=Y)):ht(i.POLYGON_OFFSET_FILL)}function bt(F){F?K(i.SCISSOR_TEST):ht(i.SCISSOR_TEST)}function w(F){F===void 0&&(F=i.TEXTURE0+k-1),J!==F&&(i.activeTexture(F),J=F)}function M(F,ct,Y){Y===void 0&&(J===null?Y=i.TEXTURE0+k-1:Y=J);let $=et[Y];$===void 0&&($={type:void 0,texture:void 0},et[Y]=$),($.type!==F||$.texture!==ct)&&(J!==Y&&(i.activeTexture(Y),J=Y),i.bindTexture(F,ct||q[F]),$.type=F,$.texture=ct)}function V(){const F=et[J];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function j(){try{i.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function tt(){try{i.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Z(){try{i.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Tt(){try{i.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function lt(){try{i.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function dt(){try{i.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Xt(){try{i.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function at(){try{i.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function _t(){try{i.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Lt(){try{i.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function It(F){wt.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),wt.copy(F))}function St(F){Q.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Q.copy(F))}function qt(F,ct){let Y=c.get(ct);Y===void 0&&(Y=new WeakMap,c.set(ct,Y));let $=Y.get(F);$===void 0&&($=i.getUniformBlockIndex(ct,F.name),Y.set(F,$))}function Ot(F,ct){const $=c.get(ct).get(F);l.get(ct)!==$&&(i.uniformBlockBinding(ct,$,F.__bindingPointIndex),l.set(ct,$))}function Kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},J=null,et={},u={},d=new WeakMap,p=[],g=null,S=!1,m=null,h=null,T=null,b=null,y=null,L=null,A=null,E=new te(0,0,0),R=0,x=!1,_=null,C=null,O=null,I=null,z=null,wt.set(0,0,i.canvas.width,i.canvas.height),Q.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:K,disable:ht,bindFramebuffer:vt,drawBuffers:it,useProgram:xt,setBlending:P,setMaterial:Rt,setFlipSided:Ft,setCullFace:Bt,setLineWidth:Mt,setPolygonOffset:Wt,setScissorTest:bt,activeTexture:w,bindTexture:M,unbindTexture:V,compressedTexImage2D:j,compressedTexImage3D:tt,texImage2D:_t,texImage3D:Lt,updateUBOMapping:qt,uniformBlockBinding:Ot,texStorage2D:Xt,texStorage3D:at,texSubImage2D:Z,texSubImage3D:Tt,compressedTexSubImage2D:lt,compressedTexSubImage3D:dt,scissor:It,viewport:St,reset:Kt}}function sm(i,t,e,n,r,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Dt,f=new WeakMap;let u;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,M){return p?new OffscreenCanvas(w,M):ts("canvas")}function S(w,M,V){let j=1;const tt=bt(w);if((tt.width>V||tt.height>V)&&(j=V/Math.max(tt.width,tt.height)),j<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const Z=Math.floor(j*tt.width),Tt=Math.floor(j*tt.height);u===void 0&&(u=g(Z,Tt));const lt=M?g(Z,Tt):u;return lt.width=Z,lt.height=Tt,lt.getContext("2d").drawImage(w,0,0,Z,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+Z+"x"+Tt+")."),lt}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),w;return w}function m(w){return w.generateMipmaps}function h(w){i.generateMipmap(w)}function T(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(w,M,V,j,tt=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Z=M;if(M===i.RED&&(V===i.FLOAT&&(Z=i.R32F),V===i.HALF_FLOAT&&(Z=i.R16F),V===i.UNSIGNED_BYTE&&(Z=i.R8)),M===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.R8UI),V===i.UNSIGNED_SHORT&&(Z=i.R16UI),V===i.UNSIGNED_INT&&(Z=i.R32UI),V===i.BYTE&&(Z=i.R8I),V===i.SHORT&&(Z=i.R16I),V===i.INT&&(Z=i.R32I)),M===i.RG&&(V===i.FLOAT&&(Z=i.RG32F),V===i.HALF_FLOAT&&(Z=i.RG16F),V===i.UNSIGNED_BYTE&&(Z=i.RG8)),M===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RG8UI),V===i.UNSIGNED_SHORT&&(Z=i.RG16UI),V===i.UNSIGNED_INT&&(Z=i.RG32UI),V===i.BYTE&&(Z=i.RG8I),V===i.SHORT&&(Z=i.RG16I),V===i.INT&&(Z=i.RG32I)),M===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),V===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),V===i.UNSIGNED_INT&&(Z=i.RGB32UI),V===i.BYTE&&(Z=i.RGB8I),V===i.SHORT&&(Z=i.RGB16I),V===i.INT&&(Z=i.RGB32I)),M===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),V===i.UNSIGNED_INT&&(Z=i.RGBA32UI),V===i.BYTE&&(Z=i.RGBA8I),V===i.SHORT&&(Z=i.RGBA16I),V===i.INT&&(Z=i.RGBA32I)),M===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),M===i.RGBA){const Tt=tt?$r:Jt.getTransfer(j);V===i.FLOAT&&(Z=i.RGBA32F),V===i.HALF_FLOAT&&(Z=i.RGBA16F),V===i.UNSIGNED_BYTE&&(Z=Tt===oe?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function y(w,M){let V;return w?M===null||M===ii||M===Fi?V=i.DEPTH24_STENCIL8:M===xn?V=i.DEPTH32F_STENCIL8:M===ar&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ii||M===Fi?V=i.DEPTH_COMPONENT24:M===xn?V=i.DEPTH_COMPONENT32F:M===ar&&(V=i.DEPTH_COMPONENT16),V}function L(w,M){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==an&&w.minFilter!==hn?Math.log2(Math.max(M.width,M.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?M.mipmaps.length:1}function A(w){const M=w.target;M.removeEventListener("dispose",A),R(M),M.isVideoTexture&&f.delete(M)}function E(w){const M=w.target;M.removeEventListener("dispose",E),_(M)}function R(w){const M=n.get(w);if(M.__webglInit===void 0)return;const V=w.source,j=d.get(V);if(j){const tt=j[M.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&x(w),Object.keys(j).length===0&&d.delete(V)}n.remove(w)}function x(w){const M=n.get(w);i.deleteTexture(M.__webglTexture);const V=w.source,j=d.get(V);delete j[M.__cacheKey],a.memory.textures--}function _(w){const M=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(M.__webglFramebuffer[j]))for(let tt=0;tt<M.__webglFramebuffer[j].length;tt++)i.deleteFramebuffer(M.__webglFramebuffer[j][tt]);else i.deleteFramebuffer(M.__webglFramebuffer[j]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[j])}else{if(Array.isArray(M.__webglFramebuffer))for(let j=0;j<M.__webglFramebuffer.length;j++)i.deleteFramebuffer(M.__webglFramebuffer[j]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let j=0;j<M.__webglColorRenderbuffer.length;j++)M.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[j]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const V=w.textures;for(let j=0,tt=V.length;j<tt;j++){const Z=n.get(V[j]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(V[j])}n.remove(w)}let C=0;function O(){C=0}function I(){const w=C;return w>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+r.maxTextures),C+=1,w}function z(w){const M=[];return M.push(w.wrapS),M.push(w.wrapT),M.push(w.wrapR||0),M.push(w.magFilter),M.push(w.minFilter),M.push(w.anisotropy),M.push(w.internalFormat),M.push(w.format),M.push(w.type),M.push(w.generateMipmaps),M.push(w.premultiplyAlpha),M.push(w.flipY),M.push(w.unpackAlignment),M.push(w.colorSpace),M.join()}function k(w,M){const V=n.get(w);if(w.isVideoTexture&&Mt(w),w.isRenderTargetTexture===!1&&w.version>0&&V.__version!==w.version){const j=w.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(V,w,M);return}}e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+M)}function D(w,M){const V=n.get(w);if(w.version>0&&V.__version!==w.version){Q(V,w,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+M)}function X(w,M){const V=n.get(w);if(w.version>0&&V.__version!==w.version){Q(V,w,M);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+M)}function G(w,M){const V=n.get(w);if(w.version>0&&V.__version!==w.version){ot(V,w,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+M)}const J={[Js]:i.REPEAT,[Jn]:i.CLAMP_TO_EDGE,[ta]:i.MIRRORED_REPEAT},et={[an]:i.NEAREST,[Mc]:i.NEAREST_MIPMAP_NEAREST,[mr]:i.NEAREST_MIPMAP_LINEAR,[hn]:i.LINEAR,[cs]:i.LINEAR_MIPMAP_NEAREST,[ti]:i.LINEAR_MIPMAP_LINEAR},nt={[bc]:i.NEVER,[Dc]:i.ALWAYS,[Ac]:i.LESS,[Tl]:i.LEQUAL,[wc]:i.EQUAL,[Pc]:i.GEQUAL,[Rc]:i.GREATER,[Cc]:i.NOTEQUAL};function pt(w,M){if(M.type===xn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===hn||M.magFilter===cs||M.magFilter===mr||M.magFilter===ti||M.minFilter===hn||M.minFilter===cs||M.minFilter===mr||M.minFilter===ti)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,J[M.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,J[M.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,J[M.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,et[M.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,et[M.minFilter]),M.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,nt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===an||M.minFilter!==mr&&M.minFilter!==ti||M.type===xn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function wt(w,M){let V=!1;w.__webglInit===void 0&&(w.__webglInit=!0,M.addEventListener("dispose",A));const j=M.source;let tt=d.get(j);tt===void 0&&(tt={},d.set(j,tt));const Z=z(M);if(Z!==w.__cacheKey){tt[Z]===void 0&&(tt[Z]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),tt[Z].usedTimes++;const Tt=tt[w.__cacheKey];Tt!==void 0&&(tt[w.__cacheKey].usedTimes--,Tt.usedTimes===0&&x(M)),w.__cacheKey=Z,w.__webglTexture=tt[Z].texture}return V}function Q(w,M,V){let j=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(j=i.TEXTURE_3D);const tt=wt(w,M),Z=M.source;e.bindTexture(j,w.__webglTexture,i.TEXTURE0+V);const Tt=n.get(Z);if(Z.version!==Tt.__version||tt===!0){e.activeTexture(i.TEXTURE0+V);const lt=Jt.getPrimaries(Jt.workingColorSpace),dt=M.colorSpace===Nn?null:Jt.getPrimaries(M.colorSpace),Xt=M.colorSpace===Nn||lt===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);let at=S(M.image,!1,r.maxTextureSize);at=Wt(M,at);const _t=s.convert(M.format,M.colorSpace),Lt=s.convert(M.type);let It=b(M.internalFormat,_t,Lt,M.colorSpace,M.isVideoTexture);pt(j,M);let St;const qt=M.mipmaps,Ot=M.isVideoTexture!==!0,Kt=Tt.__version===void 0||tt===!0,F=Z.dataReady,ct=L(M,at);if(M.isDepthTexture)It=y(M.format===Oi,M.type),Kt&&(Ot?e.texStorage2D(i.TEXTURE_2D,1,It,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,It,at.width,at.height,0,_t,Lt,null));else if(M.isDataTexture)if(qt.length>0){Ot&&Kt&&e.texStorage2D(i.TEXTURE_2D,ct,It,qt[0].width,qt[0].height);for(let Y=0,$=qt.length;Y<$;Y++)St=qt[Y],Ot?F&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,St.width,St.height,_t,Lt,St.data):e.texImage2D(i.TEXTURE_2D,Y,It,St.width,St.height,0,_t,Lt,St.data);M.generateMipmaps=!1}else Ot?(Kt&&e.texStorage2D(i.TEXTURE_2D,ct,It,at.width,at.height),F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at.width,at.height,_t,Lt,at.data)):e.texImage2D(i.TEXTURE_2D,0,It,at.width,at.height,0,_t,Lt,at.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Ot&&Kt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ct,It,qt[0].width,qt[0].height,at.depth);for(let Y=0,$=qt.length;Y<$;Y++)if(St=qt[Y],M.format!==sn)if(_t!==null)if(Ot){if(F)if(M.layerUpdates.size>0){const ut=wo(St.width,St.height,M.format,M.type);for(const gt of M.layerUpdates){const Ht=St.data.subarray(gt*ut/St.data.BYTES_PER_ELEMENT,(gt+1)*ut/St.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,gt,St.width,St.height,1,_t,Ht)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,St.width,St.height,at.depth,_t,St.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,It,St.width,St.height,at.depth,0,St.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ot?F&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,St.width,St.height,at.depth,_t,Lt,St.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Y,It,St.width,St.height,at.depth,0,_t,Lt,St.data)}else{Ot&&Kt&&e.texStorage2D(i.TEXTURE_2D,ct,It,qt[0].width,qt[0].height);for(let Y=0,$=qt.length;Y<$;Y++)St=qt[Y],M.format!==sn?_t!==null?Ot?F&&e.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,St.width,St.height,_t,St.data):e.compressedTexImage2D(i.TEXTURE_2D,Y,It,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ot?F&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,St.width,St.height,_t,Lt,St.data):e.texImage2D(i.TEXTURE_2D,Y,It,St.width,St.height,0,_t,Lt,St.data)}else if(M.isDataArrayTexture)if(Ot){if(Kt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ct,It,at.width,at.height,at.depth),F)if(M.layerUpdates.size>0){const Y=wo(at.width,at.height,M.format,M.type);for(const $ of M.layerUpdates){const ut=at.data.subarray($*Y/at.data.BYTES_PER_ELEMENT,($+1)*Y/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$,at.width,at.height,1,_t,Lt,ut)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,_t,Lt,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,It,at.width,at.height,at.depth,0,_t,Lt,at.data);else if(M.isData3DTexture)Ot?(Kt&&e.texStorage3D(i.TEXTURE_3D,ct,It,at.width,at.height,at.depth),F&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,_t,Lt,at.data)):e.texImage3D(i.TEXTURE_3D,0,It,at.width,at.height,at.depth,0,_t,Lt,at.data);else if(M.isFramebufferTexture){if(Kt)if(Ot)e.texStorage2D(i.TEXTURE_2D,ct,It,at.width,at.height);else{let Y=at.width,$=at.height;for(let ut=0;ut<ct;ut++)e.texImage2D(i.TEXTURE_2D,ut,It,Y,$,0,_t,Lt,null),Y>>=1,$>>=1}}else if(qt.length>0){if(Ot&&Kt){const Y=bt(qt[0]);e.texStorage2D(i.TEXTURE_2D,ct,It,Y.width,Y.height)}for(let Y=0,$=qt.length;Y<$;Y++)St=qt[Y],Ot?F&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,_t,Lt,St):e.texImage2D(i.TEXTURE_2D,Y,It,_t,Lt,St);M.generateMipmaps=!1}else if(Ot){if(Kt){const Y=bt(at);e.texStorage2D(i.TEXTURE_2D,ct,It,Y.width,Y.height)}F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t,Lt,at)}else e.texImage2D(i.TEXTURE_2D,0,It,_t,Lt,at);m(M)&&h(j),Tt.__version=Z.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function ot(w,M,V){if(M.image.length!==6)return;const j=wt(w,M),tt=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+V);const Z=n.get(tt);if(tt.version!==Z.__version||j===!0){e.activeTexture(i.TEXTURE0+V);const Tt=Jt.getPrimaries(Jt.workingColorSpace),lt=M.colorSpace===Nn?null:Jt.getPrimaries(M.colorSpace),dt=M.colorSpace===Nn||Tt===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);const Xt=M.isCompressedTexture||M.image[0].isCompressedTexture,at=M.image[0]&&M.image[0].isDataTexture,_t=[];for(let $=0;$<6;$++)!Xt&&!at?_t[$]=S(M.image[$],!0,r.maxCubemapSize):_t[$]=at?M.image[$].image:M.image[$],_t[$]=Wt(M,_t[$]);const Lt=_t[0],It=s.convert(M.format,M.colorSpace),St=s.convert(M.type),qt=b(M.internalFormat,It,St,M.colorSpace),Ot=M.isVideoTexture!==!0,Kt=Z.__version===void 0||j===!0,F=tt.dataReady;let ct=L(M,Lt);pt(i.TEXTURE_CUBE_MAP,M);let Y;if(Xt){Ot&&Kt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ct,qt,Lt.width,Lt.height);for(let $=0;$<6;$++){Y=_t[$].mipmaps;for(let ut=0;ut<Y.length;ut++){const gt=Y[ut];M.format!==sn?It!==null?Ot?F&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ut,0,0,gt.width,gt.height,It,gt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ut,qt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ut,0,0,gt.width,gt.height,It,St,gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ut,qt,gt.width,gt.height,0,It,St,gt.data)}}}else{if(Y=M.mipmaps,Ot&&Kt){Y.length>0&&ct++;const $=bt(_t[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ct,qt,$.width,$.height)}for(let $=0;$<6;$++)if(at){Ot?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,_t[$].width,_t[$].height,It,St,_t[$].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,qt,_t[$].width,_t[$].height,0,It,St,_t[$].data);for(let ut=0;ut<Y.length;ut++){const Ht=Y[ut].image[$].image;Ot?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ut+1,0,0,Ht.width,Ht.height,It,St,Ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ut+1,qt,Ht.width,Ht.height,0,It,St,Ht.data)}}else{Ot?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,It,St,_t[$]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,qt,It,St,_t[$]);for(let ut=0;ut<Y.length;ut++){const gt=Y[ut];Ot?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ut+1,0,0,It,St,gt.image[$]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ut+1,qt,It,St,gt.image[$])}}}m(M)&&h(i.TEXTURE_CUBE_MAP),Z.__version=tt.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function q(w,M,V,j,tt,Z){const Tt=s.convert(V.format,V.colorSpace),lt=s.convert(V.type),dt=b(V.internalFormat,Tt,lt,V.colorSpace),Xt=n.get(M),at=n.get(V);if(at.__renderTarget=M,!Xt.__hasExternalTextures){const _t=Math.max(1,M.width>>Z),Lt=Math.max(1,M.height>>Z);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,Z,dt,_t,Lt,M.depth,0,Tt,lt,null):e.texImage2D(tt,Z,dt,_t,Lt,0,Tt,lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),Bt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,tt,at.__webglTexture,0,Ft(M)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,tt,at.__webglTexture,Z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function K(w,M,V){if(i.bindRenderbuffer(i.RENDERBUFFER,w),M.depthBuffer){const j=M.depthTexture,tt=j&&j.isDepthTexture?j.type:null,Z=y(M.stencilBuffer,tt),Tt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=Ft(M);Bt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt,Z,M.width,M.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,Z,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Z,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,w)}else{const j=M.textures;for(let tt=0;tt<j.length;tt++){const Z=j[tt],Tt=s.convert(Z.format,Z.colorSpace),lt=s.convert(Z.type),dt=b(Z.internalFormat,Tt,lt,Z.colorSpace),Xt=Ft(M);V&&Bt(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xt,dt,M.width,M.height):Bt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xt,dt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,dt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ht(w,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(M.depthTexture);j.__renderTarget=M,(!j.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),k(M.depthTexture,0);const tt=j.__webglTexture,Z=Ft(M);if(M.depthTexture.format===Pi)Bt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(M.depthTexture.format===Oi)Bt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function vt(w){const M=n.get(w),V=w.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==w.depthTexture){const j=w.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),j){const tt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,j.removeEventListener("dispose",tt)};j.addEventListener("dispose",tt),M.__depthDisposeCallback=tt}M.__boundDepthTexture=j}if(w.depthTexture&&!M.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");ht(M.__webglFramebuffer,w)}else if(V){M.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[j]),M.__webglDepthbuffer[j]===void 0)M.__webglDepthbuffer[j]=i.createRenderbuffer(),K(M.__webglDepthbuffer[j],w,!1);else{const tt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=M.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),K(M.__webglDepthbuffer,w,!1);else{const j=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,tt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function it(w,M,V){const j=n.get(w);M!==void 0&&q(j.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&vt(w)}function xt(w){const M=w.texture,V=n.get(w),j=n.get(M);w.addEventListener("dispose",E);const tt=w.textures,Z=w.isWebGLCubeRenderTarget===!0,Tt=tt.length>1;if(Tt||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=M.version,a.memory.textures++),Z){V.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer[lt]=[];for(let dt=0;dt<M.mipmaps.length;dt++)V.__webglFramebuffer[lt][dt]=i.createFramebuffer()}else V.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer=[];for(let lt=0;lt<M.mipmaps.length;lt++)V.__webglFramebuffer[lt]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Tt)for(let lt=0,dt=tt.length;lt<dt;lt++){const Xt=n.get(tt[lt]);Xt.__webglTexture===void 0&&(Xt.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&Bt(w)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let lt=0;lt<tt.length;lt++){const dt=tt[lt];V.__webglColorRenderbuffer[lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[lt]);const Xt=s.convert(dt.format,dt.colorSpace),at=s.convert(dt.type),_t=b(dt.internalFormat,Xt,at,dt.colorSpace,w.isXRRenderTarget===!0),Lt=Ft(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt,_t,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,V.__webglColorRenderbuffer[lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),K(V.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),pt(i.TEXTURE_CUBE_MAP,M);for(let lt=0;lt<6;lt++)if(M.mipmaps&&M.mipmaps.length>0)for(let dt=0;dt<M.mipmaps.length;dt++)q(V.__webglFramebuffer[lt][dt],w,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,dt);else q(V.__webglFramebuffer[lt],w,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);m(M)&&h(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let lt=0,dt=tt.length;lt<dt;lt++){const Xt=tt[lt],at=n.get(Xt);e.bindTexture(i.TEXTURE_2D,at.__webglTexture),pt(i.TEXTURE_2D,Xt),q(V.__webglFramebuffer,w,Xt,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,0),m(Xt)&&h(i.TEXTURE_2D)}e.unbindTexture()}else{let lt=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(lt=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,j.__webglTexture),pt(lt,M),M.mipmaps&&M.mipmaps.length>0)for(let dt=0;dt<M.mipmaps.length;dt++)q(V.__webglFramebuffer[dt],w,M,i.COLOR_ATTACHMENT0,lt,dt);else q(V.__webglFramebuffer,w,M,i.COLOR_ATTACHMENT0,lt,0);m(M)&&h(lt),e.unbindTexture()}w.depthBuffer&&vt(w)}function Vt(w){const M=w.textures;for(let V=0,j=M.length;V<j;V++){const tt=M[V];if(m(tt)){const Z=T(w),Tt=n.get(tt).__webglTexture;e.bindTexture(Z,Tt),h(Z),e.unbindTexture()}}}const Ct=[],P=[];function Rt(w){if(w.samples>0){if(Bt(w)===!1){const M=w.textures,V=w.width,j=w.height;let tt=i.COLOR_BUFFER_BIT;const Z=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=n.get(w),lt=M.length>1;if(lt)for(let dt=0;dt<M.length;dt++)e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let dt=0;dt<M.length;dt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[dt]);const Xt=n.get(M[dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Xt,0)}i.blitFramebuffer(0,0,V,j,0,0,V,j,tt,i.NEAREST),l===!0&&(Ct.length=0,P.length=0,Ct.push(i.COLOR_ATTACHMENT0+dt),w.depthBuffer&&w.resolveDepthBuffer===!1&&(Ct.push(Z),P.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ct))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),lt)for(let dt=0;dt<M.length;dt++){e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[dt]);const Xt=n.get(M[dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,Xt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){const M=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Ft(w){return Math.min(r.maxSamples,w.samples)}function Bt(w){const M=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Mt(w){const M=a.render.frame;f.get(w)!==M&&(f.set(w,M),w.update())}function Wt(w,M){const V=w.colorSpace,j=w.format,tt=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||V!==Bi&&V!==Nn&&(Jt.getTransfer(V)===oe?(j!==sn||tt!==bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),M}function bt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=O,this.setTexture2D=k,this.setTexture2DArray=D,this.setTexture3D=X,this.setTextureCube=G,this.rebindTextures=it,this.setupRenderTarget=xt,this.updateRenderTargetMipmap=Vt,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=vt,this.setupFrameBufferTexture=q,this.useMultisampledRTT=Bt}function am(i,t){function e(n,r=Nn){let s;const a=Jt.getTransfer(r);if(n===bn)return i.UNSIGNED_BYTE;if(n===Fa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Oa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===pl)return i.BYTE;if(n===ml)return i.SHORT;if(n===ar)return i.UNSIGNED_SHORT;if(n===Na)return i.INT;if(n===ii)return i.UNSIGNED_INT;if(n===xn)return i.FLOAT;if(n===yn)return i.HALF_FLOAT;if(n===_l)return i.ALPHA;if(n===vl)return i.RGB;if(n===sn)return i.RGBA;if(n===xl)return i.LUMINANCE;if(n===Ml)return i.LUMINANCE_ALPHA;if(n===Pi)return i.DEPTH_COMPONENT;if(n===Oi)return i.DEPTH_STENCIL;if(n===Sl)return i.RED;if(n===Ba)return i.RED_INTEGER;if(n===yl)return i.RG;if(n===za)return i.RG_INTEGER;if(n===ka)return i.RGBA_INTEGER;if(n===Gr||n===Vr||n===Wr||n===Xr)if(a===oe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Gr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Vr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Wr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Gr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Vr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Wr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ea||n===na||n===ia||n===ra)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ea)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===na)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ia)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ra)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sa||n===aa||n===oa)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===sa||n===aa)return a===oe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===oa)return a===oe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===la||n===ca||n===ua||n===ha||n===da||n===fa||n===pa||n===ma||n===ga||n===_a||n===va||n===xa||n===Ma||n===Sa)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===la)return a===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ca)return a===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ua)return a===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ha)return a===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===da)return a===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fa)return a===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pa)return a===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ma)return a===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ga)return a===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_a)return a===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===va)return a===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xa)return a===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ma)return a===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sa)return a===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qr||n===ya||n===Ea)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Qr)return a===oe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ya)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ea)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===El||n===Ta||n===ba||n===Aa)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Qr)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ta)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ba)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Aa)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const om=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lm=`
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

}`;class cm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const r=new Be,s=t.properties.get(r);s.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new de({vertexShader:om,fragmentShader:lm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ee(new si(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class um extends ai{constructor(t,e){super();const n=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,f=null,u=null,d=null,p=null,g=null;const S=new cm,m=e.getContextAttributes();let h=null,T=null;const b=[],y=[],L=new Dt;let A=null;const E=new je;E.viewport=new pe;const R=new je;R.viewport=new pe;const x=[E,R],_=new wu;let C=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ot=b[Q];return ot===void 0&&(ot=new Cs,b[Q]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(Q){let ot=b[Q];return ot===void 0&&(ot=new Cs,b[Q]=ot),ot.getGripSpace()},this.getHand=function(Q){let ot=b[Q];return ot===void 0&&(ot=new Cs,b[Q]=ot),ot.getHandSpace()};function I(Q){const ot=y.indexOf(Q.inputSource);if(ot===-1)return;const q=b[ot];q!==void 0&&(q.update(Q.inputSource,Q.frame,c||a),q.dispatchEvent({type:Q.type,data:Q.inputSource}))}function z(){r.removeEventListener("select",I),r.removeEventListener("selectstart",I),r.removeEventListener("selectend",I),r.removeEventListener("squeeze",I),r.removeEventListener("squeezestart",I),r.removeEventListener("squeezeend",I),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",k);for(let Q=0;Q<b.length;Q++){const ot=y[Q];ot!==null&&(y[Q]=null,b[Q].disconnect(ot))}C=null,O=null,S.reset(),t.setRenderTarget(h),p=null,d=null,u=null,r=null,T=null,wt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){s=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Q){if(r=Q,r!==null){if(h=t.getRenderTarget(),r.addEventListener("select",I),r.addEventListener("selectstart",I),r.addEventListener("selectend",I),r.addEventListener("squeeze",I),r.addEventListener("squeezestart",I),r.addEventListener("squeezeend",I),r.addEventListener("end",z),r.addEventListener("inputsourceschange",k),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(L),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let q=null,K=null,ht=null;m.depth&&(ht=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,q=m.stencil?Oi:Pi,K=m.stencil?Fi:ii);const vt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:s};u=new XRWebGLBinding(r,e),d=u.createProjectionLayer(vt),r.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),T=new on(d.textureWidth,d.textureHeight,{format:sn,type:bn,depthTexture:new Ul(d.textureWidth,d.textureHeight,K,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const q={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,e,q),r.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),T=new on(p.framebufferWidth,p.framebufferHeight,{format:sn,type:bn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),wt.setContext(r),wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function k(Q){for(let ot=0;ot<Q.removed.length;ot++){const q=Q.removed[ot],K=y.indexOf(q);K>=0&&(y[K]=null,b[K].disconnect(q))}for(let ot=0;ot<Q.added.length;ot++){const q=Q.added[ot];let K=y.indexOf(q);if(K===-1){for(let vt=0;vt<b.length;vt++)if(vt>=y.length){y.push(q),K=vt;break}else if(y[vt]===null){y[vt]=q,K=vt;break}if(K===-1)break}const ht=b[K];ht&&ht.connect(q)}}const D=new N,X=new N;function G(Q,ot,q){D.setFromMatrixPosition(ot.matrixWorld),X.setFromMatrixPosition(q.matrixWorld);const K=D.distanceTo(X),ht=ot.projectionMatrix.elements,vt=q.projectionMatrix.elements,it=ht[14]/(ht[10]-1),xt=ht[14]/(ht[10]+1),Vt=(ht[9]+1)/ht[5],Ct=(ht[9]-1)/ht[5],P=(ht[8]-1)/ht[0],Rt=(vt[8]+1)/vt[0],Ft=it*P,Bt=it*Rt,Mt=K/(-P+Rt),Wt=Mt*-P;if(ot.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Wt),Q.translateZ(Mt),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),ht[10]===-1)Q.projectionMatrix.copy(ot.projectionMatrix),Q.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{const bt=it+Mt,w=xt+Mt,M=Ft-Wt,V=Bt+(K-Wt),j=Vt*xt/w*bt,tt=Ct*xt/w*bt;Q.projectionMatrix.makePerspective(M,V,j,tt,bt,w),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function J(Q,ot){ot===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ot.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(r===null)return;let ot=Q.near,q=Q.far;S.texture!==null&&(S.depthNear>0&&(ot=S.depthNear),S.depthFar>0&&(q=S.depthFar)),_.near=R.near=E.near=ot,_.far=R.far=E.far=q,(C!==_.near||O!==_.far)&&(r.updateRenderState({depthNear:_.near,depthFar:_.far}),C=_.near,O=_.far),E.layers.mask=Q.layers.mask|2,R.layers.mask=Q.layers.mask|4,_.layers.mask=E.layers.mask|R.layers.mask;const K=Q.parent,ht=_.cameras;J(_,K);for(let vt=0;vt<ht.length;vt++)J(ht[vt],K);ht.length===2?G(_,E,R):_.projectionMatrix.copy(E.projectionMatrix),et(Q,_,K)};function et(Q,ot,q){q===null?Q.matrix.copy(ot.matrixWorld):(Q.matrix.copy(q.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ot.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ot.projectionMatrix),Q.projectionMatrixInverse.copy(ot.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=or*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(Q){l=Q,d!==null&&(d.fixedFoveation=Q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Q)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(_)};let nt=null;function pt(Q,ot){if(f=ot.getViewerPose(c||a),g=ot,f!==null){const q=f.views;p!==null&&(t.setRenderTargetFramebuffer(T,p.framebuffer),t.setRenderTarget(T));let K=!1;q.length!==_.cameras.length&&(_.cameras.length=0,K=!0);for(let it=0;it<q.length;it++){const xt=q[it];let Vt=null;if(p!==null)Vt=p.getViewport(xt);else{const P=u.getViewSubImage(d,xt);Vt=P.viewport,it===0&&(t.setRenderTargetTextures(T,P.colorTexture,d.ignoreDepthValues?void 0:P.depthStencilTexture),t.setRenderTarget(T))}let Ct=x[it];Ct===void 0&&(Ct=new je,Ct.layers.enable(it),Ct.viewport=new pe,x[it]=Ct),Ct.matrix.fromArray(xt.transform.matrix),Ct.matrix.decompose(Ct.position,Ct.quaternion,Ct.scale),Ct.projectionMatrix.fromArray(xt.projectionMatrix),Ct.projectionMatrixInverse.copy(Ct.projectionMatrix).invert(),Ct.viewport.set(Vt.x,Vt.y,Vt.width,Vt.height),it===0&&(_.matrix.copy(Ct.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),K===!0&&_.cameras.push(Ct)}const ht=r.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&u){const it=u.getDepthInformation(q[0]);it&&it.isValid&&it.texture&&S.init(t,it,r.renderState)}}for(let q=0;q<b.length;q++){const K=y[q],ht=b[q];K!==null&&ht!==void 0&&ht.update(K,ot,c||a)}nt&&nt(Q,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),g=null}const wt=new Fl;wt.setAnimationLoop(pt),this.setAnimationLoop=function(Q){nt=Q},this.dispose=function(){}}}const qn=new An,hm=new me;function dm(i,t){function e(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function n(m,h){h.color.getRGB(m.fogColor.value,Pl(i)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function r(m,h,T,b,y){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(m,h):h.isMeshToonMaterial?(s(m,h),u(m,h)):h.isMeshPhongMaterial?(s(m,h),f(m,h)):h.isMeshStandardMaterial?(s(m,h),d(m,h),h.isMeshPhysicalMaterial&&p(m,h,y)):h.isMeshMatcapMaterial?(s(m,h),g(m,h)):h.isMeshDepthMaterial?s(m,h):h.isMeshDistanceMaterial?(s(m,h),S(m,h)):h.isMeshNormalMaterial?s(m,h):h.isLineBasicMaterial?(a(m,h),h.isLineDashedMaterial&&o(m,h)):h.isPointsMaterial?l(m,h,T,b):h.isSpriteMaterial?c(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,e(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,e(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===Oe&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,e(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===Oe&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,e(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,e(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);const T=t.get(h),b=T.envMap,y=T.envMapRotation;b&&(m.envMap.value=b,qn.copy(y),qn.x*=-1,qn.y*=-1,qn.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(qn.y*=-1,qn.z*=-1),m.envMapRotation.value.setFromMatrix4(hm.makeRotationFromEuler(qn)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,m.aoMapTransform))}function a(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,e(h.map,m.mapTransform))}function o(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function l(m,h,T,b){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*T,m.scale.value=b*.5,h.map&&(m.map.value=h.map,e(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function c(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,e(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function f(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function u(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function d(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,T){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Oe&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,h){h.matcap&&(m.matcap.value=h.matcap)}function S(m,h){const T=t.get(h).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function fm(i,t,e,n){let r={},s={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,b){const y=b.program;n.uniformBlockBinding(T,y)}function c(T,b){let y=r[T.id];y===void 0&&(g(T),y=f(T),r[T.id]=y,T.addEventListener("dispose",m));const L=b.program;n.updateUBOMapping(T,L);const A=t.render.frame;s[T.id]!==A&&(d(T),s[T.id]=A)}function f(T){const b=u();T.__bindingPointIndex=b;const y=i.createBuffer(),L=T.__size,A=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,L,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,y),y}function u(){for(let T=0;T<o;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(T){const b=r[T.id],y=T.uniforms,L=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let A=0,E=y.length;A<E;A++){const R=Array.isArray(y[A])?y[A]:[y[A]];for(let x=0,_=R.length;x<_;x++){const C=R[x];if(p(C,A,x,L)===!0){const O=C.__offset,I=Array.isArray(C.value)?C.value:[C.value];let z=0;for(let k=0;k<I.length;k++){const D=I[k],X=S(D);typeof D=="number"||typeof D=="boolean"?(C.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,O+z,C.__data)):D.isMatrix3?(C.__data[0]=D.elements[0],C.__data[1]=D.elements[1],C.__data[2]=D.elements[2],C.__data[3]=0,C.__data[4]=D.elements[3],C.__data[5]=D.elements[4],C.__data[6]=D.elements[5],C.__data[7]=0,C.__data[8]=D.elements[6],C.__data[9]=D.elements[7],C.__data[10]=D.elements[8],C.__data[11]=0):(D.toArray(C.__data,z),z+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(T,b,y,L){const A=T.value,E=b+"_"+y;if(L[E]===void 0)return typeof A=="number"||typeof A=="boolean"?L[E]=A:L[E]=A.clone(),!0;{const R=L[E];if(typeof A=="number"||typeof A=="boolean"){if(R!==A)return L[E]=A,!0}else if(R.equals(A)===!1)return R.copy(A),!0}return!1}function g(T){const b=T.uniforms;let y=0;const L=16;for(let E=0,R=b.length;E<R;E++){const x=Array.isArray(b[E])?b[E]:[b[E]];for(let _=0,C=x.length;_<C;_++){const O=x[_],I=Array.isArray(O.value)?O.value:[O.value];for(let z=0,k=I.length;z<k;z++){const D=I[z],X=S(D),G=y%L,J=G%X.boundary,et=G+J;y+=J,et!==0&&L-et<X.storage&&(y+=L-et),O.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=y,y+=X.storage}}}const A=y%L;return A>0&&(y+=L-A),T.__size=y,T.__cache={},this}function S(T){const b={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(b.boundary=4,b.storage=4):T.isVector2?(b.boundary=8,b.storage=8):T.isVector3||T.isColor?(b.boundary=16,b.storage=12):T.isVector4?(b.boundary=16,b.storage=16):T.isMatrix3?(b.boundary=48,b.storage=48):T.isMatrix4?(b.boundary=64,b.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),b}function m(T){const b=T.target;b.removeEventListener("dispose",m);const y=a.indexOf(b.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function h(){for(const T in r)i.deleteBuffer(r[T]);a=[],r={},s={}}return{bind:l,update:c,dispose:h}}class pm{constructor(t={}){const{canvas:e=qc(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),S=new Int32Array(4);let m=null,h=null;const T=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ze,this.toneMapping=On,this.toneMappingExposure=1;const y=this;let L=!1,A=0,E=0,R=null,x=-1,_=null;const C=new pe,O=new pe;let I=null;const z=new te(0);let k=0,D=e.width,X=e.height,G=1,J=null,et=null;const nt=new pe(0,0,D,X),pt=new pe(0,0,D,X);let wt=!1;const Q=new Il;let ot=!1,q=!1;this.transmissionResolutionScale=1;const K=new me,ht=new me,vt=new N,it=new pe,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Vt=!1;function Ct(){return R===null?G:1}let P=n;function Rt(v,U){return e.getContext(v,U)}try{const v={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ia}`),e.addEventListener("webglcontextlost",$,!1),e.addEventListener("webglcontextrestored",ut,!1),e.addEventListener("webglcontextcreationerror",gt,!1),P===null){const U="webgl2";if(P=Rt(U,v),P===null)throw Rt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let Ft,Bt,Mt,Wt,bt,w,M,V,j,tt,Z,Tt,lt,dt,Xt,at,_t,Lt,It,St,qt,Ot,Kt,F;function ct(){Ft=new Tf(P),Ft.init(),Ot=new am(P,Ft),Bt=new _f(P,Ft,t,Ot),Mt=new rm(P,Ft),Bt.reverseDepthBuffer&&d&&Mt.buffers.depth.setReversed(!0),Wt=new wf(P),bt=new Xp,w=new sm(P,Ft,Mt,bt,Bt,Ot,Wt),M=new xf(y),V=new Ef(y),j=new Lu(P),Kt=new mf(P,j),tt=new bf(P,j,Wt,Kt),Z=new Cf(P,tt,j,Wt),It=new Rf(P,Bt,w),at=new vf(bt),Tt=new Wp(y,M,V,Ft,Bt,Kt,at),lt=new dm(y,bt),dt=new Yp,Xt=new Jp(Ft),Lt=new pf(y,M,V,Mt,Z,p,l),_t=new nm(y,Z,Bt),F=new fm(P,Wt,Bt,Mt),St=new gf(P,Ft,Wt),qt=new Af(P,Ft,Wt),Wt.programs=Tt.programs,y.capabilities=Bt,y.extensions=Ft,y.properties=bt,y.renderLists=dt,y.shadowMap=_t,y.state=Mt,y.info=Wt}ct();const Y=new um(y,P);this.xr=Y,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const v=Ft.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){const v=Ft.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(v){v!==void 0&&(G=v,this.setSize(D,X,!1))},this.getSize=function(v){return v.set(D,X)},this.setSize=function(v,U,H=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=v,X=U,e.width=Math.floor(v*G),e.height=Math.floor(U*G),H===!0&&(e.style.width=v+"px",e.style.height=U+"px"),this.setViewport(0,0,v,U)},this.getDrawingBufferSize=function(v){return v.set(D*G,X*G).floor()},this.setDrawingBufferSize=function(v,U,H){D=v,X=U,G=H,e.width=Math.floor(v*H),e.height=Math.floor(U*H),this.setViewport(0,0,v,U)},this.getCurrentViewport=function(v){return v.copy(C)},this.getViewport=function(v){return v.copy(nt)},this.setViewport=function(v,U,H,W){v.isVector4?nt.set(v.x,v.y,v.z,v.w):nt.set(v,U,H,W),Mt.viewport(C.copy(nt).multiplyScalar(G).round())},this.getScissor=function(v){return v.copy(pt)},this.setScissor=function(v,U,H,W){v.isVector4?pt.set(v.x,v.y,v.z,v.w):pt.set(v,U,H,W),Mt.scissor(O.copy(pt).multiplyScalar(G).round())},this.getScissorTest=function(){return wt},this.setScissorTest=function(v){Mt.setScissorTest(wt=v)},this.setOpaqueSort=function(v){J=v},this.setTransparentSort=function(v){et=v},this.getClearColor=function(v){return v.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(v=!0,U=!0,H=!0){let W=0;if(v){let B=!1;if(R!==null){const st=R.texture.format;B=st===ka||st===za||st===Ba}if(B){const st=R.texture.type,mt=st===bn||st===ii||st===ar||st===Fi||st===Fa||st===Oa,yt=Lt.getClearColor(),Et=Lt.getClearAlpha(),kt=yt.r,Gt=yt.g,Pt=yt.b;mt?(g[0]=kt,g[1]=Gt,g[2]=Pt,g[3]=Et,P.clearBufferuiv(P.COLOR,0,g)):(S[0]=kt,S[1]=Gt,S[2]=Pt,S[3]=Et,P.clearBufferiv(P.COLOR,0,S))}else W|=P.COLOR_BUFFER_BIT}U&&(W|=P.DEPTH_BUFFER_BIT),H&&(W|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",$,!1),e.removeEventListener("webglcontextrestored",ut,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Lt.dispose(),dt.dispose(),Xt.dispose(),bt.dispose(),M.dispose(),V.dispose(),Z.dispose(),Kt.dispose(),F.dispose(),Tt.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",fr),Y.removeEventListener("sessionend",Wi),ln.stop()};function $(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function ut(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const v=Wt.autoReset,U=_t.enabled,H=_t.autoUpdate,W=_t.needsUpdate,B=_t.type;ct(),Wt.autoReset=v,_t.enabled=U,_t.autoUpdate=H,_t.needsUpdate=W,_t.type=B}function gt(v){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Ht(v){const U=v.target;U.removeEventListener("dispose",Ht),ue(U)}function ue(v){ge(v),bt.remove(v)}function ge(v){const U=bt.get(v).programs;U!==void 0&&(U.forEach(function(H){Tt.releaseProgram(H)}),v.isShaderMaterial&&Tt.releaseShaderCache(v))}this.renderBufferDirect=function(v,U,H,W,B,st){U===null&&(U=xt);const mt=B.isMesh&&B.matrixWorld.determinant()<0,yt=pr(v,U,H,W,B);Mt.setMaterial(W,mt);let Et=H.index,kt=1;if(W.wireframe===!0){if(Et=tt.getWireframeAttribute(H),Et===void 0)return;kt=2}const Gt=H.drawRange,Pt=H.attributes.position;let $t=Gt.start*kt,se=(Gt.start+Gt.count)*kt;st!==null&&($t=Math.max($t,st.start*kt),se=Math.min(se,(st.start+st.count)*kt)),Et!==null?($t=Math.max($t,0),se=Math.min(se,Et.count)):Pt!=null&&($t=Math.max($t,0),se=Math.min(se,Pt.count));const _e=se-$t;if(_e<0||_e===1/0)return;Kt.setup(B,W,yt,H,Et);let fe,ie=St;if(Et!==null&&(fe=j.get(Et),ie=qt,ie.setIndex(fe)),B.isMesh)W.wireframe===!0?(Mt.setLineWidth(W.wireframeLinewidth*Ct()),ie.setMode(P.LINES)):ie.setMode(P.TRIANGLES);else if(B.isLine){let Ut=W.linewidth;Ut===void 0&&(Ut=1),Mt.setLineWidth(Ut*Ct()),B.isLineSegments?ie.setMode(P.LINES):B.isLineLoop?ie.setMode(P.LINE_LOOP):ie.setMode(P.LINE_STRIP)}else B.isPoints?ie.setMode(P.POINTS):B.isSprite&&ie.setMode(P.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Zn("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ie.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Ft.get("WEBGL_multi_draw"))ie.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Ut=B._multiDrawStarts,Te=B._multiDrawCounts,ae=B._multiDrawCount,Ke=Et?j.get(Et).bytesPerElement:1,ci=bt.get(W).currentProgram.getUniforms();for(let He=0;He<ae;He++)ci.setValue(P,"_gl_DrawID",He),ie.render(Ut[He]/Ke,Te[He])}else if(B.isInstancedMesh)ie.renderInstances($t,_e,B.count);else if(H.isInstancedBufferGeometry){const Ut=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Te=Math.min(H.instanceCount,Ut);ie.renderInstances($t,_e,Te)}else ie.render($t,_e)};function ee(v,U,H){v.transparent===!0&&v.side===vn&&v.forceSinglePass===!1?(v.side=Oe,v.needsUpdate=!0,Hn(v,U,H),v.side=Tn,v.needsUpdate=!0,Hn(v,U,H),v.side=vn):Hn(v,U,H)}this.compile=function(v,U,H=null){H===null&&(H=v),h=Xt.get(H),h.init(U),b.push(h),H.traverseVisible(function(B){B.isLight&&B.layers.test(U.layers)&&(h.pushLight(B),B.castShadow&&h.pushShadow(B))}),v!==H&&v.traverseVisible(function(B){B.isLight&&B.layers.test(U.layers)&&(h.pushLight(B),B.castShadow&&h.pushShadow(B))}),h.setupLights();const W=new Set;return v.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const st=B.material;if(st)if(Array.isArray(st))for(let mt=0;mt<st.length;mt++){const yt=st[mt];ee(yt,H,B),W.add(yt)}else ee(st,H,B),W.add(st)}),h=b.pop(),W},this.compileAsync=function(v,U,H=null){const W=this.compile(v,U,H);return new Promise(B=>{function st(){if(W.forEach(function(mt){bt.get(mt).currentProgram.isReady()&&W.delete(mt)}),W.size===0){B(v);return}setTimeout(st,10)}Ft.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let Ue=null;function ke(v){Ue&&Ue(v)}function fr(){ln.stop()}function Wi(){ln.start()}const ln=new Fl;ln.setAnimationLoop(ke),typeof self<"u"&&ln.setContext(self),this.setAnimationLoop=function(v){Ue=v,Y.setAnimationLoop(v),v===null?ln.stop():ln.start()},Y.addEventListener("sessionstart",fr),Y.addEventListener("sessionend",Wi),this.render=function(v,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(U),U=Y.getCamera()),v.isScene===!0&&v.onBeforeRender(y,v,U,R),h=Xt.get(v,b.length),h.init(U),b.push(h),ht.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Q.setFromProjectionMatrix(ht),q=this.localClippingEnabled,ot=at.init(this.clippingPlanes,q),m=dt.get(v,T.length),m.init(),T.push(m),Y.enabled===!0&&Y.isPresenting===!0){const st=y.xr.getDepthSensingMesh();st!==null&&oi(st,U,-1/0,y.sortObjects)}oi(v,U,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(J,et),Vt=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Vt&&Lt.addToRenderList(m,v),this.info.render.frame++,ot===!0&&at.beginShadows();const H=h.state.shadowsArray;_t.render(H,v,U),ot===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=m.opaque,B=m.transmissive;if(h.setupLights(),U.isArrayCamera){const st=U.cameras;if(B.length>0)for(let mt=0,yt=st.length;mt<yt;mt++){const Et=st[mt];Bn(W,B,v,Et)}Vt&&Lt.render(v);for(let mt=0,yt=st.length;mt<yt;mt++){const Et=st[mt];li(m,v,Et,Et.viewport)}}else B.length>0&&Bn(W,B,v,U),Vt&&Lt.render(v),li(m,v,U);R!==null&&E===0&&(w.updateMultisampleRenderTarget(R),w.updateRenderTargetMipmap(R)),v.isScene===!0&&v.onAfterRender(y,v,U),Kt.resetDefaultState(),x=-1,_=null,b.pop(),b.length>0?(h=b[b.length-1],ot===!0&&at.setGlobalState(y.clippingPlanes,h.state.camera)):h=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function oi(v,U,H,W){if(v.visible===!1)return;if(v.layers.test(U.layers)){if(v.isGroup)H=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(U);else if(v.isLight)h.pushLight(v),v.castShadow&&h.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||Q.intersectsSprite(v)){W&&it.setFromMatrixPosition(v.matrixWorld).applyMatrix4(ht);const mt=Z.update(v),yt=v.material;yt.visible&&m.push(v,mt,yt,H,it.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||Q.intersectsObject(v))){const mt=Z.update(v),yt=v.material;if(W&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),it.copy(v.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),it.copy(mt.boundingSphere.center)),it.applyMatrix4(v.matrixWorld).applyMatrix4(ht)),Array.isArray(yt)){const Et=mt.groups;for(let kt=0,Gt=Et.length;kt<Gt;kt++){const Pt=Et[kt],$t=yt[Pt.materialIndex];$t&&$t.visible&&m.push(v,mt,$t,H,it.z,Pt)}}else yt.visible&&m.push(v,mt,yt,H,it.z,null)}}const st=v.children;for(let mt=0,yt=st.length;mt<yt;mt++)oi(st[mt],U,H,W)}function li(v,U,H,W){const B=v.opaque,st=v.transmissive,mt=v.transparent;h.setupLightsView(H),ot===!0&&at.setGlobalState(y.clippingPlanes,H),W&&Mt.viewport(C.copy(W)),B.length>0&&zn(B,U,H),st.length>0&&zn(st,U,H),mt.length>0&&zn(mt,U,H),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function Bn(v,U,H,W){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[W.id]===void 0&&(h.state.transmissionRenderTarget[W.id]=new on(1,1,{generateMipmaps:!0,type:Ft.has("EXT_color_buffer_half_float")||Ft.has("EXT_color_buffer_float")?yn:bn,minFilter:ti,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Jt.workingColorSpace}));const st=h.state.transmissionRenderTarget[W.id],mt=W.viewport||C;st.setSize(mt.z*y.transmissionResolutionScale,mt.w*y.transmissionResolutionScale);const yt=y.getRenderTarget();y.setRenderTarget(st),y.getClearColor(z),k=y.getClearAlpha(),k<1&&y.setClearColor(16777215,.5),y.clear(),Vt&&Lt.render(H);const Et=y.toneMapping;y.toneMapping=On;const kt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),h.setupLightsView(W),ot===!0&&at.setGlobalState(y.clippingPlanes,W),zn(v,H,W),w.updateMultisampleRenderTarget(st),w.updateRenderTargetMipmap(st),Ft.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let Pt=0,$t=U.length;Pt<$t;Pt++){const se=U[Pt],_e=se.object,fe=se.geometry,ie=se.material,Ut=se.group;if(ie.side===vn&&_e.layers.test(W.layers)){const Te=ie.side;ie.side=Oe,ie.needsUpdate=!0,kn(_e,H,W,fe,ie,Ut),ie.side=Te,ie.needsUpdate=!0,Gt=!0}}Gt===!0&&(w.updateMultisampleRenderTarget(st),w.updateRenderTargetMipmap(st))}y.setRenderTarget(yt),y.setClearColor(z,k),kt!==void 0&&(W.viewport=kt),y.toneMapping=Et}function zn(v,U,H){const W=U.isScene===!0?U.overrideMaterial:null;for(let B=0,st=v.length;B<st;B++){const mt=v[B],yt=mt.object,Et=mt.geometry,kt=W===null?mt.material:W,Gt=mt.group;yt.layers.test(H.layers)&&kn(yt,U,H,Et,kt,Gt)}}function kn(v,U,H,W,B,st){v.onBeforeRender(y,U,H,W,B,st),v.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),B.onBeforeRender(y,U,H,W,v,st),B.transparent===!0&&B.side===vn&&B.forceSinglePass===!1?(B.side=Oe,B.needsUpdate=!0,y.renderBufferDirect(H,U,W,B,v,st),B.side=Tn,B.needsUpdate=!0,y.renderBufferDirect(H,U,W,B,v,st),B.side=vn):y.renderBufferDirect(H,U,W,B,v,st),v.onAfterRender(y,U,H,W,B,st)}function Hn(v,U,H){U.isScene!==!0&&(U=xt);const W=bt.get(v),B=h.state.lights,st=h.state.shadowsArray,mt=B.state.version,yt=Tt.getParameters(v,B.state,st,U,H),Et=Tt.getProgramCacheKey(yt);let kt=W.programs;W.environment=v.isMeshStandardMaterial?U.environment:null,W.fog=U.fog,W.envMap=(v.isMeshStandardMaterial?V:M).get(v.envMap||W.environment),W.envMapRotation=W.environment!==null&&v.envMap===null?U.environmentRotation:v.envMapRotation,kt===void 0&&(v.addEventListener("dispose",Ht),kt=new Map,W.programs=kt);let Gt=kt.get(Et);if(Gt!==void 0){if(W.currentProgram===Gt&&W.lightsStateVersion===mt)return Qi(v,yt),Gt}else yt.uniforms=Tt.getUniforms(v),v.onBeforeCompile(yt,y),Gt=Tt.acquireProgram(yt,Et),kt.set(Et,Gt),W.uniforms=yt.uniforms;const Pt=W.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Pt.clippingPlanes=at.uniform),Qi(v,yt),W.needsLights=At(v),W.lightsStateVersion=mt,W.needsLights&&(Pt.ambientLightColor.value=B.state.ambient,Pt.lightProbe.value=B.state.probe,Pt.directionalLights.value=B.state.directional,Pt.directionalLightShadows.value=B.state.directionalShadow,Pt.spotLights.value=B.state.spot,Pt.spotLightShadows.value=B.state.spotShadow,Pt.rectAreaLights.value=B.state.rectArea,Pt.ltc_1.value=B.state.rectAreaLTC1,Pt.ltc_2.value=B.state.rectAreaLTC2,Pt.pointLights.value=B.state.point,Pt.pointLightShadows.value=B.state.pointShadow,Pt.hemisphereLights.value=B.state.hemi,Pt.directionalShadowMap.value=B.state.directionalShadowMap,Pt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Pt.spotShadowMap.value=B.state.spotShadowMap,Pt.spotLightMatrix.value=B.state.spotLightMatrix,Pt.spotLightMap.value=B.state.spotLightMap,Pt.pointShadowMap.value=B.state.pointShadowMap,Pt.pointShadowMatrix.value=B.state.pointShadowMatrix),W.currentProgram=Gt,W.uniformsList=null,Gt}function Xi(v){if(v.uniformsList===null){const U=v.currentProgram.getUniforms();v.uniformsList=Yr.seqWithValue(U.seq,v.uniforms)}return v.uniformsList}function Qi(v,U){const H=bt.get(v);H.outputColorSpace=U.outputColorSpace,H.batching=U.batching,H.batchingColor=U.batchingColor,H.instancing=U.instancing,H.instancingColor=U.instancingColor,H.instancingMorph=U.instancingMorph,H.skinning=U.skinning,H.morphTargets=U.morphTargets,H.morphNormals=U.morphNormals,H.morphColors=U.morphColors,H.morphTargetsCount=U.morphTargetsCount,H.numClippingPlanes=U.numClippingPlanes,H.numIntersection=U.numClipIntersection,H.vertexAlphas=U.vertexAlphas,H.vertexTangents=U.vertexTangents,H.toneMapping=U.toneMapping}function pr(v,U,H,W,B){U.isScene!==!0&&(U=xt),w.resetTextureUnits();const st=U.fog,mt=W.isMeshStandardMaterial?U.environment:null,yt=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Bi,Et=(W.isMeshStandardMaterial?V:M).get(W.envMap||mt),kt=W.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Gt=!!H.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Pt=!!H.morphAttributes.position,$t=!!H.morphAttributes.normal,se=!!H.morphAttributes.color;let _e=On;W.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(_e=y.toneMapping);const fe=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ie=fe!==void 0?fe.length:0,Ut=bt.get(W),Te=h.state.lights;if(ot===!0&&(q===!0||v!==_)){const Re=v===_&&W.id===x;at.setState(W,v,Re)}let ae=!1;W.version===Ut.__version?(Ut.needsLights&&Ut.lightsStateVersion!==Te.state.version||Ut.outputColorSpace!==yt||B.isBatchedMesh&&Ut.batching===!1||!B.isBatchedMesh&&Ut.batching===!0||B.isBatchedMesh&&Ut.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ut.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ut.instancing===!1||!B.isInstancedMesh&&Ut.instancing===!0||B.isSkinnedMesh&&Ut.skinning===!1||!B.isSkinnedMesh&&Ut.skinning===!0||B.isInstancedMesh&&Ut.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ut.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ut.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ut.instancingMorph===!1&&B.morphTexture!==null||Ut.envMap!==Et||W.fog===!0&&Ut.fog!==st||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==at.numPlanes||Ut.numIntersection!==at.numIntersection)||Ut.vertexAlphas!==kt||Ut.vertexTangents!==Gt||Ut.morphTargets!==Pt||Ut.morphNormals!==$t||Ut.morphColors!==se||Ut.toneMapping!==_e||Ut.morphTargetsCount!==ie)&&(ae=!0):(ae=!0,Ut.__version=W.version);let Ke=Ut.currentProgram;ae===!0&&(Ke=Hn(W,U,B));let ci=!1,He=!1,Yi=!1;const he=Ke.getUniforms(),Qe=Ut.uniforms;if(Mt.useProgram(Ke.program)&&(ci=!0,He=!0,Yi=!0),W.id!==x&&(x=W.id,He=!0),ci||_!==v){Mt.buffers.depth.getReversed()?(K.copy(v.projectionMatrix),jc(K),Kc(K),he.setValue(P,"projectionMatrix",K)):he.setValue(P,"projectionMatrix",v.projectionMatrix),he.setValue(P,"viewMatrix",v.matrixWorldInverse);const Ne=he.map.cameraPosition;Ne!==void 0&&Ne.setValue(P,vt.setFromMatrixPosition(v.matrixWorld)),Bt.logarithmicDepthBuffer&&he.setValue(P,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&he.setValue(P,"isOrthographic",v.isOrthographicCamera===!0),_!==v&&(_=v,He=!0,Yi=!0)}if(B.isSkinnedMesh){he.setOptional(P,B,"bindMatrix"),he.setOptional(P,B,"bindMatrixInverse");const Re=B.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),he.setValue(P,"boneTexture",Re.boneTexture,w))}B.isBatchedMesh&&(he.setOptional(P,B,"batchingTexture"),he.setValue(P,"batchingTexture",B._matricesTexture,w),he.setOptional(P,B,"batchingIdTexture"),he.setValue(P,"batchingIdTexture",B._indirectTexture,w),he.setOptional(P,B,"batchingColorTexture"),B._colorsTexture!==null&&he.setValue(P,"batchingColorTexture",B._colorsTexture,w));const Ye=H.morphAttributes;if((Ye.position!==void 0||Ye.normal!==void 0||Ye.color!==void 0)&&It.update(B,H,Ke),(He||Ut.receiveShadow!==B.receiveShadow)&&(Ut.receiveShadow=B.receiveShadow,he.setValue(P,"receiveShadow",B.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Qe.envMap.value=Et,Qe.flipEnvMap.value=Et.isCubeTexture&&Et.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&U.environment!==null&&(Qe.envMapIntensity.value=U.environmentIntensity),He&&(he.setValue(P,"toneMappingExposure",y.toneMappingExposure),Ut.needsLights&&rt(Qe,Yi),st&&W.fog===!0&&lt.refreshFogUniforms(Qe,st),lt.refreshMaterialUniforms(Qe,W,G,X,h.state.transmissionRenderTarget[v.id]),Yr.upload(P,Xi(Ut),Qe,w)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Yr.upload(P,Xi(Ut),Qe,w),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&he.setValue(P,"center",B.center),he.setValue(P,"modelViewMatrix",B.modelViewMatrix),he.setValue(P,"normalMatrix",B.normalMatrix),he.setValue(P,"modelMatrix",B.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const Re=W.uniformsGroups;for(let Ne=0,ls=Re.length;Ne<ls;Ne++){const Gn=Re[Ne];F.update(Gn,Ke),F.bind(Gn,Ke)}}return Ke}function rt(v,U){v.ambientLightColor.needsUpdate=U,v.lightProbe.needsUpdate=U,v.directionalLights.needsUpdate=U,v.directionalLightShadows.needsUpdate=U,v.pointLights.needsUpdate=U,v.pointLightShadows.needsUpdate=U,v.spotLights.needsUpdate=U,v.spotLightShadows.needsUpdate=U,v.rectAreaLights.needsUpdate=U,v.hemisphereLights.needsUpdate=U}function At(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(v,U,H){bt.get(v.texture).__webglTexture=U,bt.get(v.depthTexture).__webglTexture=H;const W=bt.get(v);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=H===void 0,W.__autoAllocateDepthBuffer||Ft.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(v,U){const H=bt.get(v);H.__webglFramebuffer=U,H.__useDefaultFramebuffer=U===void 0};const jt=P.createFramebuffer();this.setRenderTarget=function(v,U=0,H=0){R=v,A=U,E=H;let W=!0,B=null,st=!1,mt=!1;if(v){const Et=bt.get(v);if(Et.__useDefaultFramebuffer!==void 0)Mt.bindFramebuffer(P.FRAMEBUFFER,null),W=!1;else if(Et.__webglFramebuffer===void 0)w.setupRenderTarget(v);else if(Et.__hasExternalTextures)w.rebindTextures(v,bt.get(v.texture).__webglTexture,bt.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){const Pt=v.depthTexture;if(Et.__boundDepthTexture!==Pt){if(Pt!==null&&bt.has(Pt)&&(v.width!==Pt.image.width||v.height!==Pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(v)}}const kt=v.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(mt=!0);const Gt=bt.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Gt[U])?B=Gt[U][H]:B=Gt[U],st=!0):v.samples>0&&w.useMultisampledRTT(v)===!1?B=bt.get(v).__webglMultisampledFramebuffer:Array.isArray(Gt)?B=Gt[H]:B=Gt,C.copy(v.viewport),O.copy(v.scissor),I=v.scissorTest}else C.copy(nt).multiplyScalar(G).floor(),O.copy(pt).multiplyScalar(G).floor(),I=wt;if(H!==0&&(B=jt),Mt.bindFramebuffer(P.FRAMEBUFFER,B)&&W&&Mt.drawBuffers(v,B),Mt.viewport(C),Mt.scissor(O),Mt.setScissorTest(I),st){const Et=bt.get(v.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+U,Et.__webglTexture,H)}else if(mt){const Et=bt.get(v.texture),kt=U;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Et.__webglTexture,H,kt)}else if(v!==null&&H!==0){const Et=bt.get(v.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Et.__webglTexture,H)}x=-1},this.readRenderTargetPixels=function(v,U,H,W,B,st,mt){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=bt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&mt!==void 0&&(yt=yt[mt]),yt){Mt.bindFramebuffer(P.FRAMEBUFFER,yt);try{const Et=v.texture,kt=Et.format,Gt=Et.type;if(!Bt.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Bt.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=v.width-W&&H>=0&&H<=v.height-B&&P.readPixels(U,H,W,B,Ot.convert(kt),Ot.convert(Gt),st)}finally{const Et=R!==null?bt.get(R).__webglFramebuffer:null;Mt.bindFramebuffer(P.FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(v,U,H,W,B,st,mt){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=bt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&mt!==void 0&&(yt=yt[mt]),yt){const Et=v.texture,kt=Et.format,Gt=Et.type;if(!Bt.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Bt.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=v.width-W&&H>=0&&H<=v.height-B){Mt.bindFramebuffer(P.FRAMEBUFFER,yt);const Pt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Pt),P.bufferData(P.PIXEL_PACK_BUFFER,st.byteLength,P.STREAM_READ),P.readPixels(U,H,W,B,Ot.convert(kt),Ot.convert(Gt),0);const $t=R!==null?bt.get(R).__webglFramebuffer:null;Mt.bindFramebuffer(P.FRAMEBUFFER,$t);const se=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Zc(P,se,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Pt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,st),P.deleteBuffer(Pt),P.deleteSync(se),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(v,U=null,H=0){v.isTexture!==!0&&(Zn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,v=arguments[1]);const W=Math.pow(2,-H),B=Math.floor(v.image.width*W),st=Math.floor(v.image.height*W),mt=U!==null?U.x:0,yt=U!==null?U.y:0;w.setTexture2D(v,0),P.copyTexSubImage2D(P.TEXTURE_2D,H,0,0,mt,yt,B,st),Mt.unbindTexture()};const ne=P.createFramebuffer(),we=P.createFramebuffer();this.copyTextureToTexture=function(v,U,H=null,W=null,B=0,st=null){v.isTexture!==!0&&(Zn("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,v=arguments[1],U=arguments[2],st=arguments[3]||0,H=null),st===null&&(B!==0?(Zn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),st=B,B=0):st=0);let mt,yt,Et,kt,Gt,Pt,$t,se,_e;const fe=v.isCompressedTexture?v.mipmaps[st]:v.image;if(H!==null)mt=H.max.x-H.min.x,yt=H.max.y-H.min.y,Et=H.isBox3?H.max.z-H.min.z:1,kt=H.min.x,Gt=H.min.y,Pt=H.isBox3?H.min.z:0;else{const Ye=Math.pow(2,-B);mt=Math.floor(fe.width*Ye),yt=Math.floor(fe.height*Ye),v.isDataArrayTexture?Et=fe.depth:v.isData3DTexture?Et=Math.floor(fe.depth*Ye):Et=1,kt=0,Gt=0,Pt=0}W!==null?($t=W.x,se=W.y,_e=W.z):($t=0,se=0,_e=0);const ie=Ot.convert(U.format),Ut=Ot.convert(U.type);let Te;U.isData3DTexture?(w.setTexture3D(U,0),Te=P.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(w.setTexture2DArray(U,0),Te=P.TEXTURE_2D_ARRAY):(w.setTexture2D(U,0),Te=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,U.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,U.unpackAlignment);const ae=P.getParameter(P.UNPACK_ROW_LENGTH),Ke=P.getParameter(P.UNPACK_IMAGE_HEIGHT),ci=P.getParameter(P.UNPACK_SKIP_PIXELS),He=P.getParameter(P.UNPACK_SKIP_ROWS),Yi=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,fe.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,fe.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,kt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Gt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Pt);const he=v.isDataArrayTexture||v.isData3DTexture,Qe=U.isDataArrayTexture||U.isData3DTexture;if(v.isDepthTexture){const Ye=bt.get(v),Re=bt.get(U),Ne=bt.get(Ye.__renderTarget),ls=bt.get(Re.__renderTarget);Mt.bindFramebuffer(P.READ_FRAMEBUFFER,Ne.__webglFramebuffer),Mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,ls.__webglFramebuffer);for(let Gn=0;Gn<Et;Gn++)he&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,bt.get(v).__webglTexture,B,Pt+Gn),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,bt.get(U).__webglTexture,st,_e+Gn)),P.blitFramebuffer(kt,Gt,mt,yt,$t,se,mt,yt,P.DEPTH_BUFFER_BIT,P.NEAREST);Mt.bindFramebuffer(P.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(B!==0||v.isRenderTargetTexture||bt.has(v)){const Ye=bt.get(v),Re=bt.get(U);Mt.bindFramebuffer(P.READ_FRAMEBUFFER,ne),Mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,we);for(let Ne=0;Ne<Et;Ne++)he?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ye.__webglTexture,B,Pt+Ne):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ye.__webglTexture,B),Qe?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Re.__webglTexture,st,_e+Ne):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Re.__webglTexture,st),B!==0?P.blitFramebuffer(kt,Gt,mt,yt,$t,se,mt,yt,P.COLOR_BUFFER_BIT,P.NEAREST):Qe?P.copyTexSubImage3D(Te,st,$t,se,_e+Ne,kt,Gt,mt,yt):P.copyTexSubImage2D(Te,st,$t,se,kt,Gt,mt,yt);Mt.bindFramebuffer(P.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Qe?v.isDataTexture||v.isData3DTexture?P.texSubImage3D(Te,st,$t,se,_e,mt,yt,Et,ie,Ut,fe.data):U.isCompressedArrayTexture?P.compressedTexSubImage3D(Te,st,$t,se,_e,mt,yt,Et,ie,fe.data):P.texSubImage3D(Te,st,$t,se,_e,mt,yt,Et,ie,Ut,fe):v.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,st,$t,se,mt,yt,ie,Ut,fe.data):v.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,st,$t,se,fe.width,fe.height,ie,fe.data):P.texSubImage2D(P.TEXTURE_2D,st,$t,se,mt,yt,ie,Ut,fe);P.pixelStorei(P.UNPACK_ROW_LENGTH,ae),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ke),P.pixelStorei(P.UNPACK_SKIP_PIXELS,ci),P.pixelStorei(P.UNPACK_SKIP_ROWS,He),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Yi),st===0&&U.generateMipmaps&&P.generateMipmap(Te),Mt.unbindTexture()},this.copyTextureToTexture3D=function(v,U,H=null,W=null,B=0){return v.isTexture!==!0&&(Zn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,W=arguments[1]||null,v=arguments[2],U=arguments[3],B=arguments[4]||0),Zn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(v,U,H,W,B)},this.initRenderTarget=function(v){bt.get(v).__webglFramebuffer===void 0&&w.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?w.setTextureCube(v,0):v.isData3DTexture?w.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?w.setTexture2DArray(v,0):w.setTexture2D(v,0),Mt.unbindTexture()},this.resetState=function(){A=0,E=0,R=null,Mt.reset(),Kt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}}const $o={type:"change"},qa={type:"start"},Hl={type:"end"},zr=new rs,Jo=new Un,mm=Math.cos(70*zt.DEG2RAD),xe=new N,Fe=2*Math.PI,ce={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Os=1e-6;class gm extends Pu{constructor(t,e=null){super(t,e),this.state=ce.NONE,this.enabled=!0,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ci.ROTATE,MIDDLE:Ci.DOLLY,RIGHT:Ci.PAN},this.touches={ONE:Ai.ROTATE,TWO:Ai.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new ri,this._lastTargetPosition=new N,this._quat=new ri().setFromUnitVectors(t.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ao,this._sphericalDelta=new Ao,this._scale=1,this._panOffset=new N,this._rotateStart=new Dt,this._rotateEnd=new Dt,this._rotateDelta=new Dt,this._panStart=new Dt,this._panEnd=new Dt,this._panDelta=new Dt,this._dollyStart=new Dt,this._dollyEnd=new Dt,this._dollyDelta=new Dt,this._dollyDirection=new N,this._mouse=new Dt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=vm.bind(this),this._onPointerDown=_m.bind(this),this._onPointerUp=xm.bind(this),this._onContextMenu=Am.bind(this),this._onMouseWheel=ym.bind(this),this._onKeyDown=Em.bind(this),this._onTouchStart=Tm.bind(this),this._onTouchMove=bm.bind(this),this._onMouseDown=Mm.bind(this),this._onMouseMove=Sm.bind(this),this._interceptControlDown=wm.bind(this),this._interceptControlUp=Rm.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent($o),this.update(),this.state=ce.NONE}update(t=null){const e=this.object.position;xe.copy(e).sub(this.target),xe.applyQuaternion(this._quat),this._spherical.setFromVector3(xe),this.autoRotate&&this.state===ce.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Fe:n>Math.PI&&(n-=Fe),r<-Math.PI?r+=Fe:r>Math.PI&&(r-=Fe),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(xe.setFromSpherical(this._spherical),xe.applyQuaternion(this._quatInverse),e.copy(this.target).add(xe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=xe.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const o=new N(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const c=new N(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=xe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(zr.origin.copy(this.object.position),zr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(zr.direction))<mm?this.object.lookAt(this.target):(Jo.setFromNormalAndCoplanarPoint(this.object.up,this.target),zr.intersectPlane(Jo,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Os||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Os||this._lastTargetPosition.distanceToSquared(this.target)>Os?(this.dispatchEvent($o),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Fe/60*this.autoRotateSpeed*t:Fe/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){xe.setFromMatrixColumn(e,0),xe.multiplyScalar(-t),this._panOffset.add(xe)}_panUp(t,e){this.screenSpacePanning===!0?xe.setFromMatrixColumn(e,1):(xe.setFromMatrixColumn(e,0),xe.crossVectors(this.object.up,xe)),xe.multiplyScalar(t),this._panOffset.add(xe)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;xe.copy(r).sub(this.target);let s=xe.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/n.clientHeight,this.object.matrix),this._panUp(2*e*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),r=t-n.left,s=e-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Fe*this._rotateDelta.x/e.clientHeight),this._rotateUp(Fe*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Fe*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Fe*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Fe*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Fe*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panStart.set(n,r)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),r=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Fe*this._rotateDelta.x/e.clientHeight),this._rotateUp(Fe*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Dt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function _m(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function vm(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function xm(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Hl),this.state=ce.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Mm(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ci.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ce.DOLLY;break;case Ci.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ce.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ce.ROTATE}break;case Ci.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ce.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ce.PAN}break;default:this.state=ce.NONE}this.state!==ce.NONE&&this.dispatchEvent(qa)}function Sm(i){switch(this.state){case ce.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ce.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ce.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function ym(i){this.enabled===!1||this.enableZoom===!1||this.state!==ce.NONE||(i.preventDefault(),this.dispatchEvent(qa),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Hl))}function Em(i){this.enabled!==!1&&this._handleKeyDown(i)}function Tm(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ai.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=ce.TOUCH_ROTATE;break;case Ai.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=ce.TOUCH_PAN;break;default:this.state=ce.NONE}break;case 2:switch(this.touches.TWO){case Ai.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ce.TOUCH_DOLLY_PAN;break;case Ai.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ce.TOUCH_DOLLY_ROTATE;break;default:this.state=ce.NONE}break;default:this.state=ce.NONE}this.state!==ce.NONE&&this.dispatchEvent(qa)}function bm(i){switch(this._trackPointer(i),this.state){case ce.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ce.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ce.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ce.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ce.NONE}}function Am(i){this.enabled!==!1&&i.preventDefault()}function wm(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Rm(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Gl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Vi{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Cm=new Nl(-1,1,1,-1,0,1);class Pm extends Xe{constructor(){super(),this.setAttribute("position",new Ie([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ie([0,2,0,0,2,0],2))}}const Dm=new Pm;class Za{constructor(t){this._mesh=new Ee(Dm,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Cm)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Lm extends Vi{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof de?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=lr.clone(t.uniforms),this.material=new de({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Za(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class tl extends Vi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const r=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class Im extends Vi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Um{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new Dt);this._width=n.width,this._height=n.height,e=new on(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:yn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Lm(Gl),this.copyPass.material.blending=Sn,this.clock=new Ru}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let r=0,s=this.passes.length;r<s;r++){const a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}tl!==void 0&&(a instanceof tl?n=!0:a instanceof Im&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Dt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,r)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class el extends Vi{constructor(t,e,n=null,r=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new te}render(t,e,n){const r=t.autoClear;t.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=r}}const Nm={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new te(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class ki extends Vi{constructor(t,e,n,r){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=r,this.resolution=t!==void 0?new Dt(t.x,t.y):new Dt(256,256),this.clearColor=new te(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new on(s,a,{type:yn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new on(s,a,{type:yn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const p=new on(s,a,{type:yn});p.texture.name="UnrealBloomPass.v"+u,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),s=Math.round(s/2),a=Math.round(a/2)}const o=Nm;this.highPassUniforms=lr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new de({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Dt(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const f=Gl;this.copyUniforms=lr.clone(f.uniforms),this.blendMaterial=new de({uniforms:this.copyUniforms,vertexShader:f.vertexShader,fragmentShader:f.fragmentShader,blending:Fn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new te,this.oldClearAlpha=1,this.basic=new ss,this.fsQuad=new Za(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),r=Math.round(e/2);this.renderTargetBright.setSize(n,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,r),this.renderTargetsVertical[s].setSize(n,r),this.separableBlurMaterials[s].uniforms.invSize.value=new Dt(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,e,n,r,s){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=ki.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=ki.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new de({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Dt(.5,.5)},direction:{value:new Dt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new de({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}ki.BlurDirectionX=new Dt(1,0);ki.BlurDirectionY=new Dt(0,1);const Fm={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Om extends Vi{constructor(){super();const t=Fm;this.uniforms=lr.clone(t.uniforms),this.material=new Tu({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Za(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Jt.getTransfer(this._outputColorSpace)===oe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ol?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ll?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===cl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ua?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===hl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===dl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ul&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const en=16.6,ni=11,Bs=18,tr=.75,Bm=14.21,Ri=tr+Bm,Li=Object.freeze({base:-3.9,span:8.1,duration:1.72});function zm(i){return(i-Li.base)/Li.span*Li.duration}function km(i,t,e,n){const s=Number.isFinite(t)&&Math.abs(t-i)<=.45?t:i,a=e+n,o=n*.1;return a+Math.max(-o,Math.min(o,s-a))}const Nt=Object.freeze({wind:.9,rise:1.9,silver:3.6,gold:5,blue:6.9,ruby:8.5,copper:9.8,star:10.7,aurora:11.6,greeting:14.3}),Da=Ri+.12,Hm=[0,.5,.76,Nt.wind,Nt.rise,Nt.silver,Nt.gold,Nt.blue,Nt.ruby,Nt.copper,Nt.star,Nt.aurora,Nt.greeting];function Vl(i){return Hm.filter(t=>i>=t).length}function kr(i){return i<0||i>=ni?{state:"idle",progress:0}:{state:i<2.45?"burst":i<8.35?"vortex":"reassembling",progress:i/ni}}function Gm({onStateChange:i}={}){let t=null,e=null,n=null,r=null,s=null,a=null,o=!1,l=!1;const c=new Set;function f(E,R=2.6,x=2.4){const _=E.sampleRate,C=Math.floor(_*R),O=E.createBuffer(2,C,_);for(let I=0;I<2;I++){const z=O.getChannelData(I);let k=0;for(let D=0;D<C;D++){const X=Math.pow(1-D/C,x),G=Math.random()*2-1;k=k*.72+G*.28,z[D]=k*X}}return O}function u(E,R=3){const x=Math.floor(E.sampleRate*R),_=E.createBuffer(2,x,E.sampleRate);for(let C=0;C<2;C++){const O=_.getChannelData(C);let I=0,z=0,k=0;for(let D=0;D<x;D++){const X=Math.random()*2-1;I=.997*I+X*.029,z=.985*z+X*.032,k=.95*k+X*.048,O[D]=(I+z+k+X*.12)*.45}}return _}function d(){if(l)return null;if(!t){const E=window.AudioContext||window.webkitAudioContext;if(!E)return null;t=new E,e=t.createGain(),e.gain.value=.78,e.connect(t.destination),n=t.createGain(),n.gain.value=.55,n.connect(e),s=t.createConvolver(),s.buffer=f(t,2.6,2.5),r=t.createGain(),r.gain.value=.62,s.connect(r),r.connect(e),a=u(t,3)}return t.state==="suspended"&&t.resume().catch(()=>{}),t}function p(E,{delay:R=0,gain:x=.08,duration:_=1.9,pan:C=0,harmonic:O=2.756,modDepth:I=.14}={}){if(!o||l)return;const z=d();if(!z)return;const k=z.currentTime+R,D=z.createOscillator(),X=z.createOscillator(),G=z.createGain(),J=z.createGain(),et=z.createStereoPanner?z.createStereoPanner():null;D.type="sine",D.frequency.setValueAtTime(E,k),X.type="sine",X.frequency.setValueAtTime(E*O,k),G.gain.setValueAtTime(x*I,k),G.gain.exponentialRampToValueAtTime(5e-5,k+_*.42),J.gain.setValueAtTime(5e-5,k),J.gain.linearRampToValueAtTime(x,k+.014),J.gain.exponentialRampToValueAtTime(5e-5,k+_),D.connect(J),X.connect(G),G.connect(J),et?(et.pan.setValueAtTime(Math.max(-.85,Math.min(.85,C)),k),J.connect(et),et.connect(n),et.connect(s)):(J.connect(n),J.connect(s)),D.start(k),X.start(k),D.stop(k+_+.06),X.stop(k+_+.06)}function g({delay:E=0,duration:R=1.6,freqFrom:x=420,freqTo:_=1600,q:C=2.4,gain:O=.06,panFrom:I=-.35,panTo:z=.35}={}){if(!o||l)return;const k=d();if(!k||!a)return;const D=k.currentTime+E,X=k.createBufferSource();X.buffer=a;const G=k.createBiquadFilter();G.type="bandpass",G.Q.setValueAtTime(C,D),G.frequency.setValueAtTime(x,D),G.frequency.exponentialRampToValueAtTime(Math.max(80,_),D+R);const J=k.createGain();J.gain.setValueAtTime(5e-5,D),J.gain.linearRampToValueAtTime(O,D+R*.32),J.gain.exponentialRampToValueAtTime(5e-5,D+R);const et=k.createStereoPanner?k.createStereoPanner():null;X.connect(G),G.connect(J),et?(et.pan.setValueAtTime(I,D),et.pan.linearRampToValueAtTime(z,D+R),J.connect(et),et.connect(n),et.connect(s)):(J.connect(n),J.connect(s)),X.start(D),X.stop(D+R+.08)}function S(){o&&(g({duration:1.3,freqFrom:320,freqTo:1250,q:2,gain:.055}),p(587.33,{delay:.02,gain:.075,duration:1.9,pan:-.15}),p(880,{delay:.11,gain:.06,duration:2.1,pan:.18}))}function m(E){if(!(!o||c.has(E)))switch(c.add(E),E){case"wind":g({duration:1.8,freqFrom:280,freqTo:780,q:2.2,gain:.05,panFrom:-.5,panTo:.4});break;case"rise":g({duration:1.7,freqFrom:480,freqTo:2100,q:3.2,gain:.06,panFrom:-.25,panTo:.25}),p(739.99,{delay:.28,gain:.045,duration:1.5,pan:-.2}),p(1174.66,{delay:.56,gain:.042,duration:1.6,pan:.2});break;case"silver":{[1174.66,1318.51,1479.98,1760,2093,2349.32].forEach((x,_)=>{p(x,{delay:_*.14,gain:.036,duration:1.4,pan:(_%2===0?-1:1)*(.18+_*.07)})});break}case"gold":{[587.33,739.99,880,1174.66,1479.98].forEach((x,_)=>{p(x,{delay:_*.16,gain:.048,duration:1.85,pan:-.35+_*.17,harmonic:2})});break}case"blue":{[1567.98,1760,2093,1975.53].forEach((x,_)=>{p(x,{delay:_*.19,gain:.032,duration:1.15,pan:(Math.random()-.5)*.65})});break}case"ruby":{[659.25,783.99,987.77].forEach((x,_)=>{p(x,{delay:_*.22,gain:.044,duration:1.45,pan:-.25+_*.25,harmonic:2,modDepth:.08})});break}case"copper":p(293.66,{delay:0,gain:.06,duration:1.25,pan:0,harmonic:2,modDepth:.06}),p(440,{delay:.08,gain:.04,duration:1.35,pan:0,harmonic:2,modDepth:.06});break;case"star":g({duration:1.4,freqFrom:900,freqTo:3200,q:3.4,gain:.055,panFrom:0,panTo:0}),p(587.33,{delay:0,gain:.075,duration:2.8,pan:0,harmonic:2}),p(1174.66,{delay:.04,gain:.072,duration:2.9,pan:-.18}),p(1760,{delay:.09,gain:.052,duration:2.7,pan:.22}),p(2349.32,{delay:.16,gain:.038,duration:2.4,pan:0});break;case"aurora":g({duration:2.4,freqFrom:340,freqTo:1450,q:1.8,gain:.055,panFrom:-.45,panTo:.45}),p(880,{delay:.25,gain:.042,duration:2.5,pan:-.3,harmonic:2}),p(1318.51,{delay:.52,gain:.038,duration:2.6,pan:.3,harmonic:2});break;case"greeting":{[880,987.77,1174.66,1318.51,1479.98,1760].forEach((x,_)=>{p(x,{delay:_*.11,gain:.042,duration:1.9,pan:-.2+_*.12})});break}}}function h(E){!o||l||(E>=Nt.wind&&m("wind"),E>=Nt.rise&&m("rise"),E>=Nt.silver&&m("silver"),E>=Nt.gold&&m("gold"),E>=Nt.blue&&m("blue"),E>=Nt.ruby&&m("ruby"),E>=Nt.copper&&m("copper"),E>=Nt.star&&m("star"),E>=Nt.aurora&&m("aurora"),E>=Nt.greeting&&m("greeting"))}function T(){c.clear()}function b(){if(!o||l)return;g({duration:2.1,freqFrom:520,freqTo:2900,q:2.6,gain:.075,panFrom:-.4,panTo:.4}),[587.33,880,1174.66,1479.98,1760,2349.32].forEach((R,x)=>{p(R,{delay:x*.085,gain:.055-x*.004,duration:2.6,pan:-.45+x*.18})})}function y(){!o||l||(g({duration:.9,freqFrom:650,freqTo:1850,q:3,gain:.04}),p(1174.66,{delay:.02,gain:.045,duration:1.4,pan:0}))}async function L(){return l||!d()?!1:(o=!0,i==null||i(!0),!0)}function A(){o=!1,i==null||i(!1)}return{get playbackTime(){return null},get playing(){return o},play:L,syncIntro:h,resetCues:T,playLaunch:S,playStarBurst:b,playPulse:y,async toggle(){if(l)return!1;if(o)return A(),!1;const E=await L();return E&&y(),E},dispose(){l=!0,o=!1,t&&(t.close().catch(()=>{}),t=null)}}}const Vm=["// Christmas Eve","const tree = new Pine();","","const wind = dust.drift();","await wind.rise();","silver.grow(tree);","gold.weave(garland);","blue.light(bulbs);","ruby.hang(ornaments);","copper.grow(trunk);","tree.tip = star();","sky.wake(aurora);","dust.write(greeting);"];function Wm(i,t){const e=/(?<comment>\/\/.*)|(?<keyword>\b(?:const|new|await)\b)|(?<constructor>\bPine\b)|(?<method>\b\w+(?=\())|(?<object>\b\w+(?=\.))|(?<variable>\b\w+\b)|(?<punctuation>[^\w\s])|\s+/g;for(const n of t.matchAll(e)){const r=Object.keys(n.groups).find(a=>n.groups[a]!==void 0);if(!r){i.append(n[0]);continue}const s=document.createElement("span");s.className=`token-${r}`,s.textContent=n[0],i.append(s)}}const Wl=i=>String(i??"").match(/[^，。、；！？]+[，。、；！？]?|[，。、；！？]/g)??[];function ir(i,t){i.textContent="";const e=Wl(t);if(e.length<=1){i.textContent=t;return}for(const n of e){if(!n)continue;const r=document.createElement("span");r.className="phrase-clause",r.textContent=n,i.append(r)}}function Xm(i,{toggleMusic:t,toggleMinimal:e,onLaunch:n,onStar:r,signature:s="",recipient:a="",gateHeadline:o="雪落成冬，树亮成星，愿你平安顺遂",gateButtonText:l="点亮",burstWish:c="岁岁无虞，长安常乐，祝你祝我祝我们",showGate:f=!0,theme:u={}}){var ot;u.gateAccent&&i.style.setProperty("--gate-accent",u.gateAccent),u.gateGlow&&i.style.setProperty("--gate-glow",u.gateGlow),u.gateBg&&i.style.setProperty("--gate-bg",u.gateBg);function d(q,K){const ht=String(K??"").trim(),vt=q.querySelector(".burst-wish-main"),it=q.querySelector(".burst-wish-rule"),xt=q.querySelector(".burst-wish-sub");if(!ht){vt.textContent="",xt.textContent="",it.hidden=!0,xt.hidden=!0;return}const Vt=Wl(ht).map(Rt=>Rt.trim()).filter(Boolean);let Ct=ht,P="";Vt.length>=3?(Ct=Vt.slice(0,2).join("").replace(/[，、；]$/,""),P=Vt.slice(2).join("")):Vt.length===2&&(Ct=Vt[0].replace(/[，、；]$/,""),P=Vt[1]),ir(vt,Ct),P?(ir(xt,P),it.hidden=!1,xt.hidden=!1):(xt.textContent="",it.hidden=!0,xt.hidden=!0)}const p=typeof window<"u"&&(((ot=window.matchMedia)==null?void 0:ot.call(window,"(pointer: coarse)").matches)||window.innerWidth<=768),g=document.createElement("div");g.className="noel-ui",g.innerHTML=`
    <section class="code-panel" aria-labelledby="code-title">
      <div class="code-heading">
        <h1 id="code-title">noel.js</h1>
        <span class="code-rule" aria-hidden="true"></span>
      </div>
      <ol class="code-lines"></ol>
    </section>
    <div class="noel-controls" role="group" aria-label="场景控制">
      <button type="button" class="icon-btn music-toggle" aria-label="背景音乐" aria-pressed="false" title="开启音乐">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M9 18V5l10-2v13" />
          <circle cx="6" cy="18" r="3" />
          <circle cx="16" cy="16" r="3" />
          <path class="music-slash" d="M4 4l16 16" />
        </svg>
      </button>
      <button type="button" class="icon-btn minimal-toggle" aria-label="代码视角" aria-pressed="false" title="查看 noel.js 代码">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <polyline points="8 7 3 12 8 17" />
          <polyline points="16 7 21 12 16 17" />
          <line x1="13.5" y1="5.5" x2="10.5" y2="18.5" />
        </svg>
      </button>
    </div>
    <button type="button" class="star-guide" aria-label="点亮树顶星星，查看祝福" disabled>
      <svg class="star-guide-arrow" viewBox="0 0 98 61">
        <path d="M94 7 C72 0 59 33 33 39 Q18 43 5 37 M16 30 Q10 34 4 37 Q9 41 14 47" />
      </svg>
      <span class="star-guide-tip">点一点</span>
    </button>
    <div class="burst-wish" aria-live="polite" aria-hidden="true">
      <p class="burst-wish-main"></p>
      <span class="burst-wish-rule" aria-hidden="true"></span>
      <p class="burst-wish-sub"></p>
    </div>
    <p class="interaction-hint" aria-hidden="true">${p?"点星星或夜空 · 指尖旋转缩放":"点星星或夜空 · 拖拽旋转 · 滚轮缩放"}</p>
    <section class="intro-gate" aria-label="开启圣诞树">
      <p class="gate-recipient" aria-hidden="true"></p>
      <p class="gate-title"></p>
      <button type="button" class="gate-button">点亮</button>
      <p class="gate-hint">打开声音，效果更好</p>
    </section>
    <p class="noel-recipient" aria-label="致收礼人" aria-hidden="true"></p>
    <footer class="noel-signature" aria-label="署名"></footer>
  `;const S=g.querySelector(".code-panel"),m=g.querySelector(".code-lines"),h=Vm.map((q,K)=>{const ht=document.createElement("li");ht.className="code-line",ht.setAttribute("aria-hidden","true");const vt=document.createElement("span");vt.className="line-number",vt.setAttribute("aria-hidden","true"),vt.textContent=String(K+1).padStart(2,"0");const it=document.createElement("code");return Wm(it,q),ht.append(vt,it),m.append(ht),ht}),T=g.querySelector(".music-toggle");T.addEventListener("click",t);const b=g.querySelector(".minimal-toggle");b.addEventListener("click",e);const y=g.querySelector(".star-guide");y.addEventListener("click",r);const L=y.querySelector(".star-guide-arrow"),A=y.querySelector(".star-guide-tip"),E=g.querySelector(".burst-wish"),R=g.querySelector(".interaction-hint"),x=g.querySelector(".intro-gate"),_=g.querySelector(".noel-controls"),C=g.querySelector(".gate-recipient"),O=g.querySelector(".noel-recipient"),I=g.querySelector(".gate-title"),z=g.querySelector(".gate-button");if(a){const q=`To：${a}`;C.textContent=q,C.removeAttribute("aria-hidden"),C.classList.add("is-visible"),O.textContent=q,O.classList.add("is-visible")}ir(I,o),z.textContent=l,z.addEventListener("click",()=>n==null?void 0:n()),d(E,c);const k=g.querySelector(".noel-signature");s&&(k.textContent=s,k.classList.add("is-visible")),f?(i.classList.add("is-waiting"),_.inert=!0):(x.setAttribute("aria-hidden","true"),x.inert=!0);const D=document.createElementNS("http://www.w3.org/2000/svg","svg");D.classList.add("hover-feedback"),D.setAttribute("aria-hidden","true"),D.innerHTML=`
    <path class="hover-leader" />
    <circle class="hover-dot" r="2" />
    <rect class="hover-label-background" height="23" rx="5" />
    <text class="hover-label"></text>
  `;const X=D.querySelector(".hover-leader"),G=D.querySelector(".hover-dot"),J=D.querySelector(".hover-label-background"),et=D.querySelector(".hover-label");i.append(D,g);let nt=0,pt=f,wt=!0;function Q(){a&&O.setAttribute("aria-hidden",String(pt||!wt))}return Q(),{setIntro(q,K=!1){const ht=Vl(q);if(!(ht===nt&&!K)){S.classList.toggle("is-seeking",K);for(const[vt,it]of h.entries()){const xt=vt<ht;it.classList.toggle("is-visible",xt),it.setAttribute("aria-hidden",String(!xt))}nt=ht}},setWaiting(q){pt=q,i.classList.toggle("is-waiting",q),x.setAttribute("aria-hidden",String(!q)),x.inert=!q,_.inert=q,Q()},setMinimal(q){wt=q,i.classList.toggle("is-minimal",q),S.setAttribute("aria-hidden",String(q)),b.setAttribute("aria-pressed",String(!q)),b.title=q?"查看 noel.js 代码":"收起代码",Q()},setMusic(q){T.setAttribute("aria-pressed",String(q)),T.title=q?"关闭音乐":"开启音乐"},hitsGuide(q,K){return y.classList.contains("is-visible")?[L,A].some(ht=>{const vt=ht.getBoundingClientRect();return q>=vt.left-5&&q<=vt.right+5&&K>=vt.top-5&&K<=vt.bottom+5}):!1},setStar(q){if(y.classList.toggle("is-visible",q.visible),y.disabled===q.available&&(y.disabled=!q.available),q.available){const K=Math.max(12,(q.width||window.innerWidth)-148),ht=Math.max(64,(q.height||window.innerHeight)-64),vt=Math.min(Math.max(12,q.x+24),K),it=Math.min(Math.max(64,q.y-38),ht);y.style.transform=`translate(${vt}px, ${it}px)`}},setBurstWish(q){const K=!!(q&&E.querySelector(".burst-wish-main").textContent);E.classList.toggle("is-visible",K),E.setAttribute("aria-hidden",String(!K))},setBurstWishText(q){d(E,q)},setInteractionHint(q){R.classList.toggle("is-visible",!!q)},setHover(q,K,ht){if(D.classList.toggle("is-visible",!!q),!q)return;const{x:vt,y:it,color:xt,text:Vt,side:Ct}=q,P=Vt.length*7+16,Rt=Ct!=="left"&&vt+P+52<=K,Ft=vt+(Rt?39:-39),Bt=Math.min(ht-16,Math.max(16,it-23)),Mt=Rt?Ft:Ft-P;D.style.color=xt,X.setAttribute("d",`M${vt} ${it} Q${vt+(Rt?11:-11)} ${Bt} ${Ft} ${Bt}`),G.setAttribute("cx",vt),G.setAttribute("cy",it),J.setAttribute("x",Mt),J.setAttribute("y",Bt-11.5),J.setAttribute("width",P),et.setAttribute("x",Mt+8),et.setAttribute("y",Bt),et.textContent=Vt}}}const cn=Math.PI*2,qr=-2.65,Zr=5.4,nn=3.16,De=Object.freeze({silver:0,gold:1,blue:2,ruby:3,copper:4,star:5,ring:6,ground:7});function os(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296)}const jr=i=>2.85*(1-i)**.88+.045,Kr=i=>qr+i*Zr,Qm=(i,t)=>{const e=Math.min(1,Math.max(0,(i/(t-1)-.78)/.22)),n=[1.14,.92,.72][i%3];return n+(1-n)*e*.7},zs=i=>{const t=.5+.5*Math.cos(i*5*cn),e=Math.min(1,Math.max(0,(i-.78)/.22));return(.74+.36*t)*(1-e*.65)+e*.65},nl=Array.from({length:15},(i,t)=>{const e=t/15,n=Math.round(18-e*12),r=Qm(t,15),s=t%3===0?-.07:t%3===2?.06:0;return{level:e,skirt:r,branches:Array.from({length:n},(a,o)=>({angle:o/n*cn+t*2.39996,length:jr(e)*r*(.8+.16*Math.sin(o*7.27+t*3.05)),dip:.12+.11*(.5+.5*Math.cos(o*3.31+t))+(t%3===0?.06:0),lift:.1*Math.sin(o*2.91+t*4.14)+s}))}});function Ym(i,t,e,n){const r=t.length*e,s=Kr(i.level)+.33*(1-e)+.15*Math.sin(e*Math.PI)-t.dip*e**3+t.lift*e,a=n+.07*t.length*Math.sin(e*3.1),o=Math.cos(t.angle),l=Math.sin(t.angle);return[o*r-l*a,s,l*r+o*a]}function Xl(i={}){const t=i.silver??[.79,.96,1.19],e=i.gold??[1.25,.79,.35],n=i.blueCore??[.6,1.43,2.75],r=i.blueHalo??[.065,.39,.99],s=i.ruby??[1.46,.14,.18],a=i.ornamentAlt??[1.52,.86,.16],o=i.copper??[1,.38,.15],l=i.star??[1.38,1.01,.52],c=i.snowColor??[.92,.96,1],f=i.needleScale??1,u=i.crownTop??i.innerNeedles,d=(A,E)=>u?t[A]+(u[A]-t[A])*E:t[A],p=os(124199),g=[],S=[],m=[],h=[],T=(A,E)=>A+(E-A)*p(),b=(A,E,R,x,_)=>{g.push(...E),S.push(...R),m.push(A,x,_,p())};for(let A=0;A<23600;A++){const E=nl[Math.floor(p()**1.28*nl.length)],R=E.branches[Math.floor(p()*E.branches.length)],x=.28+Math.floor(T(0,8))/11,_=p()**.68,C=p()<.5?-1:1,O=p()<.22,I=O?.24+p()**.72*.8:Math.min(1.05,x+(1-x)*_*.64),z=O?0:C*(1-x*.72)*R.length*_*.32,k=T(-.085,.085)*(.48+.52*(1-E.level)),D=Ym(E,R,I,z+k),X=T(-.09,.09)*(1-.38*I)-_*.04;D[1]+=X;const G=Math.min(1,Math.max(0,(D[1]-qr)/Zr)),J=.24+.92*I**1.25,et=Math.min(1,Math.max(0,(E.skirt-.72)/.42)),nt=.46+.8*et**1.15,pt=.66+.54*Math.min(1,Math.max(0,(X+.08)/.16)),wt=Math.max(0,(I-.62)/.42)*Math.max(.24,et),Q=Math.max(0,(G-.62)/.38)**1.4,ot=G<.14?.8+.2*(G/.14):1,q=p(),K=(.16+.35*q**2.4+(q>.974?.74:0))*J*nt*pt*ot+Q*.09+wt*.12,ht=T(.68,1),vt=Math.min(.42,wt*(.22+.24*q)),it=Math.min(.34,Q*(.2+.16*I)),xt=i.crownTop?G:i.innerNeedles?(1-I)**2:0,Vt=d(0,xt)*ht*(1-vt-it)+c[0]*1.16*vt+l[0]*.9*it,Ct=d(1,xt)*(.94+.08*ht)*(1-vt-it)+c[1]*1.16*vt+l[1]*.9*it,P=d(2,xt)*(1-vt-it)+c[2]*1.18*vt+l[2]*.9*it;b(De.silver,D,[K*Vt,K*Ct,K*P],(T(.95,2.02)+q**4*1.05+wt*.18)*f,(D[1]-qr+.42)/(Zr+.48))}for(let A=0;A<2600;A++){const E=p()**1.22*.92,R=T(0,cn),x=jr(E)*zs(E),_=x*(.12+p()**.8*.54),C=Kr(E)+T(-.14,.16),O=1-_/(x+.01),z=p()<.14+.14*O?e:i.innerNeedles??t,k=p()<.065?.38:0,D=.45+.55*(.5+.5*Math.cos(E*5*cn)),X=(T(.035,.095)+O*.03)*D+k;b(De.silver,[Math.cos(R)*_,C,Math.sin(R)*_],[X*z[0],X*z[1],X*z[2]],T(1.02,2.05),(C-qr+.42)/(Zr+.48))}for(let A=0;A<3200;A++){const E=(A+p())/3200,R=A%2===0?1:-1,x=.032+E*.9,_=E*cn*4.35+.72,C=Math.sin(_*3)**2,O=jr(x)*(.91+.06*zs(x)),I=.036*(1-x*.45)*C,z=.125*(1-x*.5)*C,k=Math.sin(_*6),D=O+I+.04*R*Math.cos(_*6)+T(-.03,.03),X=Kr(x)-.03-z+R*.038*k+T(-.028,.028),G=(1-C)*.22,J=T(.32,.78)+G+(p()<.1?.68:0),et=T(.88,1.12);b(De.gold,[Math.cos(_)*D,X,Math.sin(_)*D],[J*e[0],J*e[1]*et,J*e[2]*et],T(1.28,2.5),E)}function y(A,E,R,x,_,C,O=!1){const I=x+_*((A+T(.18,.82))/E),z=A*2.39996+R+T(-.13,.13),k=O?Math.max(.9,zs(I)*.96):1,D=jr(I)*C*k*T(.92,1.04);return[Math.cos(z)*D,Kr(I)+T(-.1,.1),Math.sin(z)*D]}for(let A=0;A<96;A++){const E=A%2===1,R=y(A,96,.3,.03,.89,E?.98:.68,E),x=p();h.push({point:R,label:"blue.light()",color:"#8ed9ff",order:x,kind:De.blue});const _=[n[0]*.56+e[0]*.32,n[1]*.56+e[1]*.32,n[2]*.56+e[2]*.32],C=[n[0]*1.1,n[1]*1.1,n[2]*1.1],O=[r[0]*.72+e[0]*.16,r[1]*.72+e[1]*.16,r[2]*.72+e[2]*.16];for(let I=0;I<6;I++){const z=E?.04:.062,k=R.map(G=>G+(I===0?0:T(-z,z))),D=I===0?E?C:_:E?r:O,X=I===0?E?T(3.95,5.15):T(2.65,3.35):E?T(1.05,1.95):T(1.65,2.75);b(De.blue,k,D,X*(i.bulbScale??1),x)}}for(let A=0;A<36;A++){const E=y(A,36,2.3,.05,.82,.98,!0),R=T(.088,.13)*(1-A/115)*(i.ornamentScale??1),x=p(),_=A%2===1,C=_?a:s;h.push({point:E,label:"ruby.hang()",color:_?"#c8e8ff":"#ffa2ba",order:x,kind:De.ruby});const O=Math.atan2(E[2],E[0]);for(let I=0;I<6;I++){const z=I/6*cn,k=R*.28;b(De.ruby,[E[0]+Math.cos(z)*k,E[1]+R*1.05+T(-.01,.01),E[2]+Math.sin(z)*k],[e[0]*1.04,e[1]*1.04,e[2]*1.04],T(1.12,1.65),x)}for(let I=0;I<48;I++){const z=T(-1,1),k=T(0,cn),D=Math.sqrt(1-z*z),X=Math.cos(k)*D,G=Math.sin(k)*D,J=.56*Math.cos(k-O)*D+.52*z+.25,et=(.28+.92*Math.min(1,Math.max(0,(J+.65)/1.65))**1.35)*T(.86,1.06),nt=Math.max(0,.68*z+.72*Math.cos(k-O)*D)**5.2,pt=Math.max(0,-z)*.14;b(De.ruby,[E[0]+R*X,E[1]+R*z,E[2]+R*G],[C[0]*et+nt*1.02+e[0]*pt,C[1]*et+nt*.94+e[1]*pt,C[2]*et+nt*.98+e[2]*pt],T(1.08,1.92)+nt*.58,x)}}for(let A=0;A<900;A++){const E=p(),R=T(0,cn),x=T(.05,.22)*(1+(1-E)**5*.98),_=T(.18,.68);b(De.copper,[Math.cos(R)*x,-3.43+E*1.15,Math.sin(R)*x],[_*o[0],_*o[1],_*o[2]],T(.95,2.05),E)}const L=Array.from({length:10},(A,E)=>{const R=Math.PI/2+E*Math.PI/5,x=E%2===0?.48:.208;return[Math.cos(R)*x,Math.sin(R)*x]});for(let A=0;A<640;A++){const E=A%10,R=L[E],x=L[(E+1)%10],_=p(),C=Math.floor(A/10)%2===0?1:-1,O=A>=495,I=O?T(.13,.82)**1.5:1,z=(R[0]+(x[0]-R[0])*_)*I+T(-.015,.015),k=(R[1]+(x[1]-R[1])*_)*I+T(-.015,.015),D=C*(.055+(1-I)*.047)+T(-.026,.026),X=O?T(.24,.74):T(.48,1.34);b(De.star,[z,nn+k,D],[X*l[0],X*l[1],X*l[2]],T(1.4,2.8),(k+.44)/.94)}for(let A=0;A<360;A++){const E=A%2,R=T(0,cn);b(De.ring,[Math.cos(R),T(-.025,.025),Math.sin(R)],E?[.5,.78,1.04]:[1.18,.92,.58],T(1.05,2.35),E)}for(let A=0;A<1650;A++){const R=p()<.28?p()**.85*1.45:p()**.72*4.35,x=T(0,cn),_=Math.max(.08,1-R/4.75),C=T(.06,.28)*_,I=p()<.16?e:t;b(De.ground,[Math.cos(x)*R,-3.45+T(-.038,.038),Math.sin(x)*R],[C*I[0]*.82,C*I[1]*.88,C*I[2]*1.05],T(.9,1.95),p())}return{positions:new Float32Array(g),colors:new Float32Array(S),details:new Float32Array(m),anchors:h,count:g.length/3}}function qm(i,t){const e=i.getContext("2d");if(!e)return;const n=Xl(t),r=os(2412),s=122,a=492,o=d=>"rgb("+d.map(p=>Math.round(Math.min(1,p)*255)).join(",")+")";e.translate(500,a),e.globalCompositeOperation="lighter";function l(d,p,g,S,m){const h=e.createRadialGradient(d,p,0,d,p,g);h.addColorStop(0,o(S)),h.addColorStop(1,"transparent"),e.fillStyle=h,e.globalAlpha=m,e.fillRect(d-g,p-g,g*2,g*2)}l(0,0,500,t.silver,.065),l(0,-nn*s,104,t.star,.46),e.fillStyle="#ddeeff";for(let d=0;d<530;d++){e.globalAlpha=.08+r()*.58;const p=1+r()*2;e.fillRect(r()*980-490,r()*940-470,p,p)}const{positions:c,colors:f,details:u}=n;for(let d=0;d<n.count;d++){const p=u[4*d];if(p===De.ring)continue;const g=c[3*d+2],S=c[3*d]*s,m=-c[3*d+1]*s+g*8,h=u[4*d+1]*1.18,T=[f[3*d],f[3*d+1],f[3*d+2]];p===De.blue&&h>3.5&&g>0&&l(S,m,19,T,.5),e.fillStyle=o(T),e.globalAlpha=g<-.1?.18:.82,e.fillRect(S-h/2,m-h/2,h,h)}i.hidden=!1}function Zm(i,t,e){i.className="static-card",i.style.setProperty("--gate-accent",t.theme.gateAccent),i.innerHTML=`
    <article>
      <p class="card-to"></p>
      <h1></h1>
      <canvas width="1000" height="1000" hidden aria-label="圣诞树"></canvas>
      <p class="card-wish"></p>
      <footer></footer>
      <button type="button" class="card-music" aria-label="背景音乐"></button>
    </article>`;const n=a=>i.querySelector(a);n(".card-to").textContent=t.recipient?"To："+t.recipient:"",ir(n("h1"),t.gateHeadline),ir(n(".card-wish"),t.burstWish||"Merry Christmas"),n("footer").textContent=t.signature;const r=n(".card-music");function s(a){r.textContent=a?"暂停音乐":"播放音乐",r.setAttribute("aria-pressed",String(a))}r.addEventListener("click",async()=>{await e.toggle(),s(e.playing)}),s(e.playing);try{qm(n("canvas"),t.theme)}catch(a){console.warn("Static tree unavailable, keeping text greeting.",a)}return s}function jm(i){const t={};let e=null,n;return document.addEventListener("visibilitychange",()=>{e=null},{signal:i}),{sample(r,s){if(!document.hidden&&e!==null&&n===s&&r>e){const a=r-e,o=t[s]??(t[s]={frames:0,durationMs:0,over50ms:0});o.frames++,o.durationMs+=a,a>50&&o.over50ms++}n=s,e=document.hidden?null:r},snapshot(){return Object.fromEntries(Object.entries(t).map(([r,s])=>[r,{...s,fps:Math.round(1e3*s.frames/s.durationMs)}]))}}}const Km=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,$m=`
  uniform float uTime;
  uniform float uIntro;
  uniform float uGate;
  uniform float uAspect;
  uniform float uYaw;
  uniform float uPanorama;
  uniform float uRidgeBlend;
  uniform float uSnowBlend;
  uniform float uFoot;
  uniform vec3 uIce;
  uniform vec3 uValley;
  uniform vec2 uSize;
  uniform vec3 uAuroraLower;
  uniform vec3 uAuroraMiddle;
  uniform vec3 uAuroraUpper;
  #ifdef RIDGE_MIST
    uniform vec3 uRidgeMist;
  #endif
  uniform vec4 uUserMeteors[6];
  varying vec2 vUv;

  float hash(vec2 point) {
    vec3 p = fract(vec3(point.xyx) * 0.1031);
    p += dot(p, p.yzx + 33.33);
    return fract((p.x + p.y) * p.z);
  }

  float noise(vec2 p) {
    vec2 cell = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(cell), hash(cell + vec2(1, 0)), f.x),
               mix(hash(cell + vec2(0, 1)), hash(cell + 1.0), f.x), f.y);
  }

  float fbm(vec2 p) {
    return 0.58 * noise(p) + 0.29 * noise(p * 2.1 + 7.2) +
      0.13 * noise(p * 4.6 - 3.2);
  }

  vec3 stars(vec2 uv, float scale, float cutoff, float salt) {
    vec2 p = vec2(uv.x + uYaw * 0.042, uv.y) * vec2(uAspect, 1.0) * scale;
    vec2 cell = floor(p);
    float seed = hash(cell + salt);
    vec2 center = vec2(hash(cell + salt + 4.6), hash(cell + salt + 11.7)) * 0.76 + 0.12;
    vec2 delta = fract(p) - center;
    float distanceToStar = length(delta);
    float brightness = step(cutoff, seed) * (0.70 + 0.30 * sin(uTime * (0.36 + seed) + seed * 226.0));
    float radius = mix(0.034, 0.079, hash(cell + salt + 7.2));
    float core = exp(-distanceToStar * distanceToStar / (radius * radius));
    float flare = exp(-min(abs(delta.x), abs(delta.y)) * 86.0) *
      (1.0 - smoothstep(radius, radius * 3.6, distanceToStar)) * step(0.973, seed);
    vec3 tint = mix(vec3(0.25, 0.46, 0.79), vec3(0.92, 0.79, 0.61), hash(cell + salt + 6.2));
    return tint * (core + flare * 0.34) * brightness;
  }

  vec3 meteor(vec2 uv, float time) {
    float cycle = floor(time / 11.5);
    float local = fract(time / 11.5);
    if (local > 0.12) return vec3(0.0);
    float progress = local / 0.12;
    float s1 = hash(vec2(cycle, 13.7));
    float s2 = hash(vec2(cycle, 47.3));
    float side = s1 > 0.5 ? 1.0 : -1.0;
    vec2 origin = vec2(mix(0.18, 0.82, s1), mix(0.66, 0.90, s2));
    vec2 dir = normalize(vec2(side * 0.88, -0.46));
    float travel = 0.24;
    vec2 head = origin + dir * (progress * travel);
    vec2 tail = origin + dir * max(0.0, (progress - 0.34) * travel);

    vec2 p = vec2((uv.x - head.x) * uAspect, uv.y - head.y);
    vec2 seg = vec2((tail.x - head.x) * uAspect, tail.y - head.y);
    float segLen = max(0.0001, length(seg));
    float t = clamp(dot(p, seg) / (segLen * segLen), 0.0, 1.0);
    float dist = length(p - seg * t);

    float thickness = mix(0.0022, 0.0005, t);
    float line = exp(-dist * dist / (thickness * thickness));
    float headGlow = exp(-dot(p, p) / 0.000018);
    float fade = sin(progress * 3.1415926) * pow(1.0 - t, 1.9);
    float skyMask = smoothstep(0.36, 0.58, uv.y);
    return vec3(0.76, 0.88, 1.0) * (line * 0.55 + headGlow * 0.85) * fade * skyMask;
  }

  vec3 userMeteors(vec2 uv, float time) {
    vec3 acc = vec3(0.0);
    float skyMask = smoothstep(0.10, 0.24, uv.y);
    for (int i = 0; i < 6; i++) {
      vec4 m = uUserMeteors[i];
      float elapsed = time - m.z;
      if (m.z < -1.0 || elapsed < 0.0 || elapsed > 1.425) continue;
      float progress = elapsed / 1.425;
      float side = m.w >= 0.0 ? 1.0 : -1.0;
      float slopeVar = fract(abs(m.w) * 13.7);
      vec2 dir = normalize(vec2(side * mix(0.78, 0.94, slopeVar), -mix(0.36, 0.56, slopeVar)));
      float travel = 0.38;
      vec2 origin = m.xy;
      vec2 head = origin + dir * (progress * travel);
      vec2 tail = origin + dir * max(0.0, (progress - 0.58) * travel);

      vec2 p = vec2((uv.x - head.x) * uAspect, uv.y - head.y);
      vec2 seg = vec2((tail.x - head.x) * uAspect, tail.y - head.y);
      float segLen = max(0.0001, length(seg));
      float t = clamp(dot(p, seg) / (segLen * segLen), 0.0, 1.0);
      float dist = length(p - seg * t);

      float thickness = mix(0.0034, 0.0007, t);
      float line = exp(-dist * dist / (thickness * thickness));
      float haloLine = exp(-dist * dist / ((thickness * 2.8) * (thickness * 2.8))) * 0.38;
      float headGlow = exp(-dot(p, p) / 0.000055) * 1.65 + exp(-dot(p, p) / 0.00024) * 0.45;
      float fade = smoothstep(0.0, 0.14, progress) * (1.0 - smoothstep(0.68, 1.0, progress)) * pow(1.0 - t, 1.25);

      vec2 tapDelta = vec2((uv.x - origin.x) * uAspect, uv.y - origin.y);
      float tapSpark = exp(-dot(tapDelta, tapDelta) / 0.00012) * exp(-elapsed * 7.0) * 1.15;
      vec3 meteorColor = mix(vec3(0.86, 0.94, 1.0), vec3(1.0, 0.93, 0.78), 0.35);
      acc += meteorColor * ((line * 1.45 + haloLine + headGlow) * fade + tapSpark) * skyMask;
    }
    return acc;
  }

  vec3 curtain(vec2 uv, float drift, float offset, float height, float slope) {
    float x = uv.x;
    float sx = x + uYaw * 0.085;
    float ripple = fbm(vec2(sx * 3.8 + offset, drift));
    float arch = 0.042 * (1.0 - smoothstep(0.0, 0.46, abs(x - 0.50)));
    float foot = height + arch + slope * (x - 0.5) +
      0.075 * sin(sx * 7.6 + offset + drift) + 0.036 * sin(sx * 14.8 - drift * 1.15 + offset) +
      0.10 * (ripple - 0.5);
    float y = uv.y - foot;
    float shear = sx - y * (0.21 + 0.32 * sin(sx * 4.8 + offset));
    float silk = fbm(vec2(shear * 29.0 + offset, y * 2.5 - drift * 0.8));
    float threads = noise(vec2(shear * 148.0 + offset - drift * 0.55, y * 2.8));
    float shimmer = 0.46 + 0.72 * silk + 0.20 * threads;
    float veil = exp(-max(y, 0.0) * (8.2 + (1.0 - silk) * 6.0)) * smoothstep(-0.06, 0.055, y);
    float hem = exp(-abs(y - 0.018) * 28.0) * 0.15;
    float fold = 0.38 + 0.62 * fbm(vec2(sx * 4.6 + offset, 9.4 + drift * 0.9));
    vec3 lower = uAuroraLower;
    vec3 middle = uAuroraMiddle;
    vec3 upper = uAuroraUpper;
    vec3 tint = mix(lower, middle, smoothstep(0.0, 0.16, y));
    tint = mix(tint, upper, smoothstep(0.08, 0.31, y) * (0.40 + 0.60 * ripple));
    return tint * (veil + hem) * shimmer * fold;
  }

  float terrain(float x, float seed) {
    float rough = abs(2.0 * noise(vec2(x * 4.7, seed)) - 1.0);
    return 0.59 * noise(vec2(x * 2.4, seed + 1.8)) + 0.28 * (1.0 - rough) +
      0.10 * noise(vec2(x * 21.0, seed + 2.8)) + 0.03 * noise(vec2(x * 61.0, seed));
  }

  float horizonRidge(float x) {
    return 0.145 + 0.164 * terrain(x + uYaw * 0.14 + 0.9, 2.9) +
      0.047 * smoothstep(0.1, 0.9, abs(x));
  }

  float peak(float x, float range) {
    return max(0.0, 1.0 - abs(fract(x / 1.22 + 0.5) - 0.5) * 1.22 / range);
  }

  vec3 mountains(vec3 col, vec2 uv, float wideX, float horizon, float mist, float skyglow) {
    // The upper sky is always above the peaks, mist and sunset glow.
    if (uv.y > 0.80) return col;
    float x = uv.x - 0.5;
    // Reveal additional terrain across wide windows instead of stretching the peaks.
    float span = mix(1.0, clamp(uAspect, 1.0, 2.5), uPanorama);
    float landscapeX = x * span;
    float wings = smoothstep(0.06, 0.53, abs(landscapeX));
    float farX = landscapeX * 1.10 + uYaw * 0.19;
    float nearX = landscapeX * 1.38 + uYaw * 0.33;
    float lowX = landscapeX * 1.45 + uYaw * 0.44;

    // The slope follows the projected root without the distant ridge's height limits.
    // Skip all terrain noise under opaque foreground snow.
    float slopeAlpha = 0.0;
    vec3 slopeColor = vec3(0.0);
    if (uSnowBlend > 0.0 && uv.y < uFoot + 0.023) {
      float slope = uFoot + 0.014 - 0.115 * landscapeX * landscapeX + 0.010 * landscapeX
        + 0.009 * (noise(vec2(lowX * 4.8, 11.0)) - 0.5);
      float depth = slope - uv.y;
      slopeAlpha = smoothstep(-0.003, 0.002, depth) * uSnowBlend;
      if (slopeAlpha > 0.0) {
        float fade = smoothstep(0.18, 0.285, uv.y + 0.155 * uPanorama);
        float driftLight = exp(-max(0.0, depth) * 22.0) * mix(0.22, 1.0, fade);
        float frost = noise(vec2(lowX * 12.0, uv.y * 77.0)) - 0.5;
        float dust = noise(vec2(lowX, depth) * vec2(280.0, 485.0));
        float shine = (0.21 + frost * 0.10 + dust * 0.026 + 0.17 * exp(-depth * depth * 2900.0)) * driftLight;
        slopeColor = uIce * shine * (0.96 - 0.50 * wings) + uValley * 0.055;
        slopeColor += uIce * (0.20 * smoothstep(0.88, 1.0, dust)) * driftLight;
        if (slopeAlpha == 1.0) return slopeColor;
      }
    }

    // The desktop camera places the roots near 14% of the frame instead of 31%.
    float delta = clamp(uFoot, mix(0.295, 0.138, uPanorama), mix(0.41, 0.31, uPanorama)) - 0.31;
    // After the reveal only sunset still needs the original horizon.
    float farRidge = 0.0;
    float nearRidge = 0.0;
    float floorRidge = 0.0;
    #ifdef TWILIGHT
      float originalFar = horizonRidge(wideX);
      farRidge = originalFar;
    #endif
    if (uRidgeBlend < 1.0) {
      #ifndef TWILIGHT
        farRidge = horizonRidge(wideX);
      #endif
      nearRidge = 0.080 + 0.18 * terrain(wideX + uYaw * 0.24 + 1.7, 12.5) +
        0.09 * smoothstep(0.18, 0.83, abs(wideX));
      floorRidge = 0.054 + 0.13 * terrain(wideX + uYaw * 0.34 - 0.4, 20.9);
    }
    if (uRidgeBlend > 0.0) {
      float massif = 0.052 * peak(farX + 0.469, 0.149) + 0.066 * peak(farX - 0.435, 0.126)
        + 0.022 * peak(farX + 0.284, 0.092) + 0.027 * peak(farX - 0.528, 0.081) + 0.022 * peak(farX - 0.29, 0.086);
      massif *= mix(1.0, 0.46 + 1.06 * wings, uPanorama);
      float distantHeight = 0.343 + delta * 0.80 + mix(0.032, 0.067, uPanorama) * wings + massif
        + 0.069 * (terrain(farX + 0.19, 2.9) - 0.46)
        + 0.009 * (noise(vec2(farX * 53.0, 7.2)) - 0.5) + 0.0045 * (noise(vec2(farX * 149.0, 8.0)) - 0.5);
      if (uPanorama > 0.0) {
        // Vary the exposed shoulders without flattening the summits at distant zoom.
        float spurs = noise(vec2(farX * 9.0, 4.1)) - 0.5;
        float crags = noise(vec2(farX * 79.0, 2.1)) - 0.5;
        distantHeight += uPanorama * (0.066 * spurs + 0.015 * crags) * wings;
      }
      float nearHeight = 0.303 + delta * 0.84 + mix(0.041, 0.069, uPanorama) * wings
        + 0.072 * (terrain(nearX + 1.17, 12.5) - 0.48);
      float lowHeight = 0.277 + delta * 0.85 + mix(0.032, 0.051, uPanorama) * wings
        + 0.055 * (terrain(lowX - 0.4, 20.9) - 0.42);
      // Compress the whole range toward the valley as the slope rises toward the greeting.
      float retreat = uPanorama * smoothstep(0.16, 0.31, uFoot);
      distantHeight -= 0.40 * retreat * (distantHeight - 0.315);
      nearHeight -= 0.034 * retreat;
      farRidge = mix(farRidge, distantHeight, uRidgeBlend);
      nearRidge = mix(nearRidge, nearHeight, uRidgeBlend);
      floorRidge = mix(floorRidge, lowHeight, uRidgeBlend);
    }
    // Keep wide-screen haze broad instead of tracing each jagged peak into the sky.
    float hazeLine = mix(farRidge, 0.343 + delta * 0.80 + 0.078 * wings, 0.76 * uPanorama * uRidgeBlend);
    #ifdef RIDGE_MIST
      float height = uv.y - mix(0.24, hazeLine, 0.65);
      float falloff = 1.0 - smoothstep(0.0, 0.13 + 0.15 * mist, height);
      col += uRidgeMist * falloff * falloff * (0.10 + mist * mist) * skyglow;
    #endif
    #ifdef TWILIGHT
      float altitude = uv.y - mix(0.24, originalFar, 0.23) - uRidgeBlend * (0.115 + 0.52 * delta);
      float blush = exp(-abs(altitude) * 9.5);
      float dusk = 1.0 - smoothstep(0.0, 0.34, altitude);
      vec3 sunset = mix(vec3(0.040, 0.012, 0.080), vec3(0.215, 0.052, 0.018), blush);
      col += sunset * dusk * skyglow * (0.48 + 0.52 * mist);
    #endif
    float aa = 1.1 / uSize.y;
    float far = 1.0 - smoothstep(farRidge - aa, farRidge + aa, uv.y);
    float near = 1.0 - smoothstep(nearRidge - aa, nearRidge + aa, uv.y);
    float floorLayer = 1.0 - smoothstep(floorRidge - aa, floorRidge + aa, uv.y);
    vec3 distant = vec3(0.0048, 0.0116, 0.0220) * (0.54 + 0.46 * horizon);
    vec3 middle = vec3(0.0020, 0.0046, 0.0090);
    vec3 low = vec3(0.0009, 0.0021, 0.0042);
    if (uSnowBlend > 0.0 && uv.y < 0.62) {
      distant = mix(distant, uValley * (0.42 + 0.32 * mist), uSnowBlend);
      middle = mix(middle, uValley * vec3(0.29, 0.31, 0.35), uSnowBlend);
      low = mix(low, uValley * (0.09 + 0.095 * wings), uSnowBlend);
      if (uv.y < farRidge + aa && uv.y > floorRidge - aa) {
        float d = max(0.0, farRidge - uv.y);
        // Slightly wind-scoured snow, broken by the rock beneath.
        vec2 crag = vec2(farX, uv.y);
        float facets = noise(vec2(farX * 19.0, uv.y * 22.0));
        float facing = 2.0 * facets - 1.0;
        vec2 rock = vec2(farX * 76.0 + (uv.y - 0.37) * 62.0 * facing, uv.y * 40.0);
        float bend = noise(crag * vec2(62.0, 108.0)) - 0.5;
        float folds = fbm(rock + 1.65 * bend);
        float broken = noise(crag * vec2(272.0, 411.0) + 2.0 * bend);
        float mask = smoothstep(0.53, 0.86, folds + 0.37 * broken - d * 7.1);
        float cap = (1.0 - smoothstep(0.0, 0.050, d)) * (0.095 + 0.94 * mask);
        float rockLight = 0.4 + 0.6 * smoothstep(0.12, 0.63, facets);
        distant += uIce * cap * rockLight * uSnowBlend * (0.23 + 1.05 * wings);
        float fog = (1.0 - smoothstep(0.0, 0.035, abs(uv.y - nearRidge))) * (0.30 + 0.50 * mist);
        distant += 0.105 * uIce * fog * uSnowBlend;
        middle += uIce * uSnowBlend * 0.048 * (1.0 - smoothstep(0.0, 0.026, nearRidge - uv.y)) * (0.7 + folds);
      }
    }
    float air = (1.0 - smoothstep(0.0, 0.10, abs(uv.y - hazeLine))) * (0.5 + mist);
    col += uSnowBlend * uIce * 0.097 * air;
    float light = max(skyglow, uSnowBlend * 0.90);
    col = mix(col, distant, far * light);
    col = mix(col, middle, near * light);
    col = mix(col, low, floorLayer * light);
    return mix(col, slopeColor, slopeAlpha);
  }

  void main() {
    vec2 uv = vUv;
    vec2 wide = vec2((uv.x - 0.5) * min(uAspect, 2.2), uv.y);
    float distanceToHorizon = (uv.y - 0.26) * 3.7;
    float horizon = exp(-(distanceToHorizon * distanceToHorizon));
    vec3 col = vec3(0.00060, 0.00122, 0.00304) + vec3(0.0025, 0.0060, 0.014) * horizon * 0.66;
    float night = max(smoothstep(0.0, 1.05, uIntro), uGate * 0.86);
    float auroraPre = smoothstep(${Nt.aurora.toFixed(2)}, ${(Nt.aurora+2.2).toFixed(2)}, uIntro) * 0.56;
    float auroraClimax = smoothstep(13.70, ${Ri.toFixed(2)}, uIntro) * 0.44;
    float skyglow = max(auroraPre + auroraClimax, mix(0.14, 0.28, uGate));
    float starFade = smoothstep(0.14, 0.46, uv.y);
    col += (stars(uv, 63.0, 0.80, 12.5) * 0.21 +
            stars(uv, 31.0, 0.87, 43.2) * 0.29 +
            stars(uv, 103.0, 0.77, 23.1) * 0.065) * starFade * (0.13 + 0.87 * night);
    col += meteor(uv, uTime) * max(skyglow, uGate * 0.42);
    col += userMeteors(uv, uTime);

    float drift = uTime * 0.068;
    vec3 aurora = curtain(uv, drift, 1.7, 0.58, -0.09) * 0.42;
    aurora += curtain(uv, -drift * 0.67, 6.6, 0.68, -0.11) *
      vec3(0.72, 0.97, 1.29) * 0.30;
    aurora += curtain(uv, drift * 0.83, 12.1, 0.54, 0.10) *
      vec3(0.72, 0.85, 1.40) * 0.18;
    float portrait = 1.0 - smoothstep(0.55, 1.05, uAspect);
    float portraitBoost = mix(1.0, 1.08, portrait);
    float skyBalance = 0.78 + 0.22 * smoothstep(0.08, 0.48, abs(uv.x - 0.50));
    float mist = fbm(vec2((wide.x + uYaw * 0.11) * 2.6 + 2.0, uv.y * 3.0 - drift * 0.22));
    vec3 themeMist = mix(uAuroraMiddle, uAuroraLower, 0.45) * 0.14 * horizon * mist;
    col += (aurora * skyBalance * 1.06 * portraitBoost + themeMist) * skyglow;

    col = mountains(col, uv, wide.x, horizon, mist, skyglow);
    float vignette = 1.0 - 0.33 * smoothstep(0.13, 0.62, length((uv - 0.5) * vec2(1.0, 0.87)));
    gl_FragColor = vec4(col * vignette, 1.0);
  }
`;function Jm(i={}){const t=new Ll,e=new Wa,n=Array.from({length:6},()=>new pe(.5,.7,-10,1));let r=0,s=1;const a={uPanorama:{value:0},uRidgeBlend:{value:0},uSnowBlend:{value:0},uFoot:{value:.31},uIce:{value:new N(...i.ridgeIce??[.09,.159,.232])},uValley:{value:new N(...i.ridgeValley??[.009,.022,.049])},uTime:{value:0},uIntro:{value:0},uGate:{value:0},uAspect:{value:1},uYaw:{value:0},uSize:{value:new Dt(1,1)},uAuroraLower:{value:new N(...i.auroraLower??[.008,.238,.123])},uAuroraMiddle:{value:new N(...i.auroraMiddle??[.013,.119,.162])},uAuroraUpper:{value:new N(...i.auroraUpper??[.106,.055,.224])},uUserMeteors:{value:n}},o={};i.twilight&&(o.TWILIGHT=1),i.ridgeMist&&(o.RIDGE_MIST=1,a.uRidgeMist={value:new N(...i.ridgeMist)});const l=new de({defines:o,uniforms:a,vertexShader:Km,fragmentShader:$m,depthTest:!1,depthWrite:!1}),c=new si(2,2),f=new Ee(c,l);return f.frustumCulled=!1,t.add(f),{scene:t,camera:e,resize(u,d,p,g=!1){const S=u/d,m=g&&Math.min(u,d)<=540;s=m?1-zt.smoothstep(S,.73,1):1,a.uPanorama.value=m?0:zt.smoothstep(S,.73,1.05),a.uAspect.value=S,a.uSize.value.set(u*p,d*p)},spawnMeteor(u,d,p){const g=n[r];r=(r+1)%n.length;const S=u>.5?-1:1,m=(r*.37+d*1.13)%.85+.1;g.set(zt.clamp(u,.04,.96),zt.clamp(d,.18,.95),p,S*m)},update(u,d,p=0,g=0,S=.31){const m=s*zt.smoothstep(d,2.15,5.25);a.uRidgeBlend.value=m,a.uSnowBlend.value=m*zt.smoothstep(d,4.3,13.7),a.uFoot.value=zt.clamp(S,-.25,.54),a.uTime.value=u,a.uIntro.value=d,a.uGate.value=p,a.uYaw.value=g},dispose(){c.dispose(),l.dispose()}}}const Ti={width:185.5,baselineY:67.33,d:"M83.3 57.9L83.6 58.2Q72.1 68.2 66.5 68.2Q64.9 68.2 63.7 67.0Q62.5 65.8 62.5 63.8Q62.5 55.0 79.9 34.9Q97.2 14.8 114.6 1.6L114.5 1.3Q110.1 2.5 104.7 5.7Q99.4 8.9 91.9 15.6Q84.4 22.2 77.3 30.0Q70.2 37.8 59.7 50.2Q49.3 62.6 46.4 65.4Q43.5 68.2 41.8 68.2Q40.7 68.2 40.0 67.4Q39.4 66.5 39.4 65.4Q39.4 63.9 40.0 61.8Q40.7 59.8 43.6 55.0Q46.5 50.3 52.3 43.1Q58.1 35.8 66.7 26.5Q75.2 17.2 78.8 13.8Q82.5 10.4 93.2 1.6L93.1 1.4Q87.4 3.4 82.4 6.5Q77.4 9.6 70.6 15.6Q63.8 21.6 58.5 27.3Q53.1 33.0 46.0 41.8Q38.9 50.5 34.8 54.6Q30.8 58.8 26.0 62.1Q21.2 65.4 17.2 66.9Q13.3 68.3 9.4 68.3Q5.3 68.3 2.7 66.4Q0.0 64.5 0.0 61.6Q0.0 59.9 1.1 58.7Q2.3 57.5 3.8 57.5Q5.1 57.5 6.0 58.3Q6.8 59.2 6.8 60.3Q6.8 61.4 6.0 62.2Q5.1 63.0 3.9 63.0Q3.0 63.0 2.0 62.3Q1.8 63.1 1.8 63.6Q1.8 65.3 4.2 66.6Q6.6 67.9 9.8 67.9Q13.4 67.9 17.2 66.5Q21.0 65.1 26.0 61.6Q31.0 58.1 34.6 54.3Q38.3 50.5 44.9 42.6Q61.3 22.5 73.2 12.8Q85.2 3.1 95.3 0.3Q87.2 7.8 76.6 19.8Q66.0 31.9 55.2 45.8Q44.4 59.7 41.1 65.8Q41.0 66.0 40.9 66.4Q40.8 66.7 40.8 66.8Q40.8 67.8 41.9 67.8Q43.0 67.8 45.5 65.7Q48.0 63.6 54.7 55.7L67.8 40.2Q81.0 24.4 93.9 13.4Q106.8 2.4 117.1 0.0Q104.5 11.2 84.1 35.8Q63.8 60.3 63.8 65.3Q63.8 66.3 64.6 67.0Q65.4 67.7 66.5 67.7Q71.6 67.7 83.3 57.9ZM103.0 57.9L103.4 58.2Q97.5 63.4 92.7 65.8Q87.8 68.1 85.0 68.1Q81.0 68.1 81.0 64.0Q81.0 58.4 88.5 53.6Q96.0 48.7 100.3 48.7Q101.1 48.7 101.6 49.1Q102.2 49.5 102.2 50.2Q102.2 52.6 97.5 55.2Q92.7 57.9 87.0 58.5Q82.0 63.5 82.0 65.3Q82.0 66.2 82.8 67.0Q83.7 67.7 84.9 67.7Q87.4 67.7 92.1 65.5Q96.8 63.3 103.0 57.9ZM87.7 57.9Q89.2 57.9 92.9 56.6Q96.6 55.4 99.0 53.4Q101.5 51.4 101.5 50.0Q101.5 49.1 100.4 49.1Q99.2 49.1 97.6 49.9Q96.1 50.7 93.0 53.1Q89.8 55.5 87.7 57.9ZM103.3 58.2L103.0 57.9L110.4 51.8Q112.2 50.4 112.9 49.6Q111.3 48.7 111.3 47.1Q111.3 46.0 112.0 45.2Q112.8 44.5 113.6 44.5Q114.3 44.5 114.8 45.0Q115.3 45.5 115.3 46.3Q115.3 47.1 114.7 47.7Q114.2 48.2 113.4 48.2Q112.9 48.2 112.3 47.8Q112.2 48.0 112.2 48.1Q112.2 48.5 112.9 49.0Q113.6 49.4 114.9 49.4Q116.8 49.4 119.0 48.4L121.6 51.3Q120.7 53.1 117.8 55.8Q114.9 58.4 112.0 61.5Q109.1 64.5 108.7 65.0Q108.3 65.6 108.3 66.2Q108.3 67.5 109.9 67.5Q111.8 67.5 115.7 65.4Q119.6 63.2 125.6 57.9L126.0 58.2Q114.6 68.1 109.8 68.1Q108.4 68.1 107.6 67.2Q106.8 66.2 106.8 64.8Q106.8 62.9 108.0 61.1Q109.2 59.2 113.1 55.4Q117.1 51.5 118.6 49.6L118.4 49.3Q116.4 50.0 114.6 50.0Q114.1 50.0 113.6 49.8L103.3 58.2ZM126.0 58.2L125.6 57.9L133.1 51.8Q134.8 50.4 135.5 49.6Q134.0 48.7 134.0 47.1Q134.0 46.0 134.7 45.2Q135.4 44.5 136.3 44.5Q136.9 44.5 137.4 45.0Q137.9 45.5 137.9 46.3Q137.9 47.1 137.4 47.7Q136.9 48.2 136.1 48.2Q135.5 48.2 135.0 47.8Q134.9 48.0 134.9 48.1Q134.9 48.5 135.6 49.0Q136.3 49.4 137.6 49.4Q139.5 49.4 141.7 48.4L144.3 51.3Q143.4 53.1 140.5 55.8Q137.5 58.4 134.7 61.5Q131.8 64.5 131.4 65.0Q131.0 65.6 131.0 66.2Q131.0 67.5 132.6 67.5Q134.4 67.5 138.3 65.4Q142.2 63.2 148.3 57.9L148.6 58.2Q137.2 68.1 132.5 68.1Q131.1 68.1 130.2 67.2Q129.4 66.2 129.4 64.8Q129.4 62.9 130.6 61.1Q131.8 59.2 135.8 55.4Q139.8 51.5 141.3 49.6L141.1 49.3Q139.0 50.0 137.2 50.0Q136.8 50.0 136.2 49.8L126.0 58.2ZM148.6 58.2L148.3 57.9L152.9 54.0Q155.2 52.0 158.5 50.2Q161.7 48.3 163.6 48.3Q164.7 48.3 165.4 49.0Q166.1 49.8 166.1 50.8Q166.1 52.9 164.6 54.7Q163.1 56.6 156.3 62.6Q153.8 64.9 153.8 66.1Q153.8 67.3 155.2 67.3Q157.2 67.3 160.8 65.1Q164.4 62.8 173.4 54.6L178.1 50.4Q178.6 50.0 180.0 48.3L184.7 48.3L164.0 70.2Q174.2 67.5 185.2 57.9L185.5 58.2Q173.3 68.7 163.0 71.0L157.8 76.4Q153.3 81.1 147.1 85.7Q141.0 90.4 136.5 90.4Q133.6 90.4 133.6 88.3Q133.6 85.4 140.1 80.8Q146.6 76.2 158.0 72.6L177.8 51.8L177.6 51.6Q176.2 52.8 173.9 54.9L169.4 59.1Q167.7 60.6 163.8 63.5Q159.9 66.3 158.0 67.1Q156.2 67.9 154.8 67.9Q153.9 67.9 153.0 67.3Q152.1 66.6 152.1 65.3Q152.1 61.4 157.1 57.2Q162.1 53.0 163.2 51.7Q164.4 50.4 164.4 49.7Q164.4 48.8 163.2 48.8Q162.0 48.8 159.1 50.4Q156.2 52.0 152.2 55.3L148.6 58.2ZM157.0 73.8Q148.8 75.7 141.5 80.6Q134.2 85.5 134.2 88.4Q134.2 89.8 136.5 89.8Q139.8 89.8 142.9 87.7Q146.1 85.6 152.9 78.3L157.0 73.8Z"},$i={width:267.05,baselineY:67.72,d:"M27.9 34.8L20.9 41.9Q9.7 53.3 9.7 60.2Q9.7 63.2 12.4 65.5Q15.1 67.9 20.5 67.9Q27.5 67.9 35.3 64.5Q43.1 61.0 47.2 56.8Q51.3 52.5 51.3 48.8Q51.3 46.4 49.2 45.0Q47.2 43.5 44.6 43.5Q38.0 43.5 29.0 48.8Q20.1 54.1 15.1 61.8L14.8 61.6Q19.5 54.1 28.6 48.7Q37.8 43.2 44.6 43.2Q47.8 43.2 49.8 44.8Q51.8 46.4 51.8 48.7Q51.8 56.0 40.9 62.2Q29.9 68.4 21.0 68.4Q14.5 68.4 11.4 65.6Q8.2 62.8 8.2 58.2Q8.2 55.2 9.2 52.1Q10.3 49.0 14.4 43.4Q18.5 37.8 21.7 35.2Q19.5 35.3 18.4 35.3Q9.5 35.3 4.8 31.4Q0.0 27.5 0.0 22.2Q0.0 12.8 9.8 6.4Q19.5 0.0 35.9 0.0Q38.7 0.0 42.1 0.2L42.0 0.7Q39.1 0.5 36.7 0.5Q19.0 0.5 10.0 8.3Q0.9 16.2 0.9 23.3Q0.9 27.4 5.4 31.2Q9.8 34.9 18.3 34.9Q19.5 34.9 22.0 34.8Q33.8 22.5 49.9 13.1Q66.1 3.8 76.8 3.8Q79.5 3.8 81.1 5.1Q82.8 6.4 82.8 8.2Q82.8 12.6 75.5 18.3Q68.3 23.9 54.5 28.8Q40.6 33.7 27.9 34.8ZM28.5 34.2Q41.7 33.1 55.3 28.0Q69.0 22.9 75.5 17.3Q81.9 11.7 81.9 8.0Q81.9 6.5 80.4 5.5Q79.0 4.4 76.7 4.4Q67.6 4.4 57.3 10.8Q46.9 17.3 36.2 27.2L28.5 34.2ZM52.9 58.6L52.5 58.3L57.2 54.4Q61.0 51.3 66.3 47.7Q71.5 44.0 71.6 43.9L85.1 30.2Q89.1 26.1 92.8 22.8Q96.6 19.6 100.3 17.3Q104.0 15.0 105.9 14.4Q107.9 13.8 109.0 13.8Q112.0 13.8 112.0 16.6Q112.0 20.4 103.6 27.2Q95.2 34.0 81.9 40.1Q76.3 42.7 75.5 43.5L70.3 49.3Q65.0 55.2 59.5 61.9L60.0 62.0Q65.3 56.9 71.3 52.7Q77.3 48.5 80.2 48.5Q83.3 48.5 83.3 51.6Q83.3 53.6 82.3 55.4Q81.4 57.2 78.1 60.0L75.2 62.5Q71.9 65.3 71.9 66.5Q71.9 67.8 73.4 67.8Q77.8 67.8 88.5 58.3L88.8 58.6L85.0 61.9Q82.0 64.3 78.7 66.3Q75.3 68.2 73.4 68.2Q72.2 68.2 71.4 67.2Q70.7 66.2 70.7 64.7Q70.7 62.9 71.8 61.5Q72.9 60.0 76.7 56.7Q80.5 53.5 81.3 52.5Q82.2 51.5 82.2 50.6Q82.2 49.9 81.6 49.4Q81.0 49.0 80.2 49.0Q79.2 49.0 76.8 50.0Q74.3 51.1 69.9 54.3Q65.5 57.4 61.2 61.5Q56.9 65.7 54.5 67.7L49.7 67.8L69.9 46.1L69.7 45.9Q65.2 48.4 52.9 58.6ZM111.2 16.5Q111.2 14.4 109.1 14.4Q106.2 14.4 101.7 17.5Q97.2 20.5 87.5 30.7Q77.7 40.8 77.7 41.3Q77.7 41.5 84.2 38.5Q88.0 36.7 91.8 34.5Q97.8 31.0 101.8 28.0Q105.8 24.8 108.4 21.8Q110.4 19.4 110.9 17.8Q111.2 17.1 111.2 16.5ZM88.8 58.6L88.4 58.3L95.9 52.2Q97.6 50.8 98.3 50.0Q96.8 49.1 96.8 47.5Q96.8 46.4 97.5 45.6Q98.2 44.9 99.1 44.9Q99.7 44.9 100.2 45.4Q100.7 45.9 100.7 46.7Q100.7 47.5 100.2 48.1Q99.7 48.6 98.9 48.6Q98.3 48.6 97.8 48.2Q97.7 48.4 97.7 48.5Q97.7 48.9 98.4 49.4Q99.1 49.8 100.4 49.8Q102.3 49.8 104.5 48.8L107.1 51.7Q106.2 53.5 103.2 56.2Q100.3 58.8 97.5 61.8Q94.6 64.8 94.2 65.4Q93.8 66.0 93.8 66.5Q93.8 67.9 95.4 67.9Q97.2 67.9 101.1 65.8Q105.0 63.6 111.1 58.3L111.4 58.6Q100.0 68.5 95.3 68.5Q93.9 68.5 93.0 67.5Q92.2 66.6 92.2 65.2Q92.2 63.3 93.4 61.5Q94.6 59.6 98.6 55.8Q102.5 51.9 104.1 50.0L103.9 49.7Q101.8 50.4 100.0 50.4Q99.6 50.4 99.0 50.2L88.8 58.6ZM135.4 39.1Q135.4 40.2 134.5 40.9Q133.6 41.6 132.7 41.6Q132.0 41.6 131.5 41.1Q131.0 40.6 131.0 39.9Q131.0 39.0 131.8 38.1Q132.7 37.3 133.7 37.3Q134.4 37.3 134.9 37.8Q135.4 38.4 135.4 39.1ZM111.4 58.6L111.1 58.3Q113.5 56.2 123.2 48.7L127.9 48.7L112.4 64.0Q111.5 64.8 111.2 65.7L111.2 66.1Q111.2 66.7 111.7 67.2Q112.2 67.7 112.9 67.7Q114.5 67.7 117.4 66.1Q120.2 64.5 127.3 58.3L127.7 58.6Q116.8 68.2 113.0 68.2Q111.8 68.2 111.0 67.4Q110.3 66.6 110.3 65.3Q110.3 63.4 111.5 61.3Q112.8 59.3 120.9 51.5L120.8 51.2L116.3 54.6L111.4 58.6ZM127.7 58.6L127.4 58.3L145.3 43.3L145.6 43.8Q143.5 45.5 142.9 46.3Q142.3 47.1 142.3 48.4Q142.3 49.4 142.7 51.5Q143.0 53.7 143.0 55.4Q143.0 59.0 140.5 62.0L144.9 58.3L145.2 58.6Q134.2 68.3 127.4 68.3Q125.8 68.3 124.5 67.4Q123.3 66.4 123.3 64.9Q123.3 63.8 124.1 63.0Q124.9 62.2 125.9 62.2Q126.5 62.2 127.0 62.6Q127.5 63.0 127.5 63.6Q127.5 64.5 126.8 65.1Q126.1 65.8 125.4 65.8Q125.1 65.8 124.6 65.6Q124.6 67.8 127.4 67.8Q131.2 67.8 136.1 62.2Q140.9 56.5 141.4 50.3Q141.6 48.3 142.1 46.7L127.7 58.6ZM145.2 58.6L144.9 58.3L158.3 47.3L164.0 42.8L159.6 42.8L159.8 42.4L164.7 42.4L173.0 33.7L177.1 33.6L169.2 42.4L176.2 42.4L176.0 42.8L168.7 42.8L151.8 60.8Q148.8 64.0 148.2 64.8Q147.6 65.7 147.6 66.4Q147.6 67.1 148.2 67.6Q148.8 68.2 149.5 68.2Q153.5 68.2 164.8 58.3L165.2 58.6Q153.4 68.8 149.4 68.8Q148.1 68.8 147.2 67.7Q146.3 66.6 146.3 65.2Q146.3 61.6 151.2 56.4L161.1 46.0L161.0 45.9L145.2 58.6ZM165.2 58.6L164.8 58.3L169.7 54.2Q177.1 48.2 180.1 48.2Q182.8 48.2 182.8 51.3Q182.8 54.0 178.6 58.6L178.8 58.8Q191.3 48.4 195.9 48.4Q197.4 48.4 198.2 49.3Q199.1 50.1 199.1 51.1Q199.1 54.0 194.5 58.9L194.6 59.0Q197.9 55.9 201.3 53.4Q204.8 51.0 207.2 49.9Q209.5 48.8 211.2 48.8Q214.4 48.8 214.4 51.6Q214.4 54.0 212.6 56.3Q210.8 58.6 204.6 63.6Q202.9 65.0 202.9 65.8Q202.9 67.6 205.1 67.6Q207.3 67.6 210.2 65.9Q213.0 64.2 219.8 58.3L220.1 58.6Q212.2 65.4 209.5 66.8Q206.8 68.1 205.1 68.1Q203.7 68.1 202.8 67.2Q201.8 66.2 201.8 64.9Q201.8 63.1 203.2 61.2Q204.6 59.3 208.9 55.9Q213.2 52.6 213.2 50.8Q213.2 49.5 211.3 49.5Q208.9 49.5 205.0 51.6Q201.0 53.8 196.0 58.4L190.1 63.9Q187.5 66.2 186.1 67.8L181.6 67.9L188.3 61.2Q193.7 55.9 195.5 53.7Q197.3 51.6 197.3 50.4Q197.3 49.9 196.8 49.5Q196.3 49.0 195.6 49.0Q193.4 49.0 188.7 52.0Q184.0 55.0 178.8 59.5L169.5 67.8L165.0 67.9L166.8 65.9L173.1 59.7Q178.1 54.8 179.7 52.9Q181.3 51.0 181.3 49.9Q181.3 48.8 180.0 48.8Q178.2 48.8 174.9 51.0Q171.6 53.3 165.2 58.6ZM244.8 48.7L249.2 48.7L235.5 63.0Q233.5 65.1 233.5 66.4Q233.5 67.2 234.0 67.7Q234.6 68.1 235.2 68.1Q236.3 68.1 238.9 66.3Q241.5 64.6 248.9 58.3L249.2 58.6Q241.4 65.3 238.8 66.9Q236.2 68.5 234.9 68.5Q233.8 68.5 233.1 67.6Q232.4 66.7 232.4 65.6Q232.4 63.5 234.4 60.4L234.2 60.3Q224.3 68.5 220.7 68.5Q219.2 68.5 218.3 67.2Q217.5 66.0 217.5 64.0Q217.5 58.4 225.3 53.6Q233.2 48.8 238.5 48.8Q241.3 48.8 241.3 51.1Q241.3 51.7 241.2 52.5L244.8 48.7ZM240.7 51.0Q240.7 49.3 238.4 49.3Q234.4 49.3 226.5 56.3Q218.7 63.4 218.7 66.2Q218.7 66.9 219.2 67.5Q219.8 68.0 220.8 68.0Q222.2 68.0 225.4 66.2Q228.7 64.4 233.4 60.3Q238.2 56.3 239.4 54.5Q240.7 52.6 240.7 51.0ZM249.2 58.6L248.8 58.3L266.8 43.3L267.0 43.8Q265.0 45.5 264.4 46.3Q263.8 47.1 263.8 48.4Q263.8 49.4 264.2 51.5Q264.5 53.7 264.5 55.4Q264.5 59.0 262.0 62.0L266.4 58.3L266.7 58.6Q255.7 68.3 248.9 68.3Q247.2 68.3 246.0 67.4Q244.8 66.4 244.8 64.9Q244.8 63.8 245.6 63.0Q246.3 62.2 247.4 62.2Q248.0 62.2 248.5 62.6Q248.9 63.0 248.9 63.6Q248.9 64.5 248.3 65.1Q247.6 65.8 246.9 65.8Q246.6 65.8 246.1 65.6Q246.1 67.8 248.8 67.8Q252.7 67.8 257.5 62.2Q262.4 56.5 262.9 50.3Q263.1 48.3 263.6 46.7L249.2 58.6Z"},We=720,t0=276,e0=445,n0=["#fff3cf","#ffdca0","#f8f2dd","#a4ddd9"];function Hr(i,t,e,n,r,s,a){i.save(),i.translate(n,r-t.baselineY*s),i.scale(s,s),i.lineJoin="round",i.lineCap="round",i.lineWidth=a/s,i.fill(e),i.stroke(e),i.restore()}function i0(i,t,e,n=""){const r=document.createElement("canvas");r.width=We,r.height=t;const s=r.getContext("2d",{willReadFrequently:!0});s.fillStyle="#fff",s.strokeStyle="#fff",s.lineCap="round",s.lineJoin="round";const a=new Path2D(Ti.d),o=new Path2D($i.d),l=n.trim(),c='"Kaiti SC", "STKaiti", "KaiTi", "Songti SC", "STSong", serif',f=S=>{s.font=`600 ${Math.max(1,Math.round(S))}px ${c}`,s.textBaseline="alphabetic"};if(i){const m=l?118:148,h=1.42,T=(Ti.width+$i.width)*h+36,b=(We-T)/2;if(Hr(s,Ti,a,b,m,h,1.45),Hr(s,$i,o,b+Ti.width*h+36,m,h,1.45),l){let y=62;const L=We-64;f(y);const A=s.measureText(l).width;A>L&&(y*=L/A,f(y));const E=s.measureText(l).width;s.fillStyle="#fff",s.fillText(l,(We-E)/2,m+96)}}else{const h=(We-Ti.width*1.88)/2;Hr(s,Ti,a,h,132,1.88,2);const T=(We-$i.width*1.94)/2;if(Hr(s,$i,o,T,256,1.94,2),l){let b=66;const y=We-64;f(b);const L=s.measureText(l).width;L>y&&(b*=y/L,f(b));const A=s.measureText(l).width;s.fillStyle="#fff",s.fillText(l,(We-A)/2,344)}s.lineWidth=2.6,s.beginPath(),s.moveTo(154,392),s.bezierCurveTo(276,398,468,374,550,387),s.bezierCurveTo(606,397,554,418,500,411),s.stroke()}const u=s.getImageData(0,0,We,t).data,d=os(231220),p=[],g=2;for(let S=1;S<=t-g;S+=g)for(let m=1;m<=We-g;m+=g){const h=m+Math.floor(d()*g),T=S+Math.floor(d()*g),b=u[4*(T*We+h)+3]/255;if(b<.16)continue;const y=d();p.push({x:h,y:T,alpha:b,phase:d()*Math.PI*2,size:(i?.44:.56)+y*(i?.72:.84),tint:Math.floor(d()**1.24*e),spark:y>(i?.98:.972),order:(h+d()*11+.046*T)/(We+25)})}return p.sort((S,m)=>S.order-m.order)}function r0(){const i=document.createElement("canvas");i.width=i.height=32;const t=i.getContext("2d"),e=t.createRadialGradient(16,16,0,16,16,16);return e.addColorStop(0,"#fffaf0"),e.addColorStop(.18,"rgba(255, 217, 161, 0.60)"),e.addColorStop(.48,"rgba(255, 194, 120, 0.17)"),e.addColorStop(1,"rgba(255, 194, 120, 0)"),t.fillStyle=e,t.fillRect(0,0,32,32),i}function s0(i,t={},e=""){var S;const n=(S=t.greetingPalette)!=null&&S.length?t.greetingPalette:n0,r=i.getContext("2d"),s=r0(),a=new Map;let o=[],l=1,c=1,f=1,u=0,d=0,p=-1,g=-1;return{resize(m,h,T,b){const y=b?t0:e0;a.has(b)||a.set(b,i0(b,y,n.length,e)),o=a.get(b),l=m,c=h,i.width=Math.round(m*T),i.height=Math.round(h*T),r.setTransform(T,0,0,T,0,0);const L=b?Math.min(m*.275,430):Math.min(m*.66,h*(h<720?.285:.33),296);f=L/We,u=b?m-L-Math.max(18,Math.min(m*.035,64)):(m-L)/2;const A=b?.48:h<780?.812+.023*Math.max(0,(h-640)/140):.835;d=h*A-y*f*.5,p=-1},render(m,h,T=!1){if(!T&&p>=0&&(m-p<1/42&&Math.abs(h-g)<.045||h<=Nt.greeting&&g<=Nt.greeting)||(p=m,g=h,r.clearRect(0,0,l,c),h<=Nt.greeting))return;const b=(h-Nt.greeting)/(en-Nt.greeting),y=Math.min(1.24,Math.max(.66,f*2.25));for(const L of o){const A=b-L.order;if(A<0)break;const E=Math.min(1,A*42),R=b<1?Math.exp(-A*66):0,x=.74+.26*Math.sin(m*2.55+L.phase),_=u+(L.x+Math.cos(L.phase)*R*7)*f,C=d+(L.y+Math.sin(L.phase)*R*9)*f,O=L.size*y*(1+R*.45);if(r.globalAlpha=Math.min(1,L.alpha*E*(.42+x*.48+R*.46)),r.fillStyle=n[L.tint],r.fillRect(_-O/2,C-O/2,O,O),L.spark||R>.48){const I=(5+4.8*x+7.2*R)*y;r.globalAlpha=E*(.16+.34*x+R*.26),r.drawImage(s,_-I/2,C-I/2,I,I)}}r.globalAlpha=1}}}const La=1080,a0=96,ks=La+a0,o0=`
  attribute vec4 aMeta; // x: speed, y: size, z: phase, w: seed (>= 2.0 marks rising fairy dust)
  uniform float uTime;
  uniform float uIntro;
  uniform float uGate;
  uniform float uDpr;
  uniform float uViewportAspect;
  uniform float uMotionScale;
  uniform vec3 uSnowColor;
  uniform vec3 uFairyColor;
  varying float vAlpha;
  varying float vBokeh;
  varying vec3 vColor;

  const float HEIGHT_SPAN = 12.0;
  const float BOTTOM_Y = -5.2;
  const float FAIRY_SPAN = 7.4;
  const float FAIRY_BOTTOM_Y = -3.6;

  void main() {
    float speed = aMeta.x * uMotionScale;
    float baseSize = aMeta.y;
    float phase = aMeta.z;
    float isFairy = step(1.5, aMeta.w);
    float seed = fract(aMeta.w);
    float isBokeh = mix(step(0.83, seed), 0.35, isFairy);

    float swayT = uTime * (0.35 + 0.35 * fract(seed * 17.3)) * uMotionScale + phase;
    float y;
    float x;
    float z;
    float activePresence;
    float edgeFade;
    float twinkle;
    float baseAlpha;

    if (isFairy > 0.5) {
      float rise = mod((position.y - FAIRY_BOTTOM_Y) + uTime * speed, FAIRY_SPAN);
      if (rise < 0.0) rise += FAIRY_SPAN;
      y = FAIRY_BOTTOM_Y + rise;
      float swirl = uTime * (0.12 + 0.10 * seed) * uMotionScale;
      float c = cos(swirl);
      float s = sin(swirl);
      x = position.x * c - position.z * s + sin(swayT) * 0.16;
      z = position.x * s + position.z * c + cos(swayT * 0.8) * 0.16;
      activePresence = smoothstep(3.6, 6.2, uIntro) * (1.0 - uGate);
      edgeFade = smoothstep(FAIRY_BOTTOM_Y, FAIRY_BOTTOM_Y + 1.0, y) *
        (1.0 - smoothstep(FAIRY_BOTTOM_Y + FAIRY_SPAN - 1.2, FAIRY_BOTTOM_Y + FAIRY_SPAN, y));
      twinkle = 0.42 + 0.58 * pow(0.5 + 0.5 * sin(uTime * (1.5 + 1.4 * seed) + phase), 1.6);
      baseAlpha = mix(0.24, 0.54, fract(seed * 29.3));
      vColor = uFairyColor;
    } else {
      float fall = mod((position.y - BOTTOM_Y) - uTime * speed, HEIGHT_SPAN);
      if (fall < 0.0) fall += HEIGHT_SPAN;
      y = BOTTOM_Y + fall;
      x = position.x + sin(swayT) * (0.28 + 0.35 * isBokeh) + cos(swayT * 0.57) * 0.14;
      z = position.z + cos(swayT * 0.71) * 0.22;
      float gatePresence = step(seed, 0.48);
      activePresence = mix(
        mix(0.35, 1.0, smoothstep(0.8, 4.5, uIntro)),
        gatePresence,
        uGate
      );
      edgeFade = smoothstep(BOTTOM_Y, BOTTOM_Y + 1.2, y) *
        (1.0 - smoothstep(BOTTOM_Y + HEIGHT_SPAN - 1.1, BOTTOM_Y + HEIGHT_SPAN, y));
      twinkle = 0.78 + 0.22 * sin(uTime * (1.0 + 1.6 * seed) + phase);
      baseAlpha = isBokeh > 0.5
        ? mix(0.16, 0.28, fract(seed * 31.7))
        : mix(0.28, 0.64, fract(seed * 23.1));
      vColor = uSnowColor * (isBokeh > 0.5 ? 0.76 : 0.84);
    }

    vAlpha = baseAlpha * edgeFade * twinkle * activePresence;
    vBokeh = isBokeh;

    if (vAlpha < 0.004) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = 1.0;
      return;
    }

    vec4 mv = modelViewMatrix * vec4(x, y, z, 1.0);
    if (-mv.z < 1.2) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = 1.0;
      return;
    }
    gl_Position = projectionMatrix * mv;
    float portraitLift = mix(1.0, 1.08, smoothstep(1.0, 0.5, uViewportAspect));
    float perspective = clamp(12.5 / max(1.4, -mv.z), 0.45, 1.75) * portraitLift;
    float maxPt = isFairy > 0.5 ? 4.8 * uDpr : (isBokeh > 0.5 ? 14.0 : 5.8) * uDpr;
    gl_PointSize = min(baseSize * uDpr * perspective, maxPt);
  }
`,l0=`
  varying float vAlpha;
  varying float vBokeh;
  varying vec3 vColor;

  void main() {
    vec2 p = gl_PointCoord * 2.0 - 1.0;
    float r = length(p);
    if (r > 1.0) discard;
    float soft = 1.0 - smoothstep(0.15, 1.0, r);
    float crisp = exp(-r * r * 3.8) * (1.0 - smoothstep(0.52, 1.0, r));
    float shape = mix(crisp, soft * soft * 0.88, vBokeh);
    gl_FragColor = vec4(vColor, shape * vAlpha);
  }
`;function c0(i,t={}){const e=os(20261225),n=new Float32Array(ks*3),r=new Float32Array(ks*4);for(let u=0;u<La;u++){const d=e(),p=d>=.83,g=(e()*2-1)*(p?9.5:11.5),S=-5.2+e()*12,m=p?2.4+e()*6.8:-7.5+e()*12;n[u*3]=g,n[u*3+1]=S,n[u*3+2]=m,r[u*4]=p?.34+e()*.28:.42+e()*.48,r[u*4+1]=p?3.8+e()*2.8:1.15+e()*1.65,r[u*4+2]=e()*Math.PI*2,r[u*4+3]=d}for(let u=La;u<ks;u++){const d=e(),p=e()*Math.PI*2,g=1.25+e()*2.55;n[u*3]=Math.cos(p)*g,n[u*3+1]=-3.6+e()*7.4,n[u*3+2]=Math.sin(p)*g,r[u*4]=.18+e()*.16,r[u*4+1]=1.35+e()*1.35,r[u*4+2]=e()*Math.PI*2,r[u*4+3]=2+d}const s=new Xe;s.setAttribute("position",new Le(n,3)),s.setAttribute("aMeta",new Le(r,4));const a=t.gold??[1.35,1,.52],o=t.snowColor??[.92,.96,1],l={uTime:{value:0},uIntro:{value:0},uGate:{value:1},uDpr:{value:1},uViewportAspect:{value:1},uMotionScale:{value:1},uSnowColor:{value:new N(...o)},uFairyColor:{value:new N(Math.min(1.05,a[0]*.62+o[0]*.18),Math.min(.95,a[1]*.62+o[1]*.18),Math.min(.85,a[2]*.62+o[2]*.18))}},c=new de({uniforms:l,vertexShader:o0,fragmentShader:l0,transparent:!0,blending:Fn,depthWrite:!1,depthTest:!1}),f=new Ra(s,c);return f.frustumCulled=!1,f.renderOrder=2,i.add(f),{resize(u,d){l.uDpr.value=u,l.uViewportAspect.value=d},setReducedMotion(u){l.uMotionScale.value=u?.22:1},update(u,d,p=0){l.uTime.value=u,l.uIntro.value=d,l.uGate.value=p},dispose(){i.remove(f),s.dispose(),c.dispose()}}}const Ql=`
  float trunkReveal(float height) {
    float start = ${Nt.copper.toFixed(2)} + 0.62 * height;
    return smoothstep(start, start + 0.42, uIntro);
  }
`,u0=`
  attribute vec3 aColor;
  attribute vec4 aDetail;
  uniform float uIntro;
  uniform float uTime;
  uniform float uGate;
  uniform float uLaunchWave;
  uniform float uDpr;
  uniform float uDesktopFill;
  uniform float uBurstTime;
  uniform float uBurstCenterY;
  uniform float uPulse;
  uniform float uStarYaw;
  uniform vec3 uTrunkTint;
  uniform float uRootLight;
  uniform float uTrail;
  uniform float uViewportAspect;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vMorph;
  varying float vShape;
  varying float vStarGlint;
  varying vec2 vDirection;

  const float TAU = 6.2831853;
  const float STAR_Y = ${nn};
  const float CROWN_BASE = -2.65;
  const float CROWN_HEIGHT = 5.4;

  ${Ql}

  mat2 rotate2(float angle) {
    float c = cos(angle);
    float s = sin(angle);
    return mat2(c, s, -s, c);
  }

  float reveal(float start, float spread, float order, float duration) {
    float at = start + spread * clamp(order, 0.0, 1.0);
    return smoothstep(at, at + duration, uIntro);
  }

  vec3 helixPosition(float p, float strandOffset, float spreadSeed) {
    float y = mix(-3.18, STAR_Y, p);
    float r = mix(2.78, 0.08, pow(p, 0.90));
    float angle = p * TAU * 3.2 + strandOffset - 0.65;
    float h1 = fract(sin(spreadSeed * 127.1 + 19.3) * 43758.5453);
    float h2 = fract(sin(spreadSeed * 269.5 + 47.1) * 43758.5453);
    float radialSpread = (h1 - 0.5) * mix(0.50, 0.13, p);
    float verticalSpread = (h2 - 0.5) * mix(0.32, 0.09, p);
    float px = cos(angle) * (r + radialSpread);
    float pz = sin(angle) * (r + radialSpread);
    return vec3(px, y + verticalSpread, pz);
  }

  float cascadeArrival(float p) {
    return 3.58 + 1.02 * (1.0 - clamp(p, 0.0, 1.0));
  }

  vec3 gateDiscPosition(float seed, float order, float kind) {
    float band = floor(clamp(order, 0.0, 0.999) * 8.0) / 8.0;
    float radialJitter = (fract(seed * 37.17) - 0.5) * 0.34;
    float radius = (mix(1.28, 6.25, band) + radialJitter) * mix(0.36, 1.0, uGate);
    float speed = 0.12 + 0.11 * (1.0 - band);
    float spiralTwist = band * 2.8;
    float angle = seed * TAU * 3.0 + band * 7.5 + spiralTwist - uTime * speed + (kind > 0.5 ? 1.2 : 0.0);
    float wave = 0.09 * sin(angle * 3.0 + band * 12.0 + uTime * 0.72);
    float bowl = mix(-2.25, -1.68, uGate) + 0.42 * pow(1.0 - band, 1.8);
    return vec3(cos(angle) * radius, bowl + wave + (fract(seed * 91.3) - 0.5) * 0.14, sin(angle) * radius);
  }

  vec3 tiltGalaxy(vec3 p) {
    // Primary tilted galactic plane (~33 deg pitch, -9 deg roll), aligned to uStarYaw.
    float cx = 0.8387;
    float sx = 0.5446;
    vec3 q = vec3(p.x, p.y * cx - p.z * sx, p.y * sx + p.z * cx);
    float cz = 0.9877;
    float sz = -0.1564;
    vec3 tilted = vec3(q.x * cz - q.y * sz, q.x * sz + q.y * cz, q.z);
    tilted.xz = rotate2(-uStarYaw) * tilted.xz;
    return tilted;
  }

  vec3 untiltGalaxy(vec3 w) {
    vec3 t = w;
    t.xz = rotate2(uStarYaw) * t.xz;
    float cz = 0.9877;
    float sz = -0.1564;
    vec3 q = vec3(t.x * cz + t.y * sz, -t.x * sz + t.y * cz, t.z);
    float cx = 0.8387;
    float sx = 0.5446;
    return vec3(q.x, q.y * cx + q.z * sx, -q.y * sx + q.z * cx);
  }

  vec3 tiltSecondary(vec3 p) {
    // Counter-rolled secondary fine orbital plane (~25 deg pitch, +13 deg roll) for 3D depth.
    float cx = 0.9063;
    float sx = 0.4226;
    vec3 q = vec3(p.x, p.y * cx - p.z * sx, p.y * sx + p.z * cx);
    float cz = 0.9744;
    float sz = 0.2250;
    vec3 tilted = vec3(q.x * cz - q.y * sz, q.x * sz + q.y * cz, q.z);
    tilted.xz = rotate2(-uStarYaw) * tilted.xz;
    return tilted;
  }

  vec3 untiltSecondary(vec3 w) {
    vec3 t = w;
    t.xz = rotate2(uStarYaw) * t.xz;
    float cz = 0.9744;
    float sz = 0.2250;
    vec3 q = vec3(t.x * cz + t.y * sz, -t.x * sz + t.y * cz, t.z);
    float cx = 0.9063;
    float sx = 0.4226;
    return vec3(q.x, q.y * cx + q.z * sx, -q.y * sx + q.z * cx);
  }

  float hash1(float n) {
    return fract(sin(n * 127.1 + 31.7) * 43758.5453123);
  }

  // burstMeta: x = radialU (0..1), y = current orbital angle, z = knot/sparkle weight, w = secondaryPlane (0 or 1)
  vec3 burstPosition(vec3 home, float elapsed, float kind, float order, float seed, out vec4 burstMeta) {
    burstMeta = vec4(0.0);
    float t = max(0.0, elapsed);
    vec3 center = vec3(0.0, uBurstCenterY, 0.0);

    // Topper star glides gracefully down to guard the wish text and rises back cleanly.
    if (kind > 4.5 && kind < 5.5) {
      float starOpen = smoothstep(0.35, 2.05, t);
      float starClose = 1.0 - smoothstep(8.45, ${ni.toFixed(2)} - 0.25, t);
      float starEnv = starOpen * starClose;
      vec3 starLocal = (home - vec3(0.0, STAR_Y, 0.0)) * mix(1.0, 0.72, starEnv);
      vec3 guardianCenter = vec3(0.0, uBurstCenterY + 1.62 + 0.05 * sin(t * 1.65), 0.0);
      return mix(vec3(0.0, STAR_Y, 0.0), guardianCenter, starEnv) + starLocal;
    }

    bool useSecondary = (kind > 0.5 && kind < 1.5 && seed > 0.68) || (kind > 1.5 && kind < 3.5 && seed > 0.70);
    vec3 hLocal = useSecondary ? untiltSecondary(home - center) : untiltGalaxy(home - center);
    float rHome = length(hLocal.xz);
    float aHome = rHome > 0.04 ? atan(hLocal.z, hLocal.x) : seed * TAU;
    float yHome = hLocal.y;

    float rTarget;
    float aTargetBase;
    float yTarget;
    float orbitSpeed;
    float formDelay;
    float radialU = 0.0;
    float knotWeight = 0.0;

    if (kind > 0.5 && kind < 1.5) {
      if (useSecondary) {
        // Fine counter-inclined outer champagne-gold intersecting orbit.
        rTarget = 4.38 + (fract(seed * 59.3) - 0.5) * 0.16;
        aTargetBase = order * TAU * 2.0 + 1.1;
        yTarget = (fract(seed * 89.1) - 0.5) * 0.05;
        orbitSpeed = 0.19;
        formDelay = 0.42 + fract(order * 1.5) * 0.55;
        radialU = 0.35;
      } else {
        // Primary luminous golden inner sanctuary ring.
        rTarget = 3.58 + (fract(seed * 41.9) - 0.5) * 0.22;
        aTargetBase = order * TAU * 2.0;
        yTarget = (fract(seed * 89.1) - 0.5) * 0.07;
        orbitSpeed = 0.24;
        formDelay = 0.28 + fract(order * 1.5) * 0.52;
        radialU = 0.08;
      }
    } else if (kind > 1.5 && kind < 3.5) {
      rTarget = useSecondary ? (4.42 + fract(seed * 23.1) * 1.65) : (4.25 + fract(seed * 23.1) * 2.65);
      aTargetBase = seed * TAU + order * TAU;
      yTarget = (fract(seed * 41.7) - 0.5) * (useSecondary ? 0.65 : 1.55);
      orbitSpeed = 0.15;
      formDelay = 0.50 + seed * 0.62;
      radialU = clamp((rTarget - 3.5) / 4.2, 0.0, 1.0);
    } else {
      float hA = hash1(seed * 13.7 + order * 5.1);
      float hB = hash1(seed * 37.3 + order * 11.3);
      float hC = hash1(seed * 71.1 + order * 19.7);
      float hD = hash1(seed * 113.7 + order * 29.3);
      float hE = hash1(seed * 53.7 + order * 41.9);
      float hF = hash1(seed * 97.3 + order * 67.1);
      float role = hash1(seed * 17.93 + order * 3.17);
      if (role < 0.78) {
        // 3 organic billowing spiral nebula arms with powdery Gaussian-like misty dispersion.
        float armIdx = floor(hA * 3.0);
        float arm = armIdx * (TAU / 3.0);
        float u = hB;
        radialU = u;
        float wisp = hC + hD - 1.0;
        float rWave = 0.40 * sin(u * 9.2 + arm * 1.6) + 0.22 * cos(u * 16.5 - arm);
        rTarget = mix(3.54, 7.65, pow(u, 0.78)) + rWave * (0.35 + 0.65 * u) + wisp * mix(0.32, 1.55, u * u);
        float angSpread = wisp * mix(0.28, 1.32, pow(u, 0.88));
        aTargetBase = arm + u * 2.28 + angSpread;
        float yWisp = hE + hF - 1.0;
        yTarget = yWisp * mix(0.20, 0.98, u) + 0.24 * sin(aTargetBase * 2.0 + u * 4.0) * u;
        orbitSpeed = mix(0.20, 0.14, u);
        formDelay = 0.40 + u * 0.85 + hC * 0.26;
      } else if (role < 0.90) {
        // 9 luminous star-forming clusters perched along the 3 nebula spines.
        float knotIdx = floor(hA * 9.0);
        float arm = mod(knotIdx, 3.0) * (TAU / 3.0);
        float knotU = 0.16 + floor(knotIdx / 3.0) * 0.27 + fract(knotIdx * 0.37) * 0.12;
        radialU = knotU;
        knotWeight = 1.0;
        float puffR = (hB + hC - 1.0) * 0.48;
        float puffA = (hD + hE - 1.0) * 0.26;
        float puffY = (hF + hash1(seed * 149.3 + order * 7.3) - 1.0) * 0.28;
        float rWave = 0.40 * sin(knotU * 9.2 + arm * 1.6) + 0.22 * cos(knotU * 16.5 - arm);
        rTarget = mix(3.54, 7.65, pow(knotU, 0.78)) + rWave * (0.35 + 0.65 * knotU) + puffR;
        aTargetBase = arm + knotU * 2.28 + puffA;
        yTarget = 0.24 * sin(aTargetBase * 2.0 + knotU * 4.0) * knotU + puffY;
        orbitSpeed = mix(0.20, 0.14, knotU);
        formDelay = 0.48 + knotU * 0.75 + hB * 0.20;
      } else {
        // 3D volumetric outer stardust floating organically above and below the galactic disc.
        float u = hB;
        radialU = 0.45 + 0.55 * u;
        rTarget = mix(4.05, 7.90, u);
        aTargetBase = hC * TAU;
        float hemi = hD < 0.5 ? -1.0 : 1.0;
        yTarget = hemi * mix(1.15, 2.95, hE);
        orbitSpeed = 0.11;
        formDelay = 0.55 + u * 0.80;
      }
    }

    // Soft outward stardust scatter before particles curve into the embracing stream.
    float scatterEnv = smoothstep(0.0, 0.88, t) * (1.0 - smoothstep(1.35, 2.75, t));
    float form = smoothstep(formDelay, formDelay + 1.55, t);
    float close = 1.0 - smoothstep(8.35 + seed * 0.65, ${ni.toFixed(2)} - 0.15 - (1.0 - seed) * 0.35, t);
    float closeProgress = 1.0 - close;

    // Strictly forward angular sweep along the embracing orbital direction.
    float dAng = mod(aTargetBase - aHome, TAU);
    if (dAng < 0.0) dAng += TAU;
    dAng += 0.55;
    float orbitSpin = t * orbitSpeed * smoothstep(0.12, 1.75, t);
    float angleDuring = aHome + dAng * form + orbitSpin;
    float totalTurns = ceil((dAng + ${ni.toFixed(2)} * orbitSpeed) / TAU) * TAU;
    float angle = mix(angleDuring, aHome + totalTurns, closeProgress);

    float scatterOut = (1.10 + 1.50 * fract(seed * 29.7)) * scatterEnv * (1.0 - form * 0.65);
    float scatterLift = (fract(seed * 61.3) - 0.5) * 1.15 * scatterEnv * (1.0 - form * 0.75);
    float rOpen = mix(rHome, rTarget, form) + scatterOut;
    float yOpen = mix(yHome, yTarget, form) + scatterLift;
    float r = mix(rHome, rOpen, close);
    float yLocal = mix(yHome, yOpen, close);

    burstMeta = vec4(radialU, angle, knotWeight, useSecondary ? 1.0 : 0.0);
    vec3 localPt = vec3(cos(angle) * r, yLocal, sin(angle) * r);
    return (useSecondary ? tiltSecondary(localPt) : tiltGalaxy(localPt)) + center;
  }

  void main() {
    float kind = aDetail.x;
    float order = aDetail.z;
    float seed = aDetail.w;
    float flicker = 0.83 + 0.17 * sin(uTime * (1.2 + 2.1 * seed) + seed * 61.0);
    float intensity = 0.0;
    float size = aDetail.y;
    vec3 point = position;
    vec3 tint = aColor;
    vMorph = 0.0;
    vShape = seed;
    vStarGlint = 0.0;
    vDirection = vec2(1.0, 0.0);

    if (kind < 0.5) {
      float p = clamp(order, 0.0, 1.0);
      float hit = cascadeArrival(p);
      float tree = smoothstep(hit, hit + 0.58, uIntro);
      float cascadeFlash = exp(-pow((uIntro - hit - 0.14) / 0.16, 2.0)) * smoothstep(3.45, 3.65, uIntro);
      float helixWeight = 0.0;
      float comet = 0.0;
      if (tree < 0.9999) {
        float leadP = clamp((uIntro - 1.25) / 2.30, 0.0, 1.0);
        float spiral = tree * (1.0 - tree);
        if (seed <= 0.34) {
          float distBehind = leadP - p;
          float headMask = smoothstep(-0.025, 0.008, distBehind);
          comet = exp(-distBehind * distBehind * 240.0) * step(-0.025, distBehind) * (1.0 - smoothstep(3.52, 3.82, uIntro));
          float tail = exp(-max(0.0, distBehind) * 1.45) * headMask;
          float spark = step(0.84, fract(seed * 41.3));
          float helixDissolve = 1.0 - smoothstep(hit - 0.04, hit + 0.28, uIntro);
          helixWeight = tail * smoothstep(1.15, 1.45, uIntro) * (0.96 + 0.54 * spark) * helixDissolve;
          vec3 helixPt = helixPosition(p, 0.0, seed);
          point.xz = rotate2(spiral * (2.2 + seed * 0.8)) * point.xz;
          point = mix(helixPt, point, tree);
          tint = mix(tint * vec3(1.06, 1.0, 1.12) + vec3(0.36, 0.30, 0.28) * comet, tint, tree);
        } else {
          vec3 bloomOrigin = vec3(point.x * 0.58, point.y + 0.22, point.z * 0.58);
          point.xz = rotate2(spiral * (1.5 + seed * 0.6)) * point.xz;
          point = mix(bloomOrigin, point, tree);
        }
      }
      tint += vec3(0.24, 0.22, 0.26) * cascadeFlash * tree;
      intensity = (helixWeight + (0.80 + 0.38 * cascadeFlash) * tree) * flicker + comet * 1.15;
      size *= 1.0 + comet * 1.30 + 0.18 * helixWeight + 0.24 * cascadeFlash * tree;
      vStarGlint = max(vStarGlint, max(comet * 0.90, cascadeFlash * tree * 0.45));
      if (uGate > 0.001) {
        vec3 discPos = gateDiscPosition(seed, order, kind);
        float spinOut = (1.0 - uGate) * uGate * 2.4;
        discPos.xz = rotate2(spinOut * (0.8 + seed)) * discPos.xz;
        float armAngle = atan(discPos.z, discPos.x);
        float armWave = 0.62 + 0.38 * sin(armAngle * 3.0 - order * 8.0 + uTime * 0.55);
        float pulseRing = 0.80 + 0.20 * sin(uTime * 1.9 - order * 7.0);
        float discFade = step(seed, 0.60) * (0.28 + 0.58 * pow(fract(seed * 19.7), 2.0)) * armWave * pulseRing;
        point = mix(point, discPos, uGate);
        intensity = mix(intensity, discFade * flicker * (0.85 + 0.15 * sin(uTime * 1.4 + order * 18.0)), uGate);
        size = mix(size, mix(0.85, 2.05, fract(seed * 53.1)), uGate);
      }
    } else if (kind < 1.5) {
      if (uIntro < 4.95) {
        float p = clamp(order, 0.0, 1.0);
        float hit = cascadeArrival(p);
        float leadP = clamp((uIntro - 1.25) / 2.30, 0.0, 1.0);
        float distBehind = leadP - p;
        float headMask = smoothstep(-0.025, 0.008, distBehind);
        float ascComet = exp(-distBehind * distBehind * 240.0) * step(-0.025, distBehind) * (1.0 - smoothstep(3.52, 3.82, uIntro));
        float tail = exp(-max(0.0, distBehind) * 1.45) * headMask;
        float helixDissolve = 1.0 - smoothstep(hit - 0.04, hit + 0.28, uIntro);
        float dissolveAmt = 1.0 - helixDissolve;
        float sparkBurst = helixDissolve * dissolveAmt * 4.0;
        vec3 ascPt = helixPosition(p, 3.1415926, seed + 0.37);
        float scatterAngle = atan(ascPt.z, ascPt.x) + dissolveAmt * (1.2 + seed * 0.8);
        float scatterR = length(ascPt.xz) + dissolveAmt * (0.26 + 0.34 * fract(seed * 19.3));
        ascPt.x = cos(scatterAngle) * scatterR;
        ascPt.z = sin(scatterAngle) * scatterR;
        ascPt.y -= dissolveAmt * (0.14 + 0.20 * fract(seed * 31.7));
        point = ascPt;
        float ascPresence = smoothstep(1.15, 1.45, uIntro) * helixDissolve;
        intensity = (tail * (1.02 + 0.62 * sparkBurst) * flicker + ascComet * 1.18) * ascPresence;
        size *= 1.0 + ascComet * 1.30 + 0.26 * sparkBurst;
        tint += vec3(0.40, 0.36, 0.24) * max(ascComet, sparkBurst * 0.55);
        vStarGlint = max(vStarGlint, max(ascComet * 0.90, sparkBurst * 0.52) * ascPresence);
      } else {
        float ribbonReveal = reveal(${Nt.gold.toFixed(2)}, 1.42, order, 0.36);
        float ribbonFlow = 0.76 + 0.44 * pow(0.5 + 0.5 * sin(order * 24.0 - uTime * 2.1), 2.4);
        float headOrder = (uIntro - ${Nt.gold.toFixed(2)}) / 1.54;
        float comet = exp(-pow(order - headOrder, 2.0) * 360.0) *
          smoothstep(${(Nt.gold-.05).toFixed(2)}, ${(Nt.gold+.18).toFixed(2)}, uIntro) *
          (1.0 - smoothstep(${(Nt.gold+1.52).toFixed(2)}, ${(Nt.gold+1.95).toFixed(2)}, uIntro));
        intensity = ribbonReveal * (0.66 + 0.16 * flicker) * 1.32 * ribbonFlow + comet * 1.35;
        size *= (1.0 + 0.16 * (ribbonFlow - 0.76)) * (1.0 + comet * 1.05);
        tint += vec3(0.42, 0.38, 0.26) * comet;
        vStarGlint = max(vStarGlint, comet * 0.85);
        point.xz *= 1.0 + 0.007 * sin(uTime * 1.2 + order * 37.0);
      }

      if (uGate > 0.001) {
        vec3 discPos = gateDiscPosition(seed, order, kind);
        float spinOut = (1.0 - uGate) * uGate * 2.4;
        discPos.xz = rotate2(spinOut * (0.8 + seed)) * discPos.xz;
        point = mix(point, discPos, uGate);
        intensity = mix(intensity, 0.78 * flicker, uGate);
        size = mix(size, mix(1.05, 2.25, fract(seed * 41.9)), uGate);
      }
    } else if (kind < 2.5) {
      float pulse = 0.52 + 0.48 * pow(0.5 + 0.5 * sin(uTime * 2.2 + 22.0 * order), 2.0);
      float bulbReveal = reveal(${Nt.blue.toFixed(2)}, 0.92, order, 0.40);
      float pop = bulbReveal * (1.0 - bulbReveal) * 4.0;
      intensity = bulbReveal * pulse * 1.12 * (1.0 + 0.65 * pop);
      size *= 1.0 + 0.45 * pop;
      if (size > 3.55) {
        vStarGlint = 0.62 + 0.44 * pulse + 0.65 * pop;
      } else {
        vStarGlint = max(vStarGlint, 0.55 * pop);
      }
    } else if (kind < 3.5) {
      float ornReveal = reveal(${Nt.ruby.toFixed(2)}, 0.88, order, 0.42);
      float pop = ornReveal * (1.0 - ornReveal) * 4.0;
      intensity = ornReveal * (0.64 + 0.18 * flicker) * 1.15 * (1.0 + 0.55 * pop);
      size *= 1.0 + 0.35 * pop;
      if (size > 2.22) {
        vStarGlint = max(vStarGlint, 0.30 + 0.25 * flicker);
      }
    } else if (kind < 4.5) {
      // A warmer band of stardust fades back to the original copper in the galaxy.
      float bark = uRootLight * (1.0 - smoothstep(0.58, 0.98, order));
      // A few winding ridges catch the light as the tree turns.
      float grain = sin(8.0 * atan(point.z, point.x) + order * 2.0);
      tint *= mix(vec3(1.0), uTrunkTint * (0.92 + 0.30 * grain), bark);
      size *= 1.0 + bark * (0.34 - 0.09 * uDesktopFill);
      intensity = trunkReveal(order) * 0.78 * flicker;
    } else if (kind < 5.5) {
      float star = reveal(${Nt.star.toFixed(2)} + 0.15, 0.60, order, 0.55);
      float starPop = star * (1.0 - star) * 4.0;
      point.xz = rotate2(-uStarYaw) * point.xz;
      point.y = STAR_Y + (point.y - STAR_Y) * (0.58 + star * 0.42);
      intensity = star * (0.52 + 0.18 * flicker) * (1.0 + 0.55 * starPop);
      size *= 1.0 + 0.32 * starPop;
      if (uGate > 0.001) {
        vec3 seedStar = vec3(point.x * 0.44, -0.35 + (point.y - STAR_Y) * 0.44 + 0.06 * sin(uTime * 1.6), point.z * 0.44);
        point = mix(point, seedStar, uGate);
        intensity = mix(intensity, (0.56 + 0.20 * sin(uTime * 2.2 + seed * 12.0)) * flicker, uGate);
        size = mix(size, mix(1.05, 1.95, seed), uGate);
      }
    } else if (kind < 6.5) {
      float introRing = clamp((uIntro - ${Nt.star.toFixed(2)} - 0.28 * order) / 1.72, 0.0, 1.0);
      float introRadius = 0.22 + 2.34 * (1.0 - pow(1.0 - introRing, 2.0));
      float introIntensity = smoothstep(0.0, 0.11, introRing) * pow(1.0 - introRing, 1.37) * 0.80 * flicker;
      vec3 introPt = vec3(point.x * introRadius, point.y + STAR_Y - 0.16 + introRing * 0.24, point.z * introRadius);

      float summitRing = clamp((uIntro - 3.55 - 0.16 * order) / 1.20, 0.0, 1.0);
      float summitRadius = 0.18 + 3.10 * (1.0 - pow(1.0 - summitRing, 2.2));
      float summitIntensity = smoothstep(0.0, 0.09, summitRing) * pow(1.0 - summitRing, 1.45) * 0.95 * flicker;
      vec3 summitPt = vec3(point.x * summitRadius, point.y + STAR_Y - 0.08 - summitRing * 0.32, point.z * summitRadius);

      float waveLag = order > 0.5 ? 0.22 : 0.0;
      float launchRing = uLaunchWave >= 0.0 ? clamp((uLaunchWave - waveLag - 0.10 * fract(order * 2.0)) / 1.25, 0.0, 1.0) : 0.0;
      float launchRadius = 0.25 + (order > 0.5 ? 4.4 : 6.4) * (1.0 - pow(1.0 - launchRing, 2.4));
      float launchIntensity = uLaunchWave >= 0.0
        ? smoothstep(0.0, 0.08, launchRing) * pow(1.0 - launchRing, 1.55) * (order > 0.5 ? 0.72 : 0.96) * flicker
        : 0.0;
      vec3 launchPt = vec3(point.x * launchRadius, point.y - 0.35 + launchRing * 0.48, point.z * launchRadius);

      float burstRing = uBurstTime >= 0.0 ? clamp((uBurstTime - 0.14 - 0.16 * order) / 1.75, 0.0, 1.0) : 0.0;
      float burstRingRadius = 0.25 + (order > 0.5 ? 4.4 : 5.9) * (1.0 - pow(1.0 - burstRing, 2.3));
      float burstRingIntensity = uBurstTime >= 0.0
        ? smoothstep(0.0, 0.10, burstRing) * pow(1.0 - burstRing, 1.55) * 0.88 * flicker
        : 0.0;
      vec3 burstRingPt = tiltGalaxy(vec3(point.x * burstRingRadius, point.y, point.z * burstRingRadius)) + vec3(0.0, uBurstCenterY, 0.0);

      if (burstRingIntensity > 0.005) {
        point = burstRingPt;
        intensity = burstRingIntensity;
        size *= 1.18;
      } else if (launchIntensity >= summitIntensity && launchIntensity > introIntensity) {
        point = launchPt;
        intensity = launchIntensity;
        size *= 1.15;
      } else if (summitIntensity > introIntensity) {
        point = summitPt;
        intensity = summitIntensity;
        size *= 1.10;
      } else {
        point = introPt;
        intensity = introIntensity;
      }
    } else {
      float groundReveal = max(reveal(${Nt.silver.toFixed(2)} + 0.15, 0.80, order, 1.05), smoothstep(1.15, 2.15, uIntro) * 0.48);
      intensity = groundReveal * 0.72 * flicker;
    }

    if (uPulse > -4.0 && kind < 5.5) {
      float distanceToPulse = (point.y - uPulse) * 2.9;
      float band = exp(-(distanceToPulse * distanceToPulse));
      tint += vec3(0.30, 0.37, 0.43) * band;
      size *= 1.0 + 0.21 * band;
    }

    if (uBurstTime >= 0.0 && (kind < 5.5 || kind > 6.5)) {
      float t = uBurstTime;
      float sampledTime = t - uTrail * (0.035 + seed * 0.09);
      vec3 home = point;
      vec4 bMeta;
      point = burstPosition(home, sampledTime, kind, order, seed, bMeta);
      float holdMask = smoothstep(0.85, 2.35, t) * (1.0 - smoothstep(8.35, 9.85, t));
      float radialU = bMeta.x;
      float ringAng = bMeta.y;
      float knotW = bMeta.z;
      float isSec = bMeta.w;

      if (kind < 0.5 || kind > 6.5) {
        // Breathing ripple wave + luminous star-forming knots + inner-warm to outer-aurora-cool tint.
        float ripple = 0.74 + 0.36 * pow(0.5 + 0.5 * sin(radialU * 9.5 - t * 1.55 + ringAng * 1.5), 2.2);
        float outerSoft = mix(1.04, 0.66, smoothstep(0.42, 1.0, radialU));
        float knotGlow = knotW * (0.48 + 0.32 * sin(t * 2.4 + seed * 40.0));
        intensity *= mix(1.0, (0.86 * ripple * outerSoft + knotGlow), holdMask);
        size *= 1.0 + holdMask * (knotW * 0.34 + step(0.94, seed) * 0.25);

        vec3 warmInner = tint * vec3(1.10, 1.02, 0.94) + vec3(0.08, 0.05, 0.02);
        vec3 midStar = tint * 1.02 + vec3(0.08, 0.10, 0.16);
        vec3 coolOuter = mix(tint * 0.55, vec3(0.28, 0.58, 1.06), 0.62);
        vec3 nebulaTint = mix(warmInner, midStar, smoothstep(0.05, 0.50, radialU));
        nebulaTint = mix(nebulaTint, coolOuter, smoothstep(0.45, 0.98, radialU) * 0.78);
        nebulaTint += vec3(0.32, 0.28, 0.36) * knotGlow;
        tint = mix(tint, nebulaTint, holdMask * 0.85);
        vStarGlint = max(vStarGlint, holdMask * max(knotW * 0.42, step(0.95, seed) * 0.52));
      } else if (kind < 1.5) {
        // Traveling orbital comets along both primary and secondary intersecting golden rings.
        float cometBoost = 0.0;
        float cometHead = 0.0;
        if (isSec < 0.5) {
          float c1 = mod((t * 0.72 + 0.6) - ringAng, TAU);
          float c2 = mod((t * 0.72 + 0.6 + 3.1415926) - ringAng, TAU);
          float tail1 = exp(-c1 * 4.2) * smoothstep(0.0, 0.04, c1) + exp(-pow(min(c1, TAU - c1), 2.0) * 260.0) * 1.4;
          float tail2 = exp(-c2 * 4.2) * smoothstep(0.0, 0.04, c2) + exp(-pow(min(c2, TAU - c2), 2.0) * 260.0) * 1.4;
          cometBoost = max(tail1, tail2);
          cometHead = max(exp(-pow(min(c1, TAU - c1), 2.0) * 260.0), exp(-pow(min(c2, TAU - c2), 2.0) * 260.0));
          float ringBreath = 0.80 + 0.24 * sin(ringAng * 3.0 - t * 1.4);
          intensity *= mix(1.0, 1.06 * ringBreath + cometBoost * 0.95, holdMask);
        } else {
          float c3 = mod((-t * 0.58 + 2.2) - ringAng, TAU);
          float tail3 = exp(-c3 * 4.5) * smoothstep(0.0, 0.04, c3) + exp(-pow(min(c3, TAU - c3), 2.0) * 280.0) * 1.3;
          cometBoost = tail3;
          cometHead = exp(-pow(min(c3, TAU - c3), 2.0) * 280.0);
          intensity *= mix(1.0, 0.78 + cometBoost * 0.90, holdMask);
          tint = mix(tint, tint * 0.78 + vec3(0.28, 0.34, 0.46), holdMask * 0.45);
        }
        size *= 1.0 + holdMask * (cometBoost * 0.42 + cometHead * 0.58);
        tint += vec3(0.45, 0.40, 0.28) * cometHead * holdMask;
        vStarGlint = max(vStarGlint, holdMask * max(cometHead * 0.95, step(0.88, seed) * 0.48));
      } else if (kind < 3.5) {
        intensity *= mix(1.0, 1.15, holdMask);
        vStarGlint = max(vStarGlint, holdMask * 0.60);
      } else if (kind > 4.5 && kind < 5.5) {
        float starBreath = 0.76 + 0.28 * sin(t * 2.1 + order * 3.0);
        intensity = mix(intensity, starBreath, holdMask);
        vStarGlint = max(vStarGlint, holdMask * (0.38 + 0.24 * starBreath));
      }
      if (uTrail > 0.5) {
        float trailOpen = smoothstep(0.32, 0.85, t) * (1.0 - smoothstep(1.85, 2.55, t));
        float trailClose = smoothstep(8.35, 8.95, t) * (1.0 - smoothstep(10.15, 10.85, t));
        float trailWindow = max(trailOpen, trailClose);
        if (trailWindow > 0.004 && (kind < 4.5 || kind > 6.5)) {
          vec4 dummyMeta;
          vec4 now = projectionMatrix * modelViewMatrix * vec4(burstPosition(home, t, kind, order, seed, dummyMeta), 1.0);
          vec4 then = projectionMatrix * modelViewMatrix * vec4(point, 1.0);
          vec2 difference = now.xy / max(0.01, now.w) - then.xy / max(0.01, then.w);
          difference.x *= uViewportAspect;
          if (length(difference) > 0.0001) vDirection = normalize(difference);
          size = mix(3.6, 9.8, seed) * (0.65 + 0.50 * trailWindow);
          intensity *= 0.22 * trailWindow * step(0.76, seed);
        } else {
          intensity = 0.0;
        }
      }
    } else if (uTrail > 0.5) {
      intensity = 0.0;
    }

    vec4 mv = modelViewMatrix * vec4(point, 1.0);
    if (kind < 4.5) {
      vec3 axisMv = (modelViewMatrix * vec4(0.0, point.y, 0.0, 1.0)).xyz;
      float radial = max(0.35, length(point.xz));
      float facing = clamp((mv.z - axisMv.z) / radial, -1.0, 1.0);
      float frontness = smoothstep(-0.85, 0.85, facing);
      float treePhase = (1.0 - uGate) * (uBurstTime >= 0.0 ? smoothstep(8.45, 10.75, uBurstTime) : 1.0);
      float coreActive = smoothstep(3.75, 5.10, uIntro) * treePhase;
      float hCrown = clamp((point.y - CROWN_BASE) / CROWN_HEIGHT, 0.0, 1.0);
      float coreR = (2.85 * pow(max(0.0, 1.0 - hCrown), 0.88) + 0.045) * 0.68;
      float lateral = length(mv.xy - axisMv.xy);
      float behindCore = smoothstep(0.18, -0.35, facing) *
        (1.0 - smoothstep(coreR * 0.52, coreR * 1.10, lateral)) * coreActive;

      float backLight = kind < 0.5 ? 0.28 : kind < 1.5 ? 0.40 : kind < 2.5 ? 0.42 : kind < 3.5 ? 0.36 : 0.58;
      float frontLight = kind < 0.5 ? 1.28 : kind < 1.5 ? 1.42 : kind < 2.5 ? 1.36 : kind < 3.5 ? 1.22 : 1.28;
      float depthShade = mix(1.0, mix(backLight, frontLight, frontness), treePhase);
      float coreOcclusion = mix(1.0, kind < 0.5 ? 0.42 : 0.48, behindCore);
      intensity *= depthShade * coreOcclusion;
      if (kind < 0.5) {
        // Restore midtone needles on low-density desktop displays only.
        float fill = uDesktopFill * coreActive * (0.45 + 0.55 * frontness);
        intensity *= 1.0 + 0.20 * fill;
        size *= 1.0 + 0.12 * fill;
        tint *= mix(vec3(1.0), mix(vec3(0.74, 0.80, 0.96), vec3(1.06, 1.03, 1.02), frontness), treePhase);
      }
    }

    vAlpha = intensity;
    vColor = tint;
    if (vAlpha < 0.001) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = 1.0;
      return;
    }
    gl_Position = projectionMatrix * mv;
    if (uBurstTime >= 0.0 && (kind < 4.5 || kind > 6.5)) {
      float clearMask = smoothstep(1.25, 2.35, uBurstTime) * (1.0 - smoothstep(8.35, 9.65, uBurstTime));
      if (clearMask > 0.001) {
        vec2 ndc = gl_Position.xy / max(0.01, gl_Position.w);
        float centerDist = length(vec2(ndc.x * 1.05, (ndc.y - 0.04) * 1.85));
        float sanctuary = mix(0.12, 1.0, smoothstep(0.24, 0.62, centerDist));
        vAlpha *= mix(1.0, sanctuary, clearMask);
      }
    }
    float portraitLift = mix(1.0, 1.06, smoothstep(1.0, 0.5, uViewportAspect));
    float perspectiveScale = clamp(13.5 / max(1.0, -mv.z), 0.42, 2.35) * portraitLift;
    float maxPoint = uTrail > 0.5 ? 20.0 * uDpr : 13.5 * uDpr;
    gl_PointSize = min(size * uDpr * perspectiveScale, maxPoint);
  }
`,h0=`
  uniform float uTrail;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vMorph;
  varying float vShape;
  varying float vStarGlint;
  varying vec2 vDirection;

  void main() {
    vec2 p = gl_PointCoord * 2.0 - 1.0;
    p.y = -p.y;
    float radius = length(p);
    if (radius > 1.0) discard;
    float alpha;
    if (uTrail > 0.5) {
      float along = dot(p, vDirection);
      float across = dot(p, vec2(-vDirection.y, vDirection.x));
      alpha = exp(-abs(across) * 13.0) * smoothstep(-0.91, 0.52, along) *
        (1.0 - smoothstep(0.45, 0.93, along));
    } else {
      float core = exp(-radius * radius * 3.15) * (1.0 - smoothstep(0.56, 1.0, radius));
      float ray = exp(-min(abs(p.x), abs(p.y)) * 13.0) * (1.0 - smoothstep(0.13, 0.99, radius));
      float treeWidth = mix(0.68, 0.06, fract((p.y + 0.86) * 1.75));
      float fir = (1.0 - smoothstep(treeWidth - 0.10, treeWidth + 0.05, abs(p.x))) *
        smoothstep(-0.88, -0.68, p.y) * (1.0 - smoothstep(0.60, 0.84, p.y));
      float crystal = core + ray * 0.42 * vStarGlint;
      alpha = mix(crystal, mix(ray, fir, step(0.88, vShape)) * 0.85 + core * 0.33, vMorph);
    }
    gl_FragColor = vec4(vColor, alpha * vAlpha);
  }
`,d0=`
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  varying float vHeight;

  void main() {
    vHeight = clamp((position.y + 2.65) / 5.4, 0.0, 1.0);
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vNormalView = normalize(normalMatrix * normal);
    vViewDir = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`,f0=`
  uniform float uCoreOpacity;
  uniform vec3 uCoreShadow;
  uniform vec3 uCoreGlow;
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  varying float vHeight;

  void main() {
    float ndotv = clamp(dot(normalize(vNormalView), normalize(vViewDir)), 0.0, 1.0);
    float silhouette = smoothstep(0.16, 0.86, ndotv);
    float innerHeart = pow(smoothstep(0.22, 0.96, ndotv), 1.8) * (1.0 - 0.36 * vHeight);
    float verticalMask = smoothstep(0.0, 0.14, vHeight) * (1.0 - smoothstep(0.86, 1.0, vHeight));
    float alpha = 0.82 * pow(silhouette, 1.35) * verticalMask * uCoreOpacity;
    if (alpha < 0.002) discard;
    vec3 bodyColor = uCoreShadow + uCoreGlow * innerHeart;
    gl_FragColor = vec4(bodyColor, alpha);
  }
`,Hs=`
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,il=`
  uniform float uTime;
  uniform float uHaloAlpha;
  uniform vec3 uStarColor;
  varying vec2 vUv;

  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    if (r > 1.0) discard;
    float halo = exp(-r * r * 8.5) * 0.11 + exp(-r * r * 26.0) * 0.15;
    float breath = 0.80 + 0.20 * sin(uTime * 1.9);
    float flareH = exp(-abs(p.y) * 40.0) * exp(-abs(p.x) * 3.8);
    float flareV = exp(-abs(p.x) * 40.0) * exp(-abs(p.y) * 3.8);
    float crossFlare = (flareH + flareV) * 0.22 * breath;
    float edge = 1.0 - smoothstep(0.42, 1.0, r);
    float strength = (halo + crossFlare) * edge * uHaloAlpha;
    if (strength < 0.002) discard;
    gl_FragColor = vec4(uStarColor * strength, 1.0);
  }
`,p0=`
  varying float vHeight;
  varying vec3 vNormalView;
  varying vec3 vViewDir;

  void main() {
    vHeight = uv.y;
    vec3 p = position;
    float t = max(0.0, 1.0 - vHeight);
    float t2 = t * t;
    p.xz *= 0.245 + 0.205 * t2 * t2 * t;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vNormalView = normalMatrix * normal;
    vViewDir = -mv.xyz;
    gl_Position = projectionMatrix * mv;
  }
`,m0=`
  uniform float uRootLight;
  uniform float uIntro;
  varying float vHeight;
  varying vec3 vNormalView;
  varying vec3 vViewDir;

  ${Ql}

  void main() {
    float h = vHeight;
    float reveal = trunkReveal(h);
    float taper = 1.0 - smoothstep(0.55, 0.94, h);
    vec3 normal = normalize(vNormalView);
    float edge = smoothstep(0.15, 0.91, dot(normal, normalize(vViewDir)));
    float shade = smoothstep(-0.88, 0.48, normal.x);
    vec3 wood = mix(vec3(0.052, 0.022, 0.014), vec3(0.008, 0.004, 0.009), shade);
    float foot = smoothstep(0.0, 0.06, h);
    gl_FragColor = vec4(wood, 0.79 * edge * foot * taper * reveal * uRootLight);
  }
`,g0=`
  uniform float uGroundAlpha;
  uniform float uRootLight;
  uniform vec3 uInnerColor;
  uniform vec3 uOuterColor;
  varying vec2 vUv;

  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    if (r > 1.0) discard;
    float inner = exp(-r * r * 9.0) * 0.085;
    float outer = exp(-r * r * 3.2) * 0.038;
    float edge = 1.0 - smoothstep(0.45, 1.0, r);
    vec3 col = mix(uOuterColor, uInnerColor, exp(-r * r * 4.5));
    // Keep the snow bright around the roots, with a soft contact shadow at the base.
    float contact = exp(-r * r * 52.0);
    float strength = (inner + outer) * edge * uGroundAlpha * (1.0 - 0.88 * contact * uRootLight);
    if (strength < 0.002) discard;
    gl_FragColor = vec4(col * strength, 1.0);
  }
`;function _0(){const i=new dr(1,1,1,36,20,!0),t=i.attributes.position;for(let e=0;e<t.count;e++){const n=t.getX(e),r=t.getY(e),s=t.getZ(e),a=zt.clamp(r+.5,0,1),o=(2.85*(1-a)**.88+.045)*.68;t.setXYZ(e,n*o,-2.65+a*5.4,s*o)}return t.needsUpdate=!0,i.computeVertexNormals(),i}function v0(i,t){const e=Xl(t),n=new Xe;n.setAttribute("position",new Le(e.positions,3)),n.setAttribute("aColor",new Le(e.colors,3)),n.setAttribute("aDetail",new Le(e.details,4));const r={uTrunkTint:{value:new N(...(t==null?void 0:t.trunkTint)??[1,1,1])},uRootLight:{value:0},uIntro:{value:0},uTime:{value:0},uGate:{value:0},uLaunchWave:{value:-1},uDpr:{value:1},uDesktopFill:{value:0},uBurstTime:{value:-1},uBurstCenterY:{value:-.05},uPulse:{value:-5},uStarYaw:{value:0},uViewportAspect:{value:1}},s=nt=>new de({uniforms:{...r,uTrail:{value:nt}},vertexShader:u0,fragmentShader:h0,transparent:!0,blending:Fn,depthWrite:!1,depthTest:!1}),a=(t==null?void 0:t.silver)??[.79,.96,1.19],o=(t==null?void 0:t.gold)??[1.25,.79,.35],l=(t==null?void 0:t.star)??[1.38,1.01,.52],c={uCoreOpacity:{value:0},uCoreShadow:{value:new N(.003+a[0]*.005,.004+a[1]*.005,.007+a[2]*.005)},uCoreGlow:{value:new N((a[0]*.85+o[0]*.15)*.008,(a[1]*.85+o[1]*.15)*.008,(a[2]*.85+o[2]*.15)*.008)}},f=_0(),u=new de({uniforms:c,vertexShader:d0,fragmentShader:f0,transparent:!0,blending:ei,depthWrite:!1,depthTest:!1,side:Tn}),d=new Ee(f,u);d.frustumCulled=!1,d.renderOrder=0;const p={uTime:r.uTime,uHaloAlpha:{value:0},uStarColor:{value:new N(l[0]*.72,l[1]*.72,l[2]*.72)}},g=new si(2.35,2.35),S=new de({uniforms:p,vertexShader:Hs,fragmentShader:il,transparent:!0,blending:Fn,depthWrite:!1,depthTest:!1}),m=new Ee(g,S);m.position.set(0,nn,0),m.frustumCulled=!1,m.renderOrder=2;const h={uTime:r.uTime,uHaloAlpha:{value:0},uStarColor:{value:new N(o[0]*.68,o[1]*.68,o[2]*.68)}},T=new de({uniforms:h,vertexShader:Hs,fragmentShader:il,transparent:!0,blending:Fn,depthWrite:!1,depthTest:!1}),b=new Ee(g,T);b.position.set(0,-.35,0),b.frustumCulled=!1,b.renderOrder=2,b.visible=!1;const y=new Ee(new dr(1,1,1.15,24,10,!0),new de({uniforms:{uRootLight:r.uRootLight,uIntro:r.uIntro},vertexShader:p0,fragmentShader:m0,transparent:!0,depthWrite:!1,depthTest:!1}));y.name="trunkCore",y.position.y=-3.45+1.15/2;const L={uGroundAlpha:{value:0},uRootLight:r.uRootLight,uInnerColor:{value:new N(o[0]*.38,o[1]*.38,o[2]*.38)},uOuterColor:{value:new N(a[0]*.26,a[1]*.26,a[2]*.26)}},A=new si(6.8,6.8),E=new de({uniforms:L,vertexShader:Hs,fragmentShader:g0,transparent:!0,blending:Fn,depthWrite:!1,depthTest:!1}),R=new Ee(A,E);R.rotation.x=-Math.PI/2,R.position.set(0,-3.46,0),R.frustumCulled=!1,R.renderOrder=-1;const x=s(0),_=s(1),C=new Ra(n,x),O=new Ra(n,_);C.frustumCulled=!1,O.frustumCulled=!1,O.renderOrder=1,C.renderOrder=1,i.add(d,y,R,O,C,m,b);const I=new ss({transparent:!0,opacity:0}),z=new Ee(new Qa(.62,16,12),I),k=new Ee(new Xa(2.85,5.65,24),I);z.position.y=nn,k.position.y=-.18,[z,k].forEach(nt=>{nt.visible=!1,nt.updateMatrixWorld(),i.add(nt)});const D=e.anchors.map(nt=>({...nt,point:new N(...nt.point)}));let X=-1,G=-1,J=-1,et=kr(-1);return{particleCount:e.count,starCollider:z,canopyCollider:k,anchors:D,ready:nt=>nt>=Da&&et.state==="idle",decorationVisible(nt,pt){const wt=nt.kind===De.blue?Nt.blue:Nt.ruby;return pt>wt+.55*nt.order+.18},startLaunchWave(nt){J=nt},startBurst(nt,pt){return pt<Da||et.state!=="idle"?!1:(X=nt,et=kr(0),!0)},startPulse(nt){G=nt},resetEffects(){X=-1,G=-1,J=-1,et=kr(-1)},get pulseY(){return r.uPulse.value},get burst(){return et},resize(nt,pt,wt){r.uDesktopFill.value=wt?1-zt.smoothstep(nt,1,1.5):0,r.uDpr.value=nt,r.uViewportAspect.value=pt},update(nt,pt,wt,Q=0,ot=-.05){const q=X<0?-1:nt-X;et=kr(q),et.state==="idle"&&(X=-1),O.visible=et.state!=="idle",r.uBurstTime.value=O.visible?q:-1,r.uBurstCenterY.value=ot;const K=J<0?-1:nt-J;K>1.6&&(J=-1),r.uLaunchWave.value=J<0?-1:K,r.uIntro.value=pt,r.uTime.value=nt,r.uGate.value=Q,r.uStarYaw.value=Math.atan2(wt.position.x,wt.position.z);const ht=zt.smoothstep(pt,Nt.silver,Nt.silver+1.85),vt=zt.smoothstep(pt,Nt.silver+.3,Nt.silver+1.75),it=zt.smoothstep(pt,1.15,2.15)*.55,xt=1-zt.smoothstep(Q,0,.65),Vt=O.visible?1-zt.smoothstep(q,0,.55)*(1-zt.smoothstep(q,8.45,10.65)):1,Ct=O.visible?1-zt.smoothstep(q,0,.42)+zt.smoothstep(q,ni-.72,ni-.08):1;r.uRootLight.value=zt.smoothstep(pt,Nt.copper,Nt.copper+.42)*Ct,y.visible=r.uRootLight.value>.002,c.uCoreOpacity.value=vt*xt*Vt,d.visible=c.uCoreOpacity.value>.002,L.uGroundAlpha.value=Math.max(ht,it)*xt*Vt,R.visible=L.uGroundAlpha.value>.002;const P=zt.smoothstep(pt,Nt.star+.25,Nt.star+1.35),Rt=G<0?-1:(nt-G)/Li.duration,Ft=Rt>=0&&Rt<1?Li.base+Rt*Li.span:-5;r.uPulse.value=Ft;const Bt=Ft>-4?Math.exp(-(((Ft-nn)/.85)**2)):0,Mt=K>=0?Math.exp(-K*3.2)*.45:0,Wt=Q*(.68+.14*Math.sin(nt*2)),bt=zt.clamp((pt-1.25)/2.3,0,1),w=zt.smoothstep(pt,.85,1.3)*(1-zt.smoothstep(pt,3.6,4.22)),M=Math.exp(-(((pt-3.58)/.26)**2))*.9,V=Math.max(w*.84,M),j=zt.lerp(2.78,.08,bt**.9),tt=bt*Math.PI*2*3.2-.65,Z=Math.cos(tt)*j,Tt=Math.sin(tt)*j,lt=zt.lerp(-3.18,nn,bt),dt=-.35+.06*Math.sin(nt*1.6),Xt=zt.smoothstep(pt,.85,1.38),at=zt.lerp(.56,.66,bt)+M*.58,_t=O.visible?zt.smoothstep(q,.35,2.05)*(1-zt.smoothstep(q,8.45,10.75)):0,Lt=O.visible?Math.max(Vt*P,_t*.58):0;if(p.uHaloAlpha.value=Math.min(1.35,(O.visible?Lt:Math.max(P*xt,Wt,V)*(1+.65*Bt))+Mt),m.visible=p.uHaloAlpha.value>.002,m.visible){if(pt<4.45)m.position.set(zt.lerp(0,Z,Xt),zt.lerp(dt,lt,Xt),zt.lerp(0,Tt,Xt));else if(O.visible){const Ot=ot+1.62+.05*Math.sin(q*1.65);m.position.set(0,zt.lerp(nn,Ot,_t),0)}else m.position.set(0,zt.lerp(nn,dt,Q),0);const St=zt.lerp(1,.64,_t),qt=pt<4.45?at:O.visible?St:1+.32*Bt+Mt*.5;m.scale.setScalar(zt.lerp(qt,.58,Q)),m.quaternion.copy(wt.quaternion)}const It=pt<4.45?Math.max(w*.82,M*.72)*(1-Q*.65):0;h.uHaloAlpha.value=It,b.visible=It>.002,b.visible&&(b.position.set(zt.lerp(0,-Z,Xt),zt.lerp(dt,lt,Xt),zt.lerp(0,-Tt,Xt)),b.scale.setScalar(at*.96),b.quaternion.copy(wt.quaternion))},dispose(){i.remove(d,y,R,m,b,C,O,z,k),y.material.dispose(),y.geometry.dispose(),f.dispose(),u.dispose(),g.dispose(),S.dispose(),T.dispose(),A.dispose(),E.dispose(),n.dispose(),x.dispose(),_.dispose(),I.dispose(),z.geometry.dispose(),k.geometry.dispose()}}}const le=jl(),Yl=le.greetingName?`Merry Christmas ${le.greetingName}`:"Merry Christmas",rl=le.recipient?`To：${le.recipient}`:Yl;document.title=le.signature?`${rl} · ${le.signature}`:rl;const In=document.querySelector("#app");let rr;const re=Gm({onStateChange:i=>rr==null?void 0:rr(i)});let es=!1;const ql=new AbortController;let sr;function Zl(){es||(es=!0,ql.abort(),sr==null||sr.disconnect(),rr=Zm(In,le,re),window.__NOEL_APP__={getState:()=>({staticCard:!0,themeName:le.themeName,musicPlaying:re.playing}),toggleMusic:re.toggle})}try{x0()}catch(i){console.warn("3D scene unavailable, using the static greeting.",i),Zl()}function x0(){var Xi,Qi,pr;const{signal:i}=ql,t=new pm({antialias:!1,powerPreference:"high-performance"});t.toneMapping=Ua,t.toneMappingExposure=1.12;const e=t.domElement;e.className="noel-scene",e.addEventListener("webglcontextlost",()=>{$(),a.dispose(),Zl()},{once:!0});const n=document.createElement("canvas");n.className="greeting-particles",n.setAttribute("aria-label",Yl),In.append(e,n);const r=new Ll,s=new je(39,1,.1,100);s.position.set(0,-1.1,13.6);const a=new gm(s,e);a.enableDamping=!0,a.dampingFactor=.08,a.enablePan=!1,a.enableZoom=!1,a.autoRotateSpeed=.28,a.minPolarAngle=Math.PI*.31,a.maxPolarAngle=Math.PI*.58;const o=Jm(le.theme),l=v0(r,le.theme),c=c0(r,le.theme),f=s0(n,le.theme,le.greetingName),u=Xm(In,{toggleMusic:Ht,toggleMinimal:Y,onLaunch:ue,onStar:ke,signature:le.signature,recipient:le.recipient,gateHeadline:le.gateHeadline,gateButtonText:le.gateButtonText,burstWish:le.burstWish,showGate:le.showGate,theme:le.theme});rr=u.setMusic;const d=new Um(t);d.addPass(new el(o.scene,o.camera));const p=new el(r,s);p.clear=!1,d.addPass(p);const g=new ki(new Dt(1,1),.4,.36,.66);d.addPass(g),d.addPass(new Om);const S=new N(0,nn,0),m=new N,h=new Cu,T=new Dt,b=new Set,y=new Map,L=6,A=19,E=performance.now(),R=3.3,x=.0018,_=1.45,C=new N(0,1,0),O=new N(0,4.1,12.2),I=new N(0,-.85,0),z=new N(0,-1.1,13.6),k=new N(0,-.05,0);let D,X=0,G=0,J=0,et=13.6,nt=13.6,pt=0,wt=null,Q=!1,ot=-1,q=0,K=null,ht=!1,vt=0,it=0,xt=!le.showGate,Vt=xt?0:-1,Ct=xt?0:1,P=xt,Rt=0,Ft=!1,Bt=1/0,Mt=le.minimalOnLoad,Wt={x:0,y:0,visible:!1},bt=Math.atan2(s.position.x,s.position.z),w=0;const M=jm(i),V=Ri-zm(nn);let j=!1,tt=!1,Z=!1,Tt=!1,lt=!1;const dt=(Xi=window.matchMedia)==null?void 0:Xi.call(window,"(prefers-reduced-motion: reduce)");function Xt(){tt=!!(dt!=null&&dt.matches),c.setReducedMotion(tt),a.autoRotateSpeed=tt?.06:.28}Xt(),(Qi=dt==null?void 0:dt.addEventListener)==null||Qi.call(dt,"change",Xt,{signal:i}),u.setMinimal(Mt),u.setWaiting(!xt),a.enabled=xt;function at(rt){return rt*rt*(3-2*rt)}function _t(rt){const At=1-(1-rt)**1.25;return at(At)}function Lt(rt){const At=-(Math.PI*2/60)*a.autoRotateSpeed,jt=rt*rt,ne=jt*rt,we=R*At*(ne-.5*ne*rt),v=tt?0:-.34,U=ne*(20-45*rt+36*jt-10*ne);return we+v*U}function It(rt){return m.copy(rt).project(s),{x:D.left+(m.x+1)*D.width/2,y:D.top+(1-m.y)*D.height/2,visible:Math.abs(m.x)<=1&&Math.abs(m.y)<=1&&Math.abs(m.z)<=1}}function St(rt,At,jt){return!D||(T.set((rt-D.left)/D.width*2-1,1-(At-D.top)/D.height*2),Math.abs(T.x)>1||Math.abs(T.y)>1)?!1:(h.setFromCamera(T,s),h.intersectObject(jt,!1).length>0)}function qt(rt,At,jt=!1){if(St(rt,At,l.starCollider))return!0;if(!Wt.visible)return!1;const ne=jt?38:26;return Math.hypot(rt-Wt.x,At-Wt.y)<=ne}function Ot(rt=!1){if(!D)return;if(!xt||!P){e.style.cursor="",u.setHover(null,D.width,D.height);return}const At=b.size>0||it<q;if(!rt&&!Q&&(At||it-ot<.05))return;Q=!1,ot=it;const jt=l.burst.state==="idle",ne=!!(wt&&!At&&Wt.visible&&qt(wt.x,wt.y,!1)),we=!!(wt&&!At&&Wt.visible&&u.hitsGuide(wt.x,wt.y));e.style.cursor=ne||we?"pointer":b.size?"grabbing":"";let v=null;if(wt&&!At&&jt&&!Mt)if(ne)v={...Wt,text:"star()",color:"#ffdda1",side:"left"};else{let U=A**2;for(const H of l.anchors){if(!l.decorationVisible(H,Rt))continue;const W=It(H.point);if(!W.visible)continue;const B=(W.x-wt.x)**2+(W.y-wt.y)**2;B>=U||(U=B,v={...W,text:H.label,color:H.color})}}v&&(v.x-=D.left,v.y-=D.top),u.setHover(v,D.width,D.height)}function Kt(rt=!1){var v;if(!D)return;s.updateMatrixWorld();const At=Math.atan2(s.position.x,s.position.z);let jt=At-bt;jt>Math.PI&&(jt-=Math.PI*2),jt<-Math.PI&&(jt+=Math.PI*2),w+=jt,bt=At,l.update(it,Rt,s,Ct,k.y),c.update(it,Rt,Ct),m.set(0,-3.45,0).project(s),o.update(it,Rt,Ct,w,(m.y+1)*.5),f.render(it,Rt,rt);const ne=l.burst.state!=="idle";In.classList.toggle("is-bursting",ne),Wt=It(S);const we=xt&&l.ready(Rt);Wt.visible&&(Wt.visible=we),u.setStar({x:Wt.x-D.left,y:Wt.y-D.top,width:D.width,height:D.height,available:Wt.visible,visible:Wt.visible&&(!Tt||!Mt)}),u.setBurstWish(ne&&l.burst.progress>=.17&&l.burst.progress<=.79),u.setInteractionHint(xt&&Rt>=en&&!lt&&!ne),u.setIntro(Rt,rt),xt&&!Ft&&((v=re.syncIntro)==null||v.call(re,Rt)),Ot(rt),d.render()}function F(){s.position.copy(O),s.lookAt(I)}function ct(){var Et;const rt=In.getBoundingClientRect(),{width:At,height:jt}=rt;if(!At||!jt)return;const ne=window.devicePixelRatio||1,we=At===X&&jt===G&&ne===J;if(D=rt,we)return;X=At,G=jt,J=ne;const v=At/jt,U=At>=820&&v>=1.05,H=At<=600?Math.min(ne,2):Math.min(ne,1.5),W=Math.min(ne,2),B=U?-.05:-1.18,st=U?13.6:Math.max(16.4,7.9/v),mt=U?-1.05:-.92;k.set(0,B,0),z.set(0,B+mt,st),I.set(0,U?-.85:-.55,0),O.set(0,U?4.1:4.5,U?12.2:Math.max(13.6,6.9/v)),a.minDistance=U?4.2:Math.max(4.6,2.3/v),a.maxDistance=Math.max(36,st*(U?2.5:2.3)),xt?(s.position.y+=B-a.target.y,a.target.y=B,s.position.sub(a.target).multiplyScalar(st/et).add(a.target),nt=zt.clamp(nt*(st/et),a.minDistance,a.maxDistance),et=st):(et=st,nt=st,a.target.copy(k),F()),s.aspect=v,s.updateProjectionMatrix(),xt&&P&&a.update(0),t.setPixelRatio(H),t.setSize(At,jt,!1),d.setPixelRatio(H),d.setSize(At,jt);const yt=(Et=window.matchMedia)==null?void 0:Et.call(window,"(pointer: coarse)").matches;o.resize(At,jt,H,yt),l.resize(H,v,U&&!yt),c.resize(H,v),f.resize(At,jt,W,U),Kt(!0)}function Y(){return Mt=!Mt,u.setMinimal(Mt),Ot(!0),Mt}function $(){Z&&(Z=!1,window.removeEventListener("pointerdown",ut,!0),window.removeEventListener("touchstart",ut,!0),window.removeEventListener("keydown",ut,!0),window.removeEventListener("wheel",ut,!0),document.removeEventListener("WeixinJSBridgeReady",ut))}async function ut(rt){if(!Z)return;if((rt==null?void 0:rt.target)instanceof Element&&rt.target.closest(".music-toggle")){$();return}const At=await re.play();u.setMusic(re.playing),At&&$()}async function gt(){if(!le.autoplayMusic)return;const rt=await re.play();u.setMusic(re.playing),!rt&&!es&&(Z=!0,window.addEventListener("pointerdown",ut,!0),window.addEventListener("touchstart",ut,!0),window.addEventListener("keydown",ut,!0),window.addEventListener("wheel",ut,{capture:!0,passive:!0}),document.addEventListener("WeixinJSBridgeReady",ut))}async function Ht(){return $(),await re.toggle(),u.setMusic(re.playing),re.playing}function ue(){var rt;return xt?!1:(xt=!0,Vt=it,P=!1,Ft=!1,j=!1,Rt=tr,(rt=re.resetCues)==null||rt.call(re),l.startLaunchWave(it),u.setWaiting(!1),le.autoplayMusic&&gt().then(()=>{var At;return(At=re.playLaunch)==null?void 0:At.call(re)}),Kt(!0),!0)}function ge(rt){var At;typeof rt!="number"||Number.isNaN(rt)||(xt||(xt=!0,Vt=it-R,Ct=0,P=!0,a.enabled=!0,s.position.copy(z),a.target.copy(k),nt=s.position.distanceTo(a.target),a.update(0),u.setWaiting(!1)),Rt=zt.clamp(rt,0,en),Rt<=tr+.1&&((At=re.resetCues)==null||At.call(re)),Ft=!0,j=Rt>=Ri,Bt=Rt===en?it+Bs:1/0,l.resetEffects(),Kt(!0))}const ee=["天冷记得多穿点衣服，天天开心 · 秀秀老师","圣诞快乐，秀秀老师 · 愿你冬日顺遂","忙完记得好好歇一歇，别太累着自己 · 秀秀老师","愿新的一年少些烦恼，多些好消息 · 秀秀老师","雪落下来的时候，希望你一直有好心情 · 秀秀老师","岁末将至，敬颂冬绥 · 愿秀秀老师万事胜意"];let Ue=0;function ke(){var rt,At;return!xt||!l.startBurst(it,Rt)?!1:(Tt=!0,lt=!0,(rt=u.setBurstWishText)==null||rt.call(u,ee[Ue%ee.length]),Ue+=1,(At=re.playStarBurst)==null||At.call(re),Kt(!0),!0)}function fr(){return(!xt||!l.ready(Rt)&&l.burst.state==="idle")&&ge(en),ke()}function Wi(){var rt;xt||ue(),!(!Ft&&Rt>=V&&Rt<Da)&&(l.startPulse(it),(rt=re.playPulse)==null||rt.call(re),Kt(!0))}function ln(rt){rt.pointerType!=="touch"&&(wt={x:rt.clientX,y:rt.clientY},Q=!0)}function oi(rt){return Math.hypot(rt.clientX-K.x,rt.clientY-K.y)>=L}e.addEventListener("wheel",rt=>{if(!xt||!P)return;rt.preventDefault();let At=rt.deltaY;rt.deltaMode===1?At*=16:rt.deltaMode===2&&(At*=120),At=zt.clamp(At,-240,240),nt=zt.clamp(nt*Math.exp(At*x),a.minDistance,a.maxDistance),lt=!0,q=it+.25,u.setHover(null,(D==null?void 0:D.width)||1,(D==null?void 0:D.height)||1)},{passive:!1}),e.addEventListener("pointerdown",rt=>{if(!(!xt||!P)){if(b.add(rt.pointerId),y.set(rt.pointerId,{x:rt.clientX,y:rt.clientY}),y.size===2){const[At,jt]=y.values();pt=Math.hypot(At.x-jt.x,At.y-jt.y),lt=!0}else pt=0;ln(rt),b.size===1&&rt.button===0&&rt.isPrimary?K={id:rt.pointerId,x:rt.clientX,y:rt.clientY,touch:rt.pointerType==="touch"}:K=null,ht=!1,Ot(!0)}}),window.addEventListener("pointermove",rt=>{if(y.has(rt.pointerId)&&(y.set(rt.pointerId,{x:rt.clientX,y:rt.clientY}),y.size===2)){const[At,jt]=y.values(),ne=Math.hypot(At.x-jt.x,At.y-jt.y);if(pt>4&&ne>4){const we=pt/ne;nt=zt.clamp(nt*Math.pow(we,_),a.minDistance,a.maxDistance),q=it+.25,lt=!0}pt=ne}(K==null?void 0:K.id)===rt.pointerId&&oi(rt)&&(K=null,lt=!0)},{signal:i}),e.addEventListener("pointermove",rt=>{ln(rt)}),e.addEventListener("pointerleave",()=>{wt=null,Q=!0,Ot(!0)});function li(rt){if(b.delete(rt.pointerId)){if(y.delete(rt.pointerId),y.size<2&&(pt=0),vt=it+.8,(K==null?void 0:K.id)===rt.pointerId){ht=rt.type==="pointerup"&&!oi(rt);const At=K.touch;if(K=null,ht){if(l.ready(Rt)&&(qt(rt.clientX,rt.clientY,At)||u.hitsGuide(rt.clientX,rt.clientY)))ke();else if(xt&&Rt>=Nt.silver&&l.burst.state==="idle"&&St(rt.clientX,rt.clientY,l.canopyCollider))Wi();else if(xt&&P&&D){const jt=(rt.clientX-D.left)/D.width,ne=1-(rt.clientY-D.top)/D.height;ne>.14&&o.spawnMeteor(jt,ne,it)}}}Ot(!0)}}window.addEventListener("pointerup",li,{capture:!0,signal:i}),window.addEventListener("pointercancel",li,{capture:!0,signal:i}),e.addEventListener("lostpointercapture",li),a.addEventListener("end",()=>{vt=it+.8});const Bn=new N,zn=new N,kn=new N;function Hn(rt){if(es)return;M.sample(rt,xt?Rt<en?"intro":l.burst.state!=="idle"?"burst":"tree":"gate");const At=In.clientWidth,jt=In.clientHeight;At>0&&jt>0&&(Math.abs(At-Math.round(X))>=1||Math.abs(jt-Math.round(G))>=1)&&ct();const ne=it;if(it=Math.max(ne,(rt-E)/1e3),!xt)Ct=1,F();else{const we=Math.max(0,it-Vt);if(!Ft&&Rt<en){const v=km(we,re.playbackTime,Math.max(0,Rt-tr),it-ne);Rt=Math.min(tr+v,en),!j&&Rt>=V&&(l.startPulse(it-(Rt-V)),Rt>=Ri&&(j=!0,o.spawnMeteor(.18,.78,it-(Rt-Ri)))),Rt===en&&(Bt=it+Bs)}if(P){Ct=0,it>=Bt&&l.burst.state==="idle"&&(l.startPulse(it),Bt=it+Bs);const v=tt?.06:.28;a.autoRotateSpeed=l.burst.state!=="idle"?v*.42:v,a.autoRotate=!b.size&&it>=vt;const U=Math.min(it-ne,.05);a.update(U),kn.copy(s.position).sub(a.target);const H=kn.length();if(H>.001){const W=zt.clamp(nt,a.minDistance,a.maxDistance),B=tt?1:1-Math.exp(-11*U),st=Math.abs(W-H)<.001?W:zt.lerp(H,W,B);kn.multiplyScalar(st/H),s.position.copy(a.target).add(kn)}}else{const v=Math.min(1,we/R),U=_t(v);Ct=1-at(Math.min(1,we/1.45)),s.position.lerpVectors(O,z,U),Bn.lerpVectors(I,k,U);const H=Lt(v);zn.copy(s.position).sub(Bn).applyAxisAngle(C,H),s.position.copy(Bn).add(zn),s.lookAt(Bn),v>=1&&(Ct=0,P=!0,a.target.copy(k),nt=s.position.distanceTo(a.target),a.enabled=!0,vt=it,a.update(0))}}Kt(),requestAnimationFrame(Hn)}ct(),xt&&gt(),window.addEventListener("resize",ct,{signal:i}),window.addEventListener("load",ct,{signal:i}),window.addEventListener("orientationchange",ct,{signal:i}),window.addEventListener("pageshow",ct,{signal:i}),(pr=window.visualViewport)==null||pr.addEventListener("resize",ct,{signal:i}),typeof ResizeObserver<"u"&&(sr=new ResizeObserver(ct),sr.observe(In)),window.__NOEL_APP__={getPerformance:M.snapshot,getState(){return{launched:xt,gateBlend:Ct,introTime:Rt,introComplete:Rt===en,burstState:l.burst.state,burstProgress:l.burst.progress,minimalMode:Mt,musicPlaying:re.playing,playbackTime:re.playbackTime,pulseY:l.pulseY,autoplayPending:Z,starDiscovered:Tt,userInteracted:lt,themeName:le.themeName,signature:le.signature,gateHeadline:le.gateHeadline,burstWish:le.burstWish,particleCount:l.particleCount,visibleCodeLines:Vl(Rt),starScreenPos:{...Wt}}},launch:ue,skipIntro:()=>ge(en),seekIntro:ge,triggerStarBurst:fr,triggerPulse:Wi,spawnMeteor:(rt=.25,At=.72)=>o.spawnMeteor(rt,At,it),toggleMinimal:Y,toggleMusic:Ht},requestAnimationFrame(Hn)}
