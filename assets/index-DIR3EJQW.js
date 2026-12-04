(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function t(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(n){if(n.ep)return;n.ep=!0;const s=t(n);fetch(n.href,s)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const pr="174",Nl=0,kr=1,Fl=2,Go=1,Bl=2,mi=3,_i=0,Nt=1,Tt=2,Pi=0,mn=1,Nr=2,Fr=3,Br=4,Ol=5,Vi=100,zl=101,Hl=102,Gl=103,Vl=104,Wl=200,Xl=201,$l=202,ql=203,Ea=204,Ta=205,Yl=206,Kl=207,Zl=208,jl=209,Jl=210,Ql=211,ec=212,tc=213,ic=214,Aa=0,Ra=1,Ca=2,_n=3,Pa=4,Da=5,La=6,Ia=7,Vo=0,nc=1,sc=2,Di=0,ac=1,rc=2,oc=3,lc=4,cc=5,hc=6,dc=7,Wo=300,Mn=301,Sn=302,Ua=303,ka=304,Os=306,Na=1e3,Xi=1001,Fa=1002,si=1003,uc=1004,Jn=1005,oi=1006,qs=1007,$i=1008,Mi=1009,Xo=1010,$o=1011,Hn=1012,fr=1013,qi=1014,gi=1015,Vn=1016,mr=1017,gr=1018,yn=1020,qo=35902,Yo=1021,Ko=1022,ni=1023,Zo=1024,jo=1025,gn=1026,bn=1027,Jo=1028,vr=1029,Qo=1030,xr=1031,_r=1033,As=33776,Rs=33777,Cs=33778,Ps=33779,Ba=35840,Oa=35841,za=35842,Ha=35843,Ga=36196,Va=37492,Wa=37496,Xa=37808,$a=37809,qa=37810,Ya=37811,Ka=37812,Za=37813,ja=37814,Ja=37815,Qa=37816,er=37817,tr=37818,ir=37819,nr=37820,sr=37821,Ds=36492,ar=36494,rr=36495,el=36283,or=36284,lr=36285,cr=36286,pc=3200,fc=3201,mc=0,gc=1,Ci="",$t="srgb",wn="srgb-linear",Is="linear",lt="srgb",Ji=7680,Or=519,vc=512,xc=513,_c=514,tl=515,Mc=516,Sc=517,yc=518,bc=519,zr=35044,Hr="300 es",vi=2e3,Us=2001;class Rn{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const n=i[e];if(n!==void 0){const s=n.indexOf(t);s!==-1&&n.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const n=i.slice(0);for(let s=0,r=n.length;s<r;s++)n[s].call(this,e);e.target=null}}}const Rt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Gr=1234567;const vn=Math.PI/180,Gn=180/Math.PI;function Cn(){const a=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Rt[a&255]+Rt[a>>8&255]+Rt[a>>16&255]+Rt[a>>24&255]+"-"+Rt[e&255]+Rt[e>>8&255]+"-"+Rt[e>>16&15|64]+Rt[e>>24&255]+"-"+Rt[t&63|128]+Rt[t>>8&255]+"-"+Rt[t>>16&255]+Rt[t>>24&255]+Rt[i&255]+Rt[i>>8&255]+Rt[i>>16&255]+Rt[i>>24&255]).toLowerCase()}function Ye(a,e,t){return Math.max(e,Math.min(t,a))}function Mr(a,e){return(a%e+e)%e}function wc(a,e,t,i,n){return i+(a-e)*(n-i)/(t-e)}function Ec(a,e,t){return a!==e?(t-a)/(e-a):0}function zn(a,e,t){return(1-t)*a+t*e}function Tc(a,e,t,i){return zn(a,e,1-Math.exp(-t*i))}function Ac(a,e=1){return e-Math.abs(Mr(a,e*2)-e)}function Rc(a,e,t){return a<=e?0:a>=t?1:(a=(a-e)/(t-e),a*a*(3-2*a))}function Cc(a,e,t){return a<=e?0:a>=t?1:(a=(a-e)/(t-e),a*a*a*(a*(a*6-15)+10))}function Pc(a,e){return a+Math.floor(Math.random()*(e-a+1))}function Dc(a,e){return a+Math.random()*(e-a)}function Lc(a){return a*(.5-Math.random())}function Ic(a){a!==void 0&&(Gr=a);let e=Gr+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Uc(a){return a*vn}function kc(a){return a*Gn}function Nc(a){return(a&a-1)===0&&a!==0}function Fc(a){return Math.pow(2,Math.ceil(Math.log(a)/Math.LN2))}function Bc(a){return Math.pow(2,Math.floor(Math.log(a)/Math.LN2))}function Oc(a,e,t,i,n){const s=Math.cos,r=Math.sin,o=s(t/2),l=r(t/2),c=s((e+i)/2),u=r((e+i)/2),d=s((e-i)/2),h=r((e-i)/2),f=s((i-e)/2),v=r((i-e)/2);switch(n){case"XYX":a.set(o*u,l*d,l*h,o*c);break;case"YZY":a.set(l*h,o*u,l*d,o*c);break;case"ZXZ":a.set(l*d,l*h,o*u,o*c);break;case"XZX":a.set(o*u,l*v,l*f,o*c);break;case"YXY":a.set(l*f,o*u,l*v,o*c);break;case"ZYZ":a.set(l*v,l*f,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function pn(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return a/4294967295;case Uint16Array:return a/65535;case Uint8Array:return a/255;case Int32Array:return Math.max(a/2147483647,-1);case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("Invalid component type.")}}function Ut(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return Math.round(a*4294967295);case Uint16Array:return Math.round(a*65535);case Uint8Array:return Math.round(a*255);case Int32Array:return Math.round(a*2147483647);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("Invalid component type.")}}const qe={DEG2RAD:vn,RAD2DEG:Gn,generateUUID:Cn,clamp:Ye,euclideanModulo:Mr,mapLinear:wc,inverseLerp:Ec,lerp:zn,damp:Tc,pingpong:Ac,smoothstep:Rc,smootherstep:Cc,randInt:Pc,randFloat:Dc,randFloatSpread:Lc,seededRandom:Ic,degToRad:Uc,radToDeg:kc,isPowerOfTwo:Nc,ceilPowerOfTwo:Fc,floorPowerOfTwo:Bc,setQuaternionFromProperEuler:Oc,normalize:Ut,denormalize:pn};class je{constructor(e=0,t=0){je.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ye(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),n=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*i-r*n+e.x,this.y=s*n+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Oe{constructor(e,t,i,n,s,r,o,l,c){Oe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,r,o,l,c)}set(e,t,i,n,s,r,o,l,c){const u=this.elements;return u[0]=e,u[1]=n,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=r,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,s=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],f=i[5],v=i[8],g=n[0],m=n[3],p=n[6],x=n[1],M=n[4],S=n[7],C=n[2],A=n[5],T=n[8];return s[0]=r*g+o*x+l*C,s[3]=r*m+o*M+l*A,s[6]=r*p+o*S+l*T,s[1]=c*g+u*x+d*C,s[4]=c*m+u*M+d*A,s[7]=c*p+u*S+d*T,s[2]=h*g+f*x+v*C,s[5]=h*m+f*M+v*A,s[8]=h*p+f*S+v*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*r*u-t*o*c-i*s*u+i*o*l+n*s*c-n*r*l}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*r-o*c,h=o*l-u*s,f=c*s-r*l,v=t*d+i*h+n*f;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/v;return e[0]=d*g,e[1]=(n*c-u*i)*g,e[2]=(o*i-n*r)*g,e[3]=h*g,e[4]=(u*t-n*l)*g,e[5]=(n*s-o*t)*g,e[6]=f*g,e[7]=(i*l-c*t)*g,e[8]=(r*t-i*s)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,s,r,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*r+c*o)+r+e,-n*c,n*l,-n*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ys.makeScale(e,t)),this}rotate(e){return this.premultiply(Ys.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ys.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ys=new Oe;function il(a){for(let e=a.length-1;e>=0;--e)if(a[e]>=65535)return!0;return!1}function ks(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function zc(){const a=ks("canvas");return a.style.display="block",a}const Vr={};function zi(a){a in Vr||(Vr[a]=!0,console.warn(a))}function Hc(a,e,t){return new Promise(function(i,n){function s(){switch(a.clientWaitSync(e,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:n();break;case a.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function Gc(a){const e=a.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Vc(a){const e=a.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Wr=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xr=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wc(){const a={enabled:!0,workingColorSpace:wn,spaces:{},convert:function(n,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===lt&&(n.r=xi(n.r),n.g=xi(n.g),n.b=xi(n.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===lt&&(n.r=xn(n.r),n.g=xn(n.g),n.b=xn(n.b))),n},fromWorkingColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},toWorkingColorSpace:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ci?Is:this.spaces[n].transfer},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,r){return n.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return a.define({[wn]:{primaries:e,whitePoint:i,transfer:Is,toXYZ:Wr,fromXYZ:Xr,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:$t},outputColorSpaceConfig:{drawingBufferColorSpace:$t}},[$t]:{primaries:e,whitePoint:i,transfer:lt,toXYZ:Wr,fromXYZ:Xr,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:$t}}}),a}const Qe=Wc();function xi(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function xn(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}let Qi;class Xc{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Qi===void 0&&(Qi=ks("canvas")),Qi.width=e.width,Qi.height=e.height;const i=Qi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Qi}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ks("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const n=i.getImageData(0,0,e.width,e.height),s=n.data;for(let r=0;r<s.length;r++)s[r]=xi(s[r]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(xi(t[i]/255)*255):t[i]=xi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let $c=0;class Sr{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$c++}),this.uuid=Cn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let r=0,o=n.length;r<o;r++)n[r].isDataTexture?s.push(Ks(n[r].image)):s.push(Ks(n[r]))}else s=Ks(n);i.url=s}return t||(e.images[this.uuid]=i),i}}function Ks(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?Xc.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let qc=0;class Ft extends Rn{constructor(e=Ft.DEFAULT_IMAGE,t=Ft.DEFAULT_MAPPING,i=Xi,n=Xi,s=oi,r=$i,o=ni,l=Mi,c=Ft.DEFAULT_ANISOTROPY,u=Ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qc++}),this.uuid=Cn(),this.name="",this.source=new Sr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new je(0,0),this.repeat=new je(1,1),this.center=new je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wo)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Na:e.x=e.x-Math.floor(e.x);break;case Xi:e.x=e.x<0?0:1;break;case Fa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Na:e.y=e.y-Math.floor(e.y);break;case Xi:e.y=e.y<0?0:1;break;case Fa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ft.DEFAULT_IMAGE=null;Ft.DEFAULT_MAPPING=Wo;Ft.DEFAULT_ANISOTROPY=1;class xt{constructor(e=0,t=0,i=0,n=1){xt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*n+r[12]*s,this.y=r[1]*t+r[5]*i+r[9]*n+r[13]*s,this.z=r[2]*t+r[6]*i+r[10]*n+r[14]*s,this.w=r[3]*t+r[7]*i+r[11]*n+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,s;const l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],v=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-g)<.01&&Math.abs(v-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+g)<.1&&Math.abs(v+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(c+1)/2,S=(f+1)/2,C=(p+1)/2,A=(u+h)/4,T=(d+g)/4,P=(v+m)/4;return M>S&&M>C?M<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(M),n=A/i,s=T/i):S>C?S<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(S),i=A/n,s=P/n):C<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(C),i=T/s,n=P/s),this.set(i,n,s,t),this}let x=Math.sqrt((m-v)*(m-v)+(d-g)*(d-g)+(h-u)*(h-u));return Math.abs(x)<.001&&(x=1),this.x=(m-v)/x,this.y=(d-g)/x,this.z=(h-u)/x,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Yc extends Rn{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t);const n={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new Ft(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const r=i.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const n=Object.assign({},e.textures[t].image);this.textures[t].source=new Sr(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yi extends Yc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class nl extends Ft{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=si,this.minFilter=si,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Kc extends Ft{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=si,this.minFilter=si,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Wn{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,s,r,o){let l=i[n+0],c=i[n+1],u=i[n+2],d=i[n+3];const h=s[r+0],f=s[r+1],v=s[r+2],g=s[r+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(o===1){e[t+0]=h,e[t+1]=f,e[t+2]=v,e[t+3]=g;return}if(d!==g||l!==h||c!==f||u!==v){let m=1-o;const p=l*h+c*f+u*v+d*g,x=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const C=Math.sqrt(M),A=Math.atan2(C,p*x);m=Math.sin(m*A)/C,o=Math.sin(o*A)/C}const S=o*x;if(l=l*m+h*S,c=c*m+f*S,u=u*m+v*S,d=d*m+g*S,m===1-o){const C=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=C,c*=C,u*=C,d*=C}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,n,s,r){const o=i[n],l=i[n+1],c=i[n+2],u=i[n+3],d=s[r],h=s[r+1],f=s[r+2],v=s[r+3];return e[t]=o*v+u*d+l*f-c*h,e[t+1]=l*v+u*h+c*d-o*f,e[t+2]=c*v+u*f+o*h-l*d,e[t+3]=u*v-o*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,n=e._y,s=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(n/2),d=o(s/2),h=l(i/2),f=l(n/2),v=l(s/2);switch(r){case"XYZ":this._x=h*u*d+c*f*v,this._y=c*f*d-h*u*v,this._z=c*u*v+h*f*d,this._w=c*u*d-h*f*v;break;case"YXZ":this._x=h*u*d+c*f*v,this._y=c*f*d-h*u*v,this._z=c*u*v-h*f*d,this._w=c*u*d+h*f*v;break;case"ZXY":this._x=h*u*d-c*f*v,this._y=c*f*d+h*u*v,this._z=c*u*v+h*f*d,this._w=c*u*d-h*f*v;break;case"ZYX":this._x=h*u*d-c*f*v,this._y=c*f*d+h*u*v,this._z=c*u*v-h*f*d,this._w=c*u*d+h*f*v;break;case"YZX":this._x=h*u*d+c*f*v,this._y=c*f*d+h*u*v,this._z=c*u*v-h*f*d,this._w=c*u*d-h*f*v;break;case"XZY":this._x=h*u*d-c*f*v,this._y=c*f*d-h*u*v,this._z=c*u*v+h*f*d,this._w=c*u*d+h*f*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],n=t[4],s=t[8],r=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=i+o+d;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(r-n)*f}else if(i>o&&i>d){const f=2*Math.sqrt(1+i-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(n+r)/f,this._z=(s+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-i-d);this._w=(s-c)/f,this._x=(n+r)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+d-i-o);this._w=(r-n)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,n=e._y,s=e._z,r=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+r*o+n*c-s*l,this._y=n*u+r*l+s*o-i*c,this._z=s*u+r*c+i*l-n*o,this._w=r*u-i*o-n*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,n=this._y,s=this._z,r=this._w;let o=r*e._w+i*e._x+n*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=r,this._x=i,this._y=n,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-t;return this._w=f*r+t*this._w,this._x=f*i+t*this._x,this._y=f*n+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),d=Math.sin((1-t)*u)/c,h=Math.sin(t*u)/c;return this._w=r*d+this._w*h,this._x=i*d+this._x*h,this._y=n*d+this._y*h,this._z=s*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class E{constructor(e=0,t=0,i=0){E.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($r.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($r.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*n,this.y=s[1]*t+s[4]*i+s[7]*n,this.z=s[2]*t+s[5]*i+s[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,s=e.elements,r=1/(s[3]*t+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*n+s[12])*r,this.y=(s[1]*t+s[5]*i+s[9]*n+s[13])*r,this.z=(s[2]*t+s[6]*i+s[10]*n+s[14])*r,this}applyQuaternion(e){const t=this.x,i=this.y,n=this.z,s=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*n-o*i),u=2*(o*t-s*n),d=2*(s*i-r*t);return this.x=t+l*c+r*d-o*u,this.y=i+l*u+o*c-s*d,this.z=n+l*d+s*u-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n,this.y=s[1]*t+s[5]*i+s[9]*n,this.z=s[2]*t+s[6]*i+s[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,n=e.y,s=e.z,r=t.x,o=t.y,l=t.z;return this.x=n*l-s*o,this.y=s*r-i*l,this.z=i*o-n*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Zs.copy(this).projectOnVector(e),this.sub(Zs)}reflect(e){return this.sub(Zs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ye(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Zs=new E,$r=new Wn;class Xn{constructor(e=new E(1/0,1/0,1/0),t=new E(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(jt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(jt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=jt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,jt):jt.fromBufferAttribute(s,r),jt.applyMatrix4(e.matrixWorld),this.expandByPoint(jt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qn.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Qn.copy(i.boundingBox)),Qn.applyMatrix4(e.matrixWorld),this.union(Qn)}const n=e.children;for(let s=0,r=n.length;s<r;s++)this.expandByObject(n[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,jt),jt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(In),es.subVectors(this.max,In),en.subVectors(e.a,In),tn.subVectors(e.b,In),nn.subVectors(e.c,In),bi.subVectors(tn,en),wi.subVectors(nn,tn),Ui.subVectors(en,nn);let t=[0,-bi.z,bi.y,0,-wi.z,wi.y,0,-Ui.z,Ui.y,bi.z,0,-bi.x,wi.z,0,-wi.x,Ui.z,0,-Ui.x,-bi.y,bi.x,0,-wi.y,wi.x,0,-Ui.y,Ui.x,0];return!js(t,en,tn,nn,es)||(t=[1,0,0,0,1,0,0,0,1],!js(t,en,tn,nn,es))?!1:(ts.crossVectors(bi,wi),t=[ts.x,ts.y,ts.z],js(t,en,tn,nn,es))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,jt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(jt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const hi=[new E,new E,new E,new E,new E,new E,new E,new E],jt=new E,Qn=new Xn,en=new E,tn=new E,nn=new E,bi=new E,wi=new E,Ui=new E,In=new E,es=new E,ts=new E,ki=new E;function js(a,e,t,i,n){for(let s=0,r=a.length-3;s<=r;s+=3){ki.fromArray(a,s);const o=n.x*Math.abs(ki.x)+n.y*Math.abs(ki.y)+n.z*Math.abs(ki.z),l=e.dot(ki),c=t.dot(ki),u=i.dot(ki);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Zc=new Xn,Un=new E,Js=new E;class zs{constructor(e=new E,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Zc.setFromPoints(e).getCenter(i);let n=0;for(let s=0,r=e.length;s<r;s++)n=Math.max(n,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Un.subVectors(e,this.center);const t=Un.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(Un,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Js.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Un.copy(e.center).add(Js)),this.expandByPoint(Un.copy(e.center).sub(Js))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const di=new E,Qs=new E,is=new E,Ei=new E,ea=new E,ns=new E,ta=new E;class sl{constructor(e=new E,t=new E(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(di.copy(this.origin).addScaledVector(this.direction,t),di.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){Qs.copy(e).add(t).multiplyScalar(.5),is.copy(t).sub(e).normalize(),Ei.copy(this.origin).sub(Qs);const s=e.distanceTo(t)*.5,r=-this.direction.dot(is),o=Ei.dot(this.direction),l=-Ei.dot(is),c=Ei.lengthSq(),u=Math.abs(1-r*r);let d,h,f,v;if(u>0)if(d=r*l-o,h=r*o-l,v=s*u,d>=0)if(h>=-v)if(h<=v){const g=1/u;d*=g,h*=g,f=d*(d+r*h+2*o)+h*(r*d+h+2*l)+c}else h=s,d=Math.max(0,-(r*h+o)),f=-d*d+h*(h+2*l)+c;else h=-s,d=Math.max(0,-(r*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-v?(d=Math.max(0,-(-r*s+o)),h=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c):h<=v?(d=0,h=Math.min(Math.max(-s,-l),s),f=h*(h+2*l)+c):(d=Math.max(0,-(r*s+o)),h=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c);else h=r>0?-s:s,d=Math.max(0,-(r*h+o)),f=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(Qs).addScaledVector(is,h),f}intersectSphere(e,t){di.subVectors(e.center,this.origin);const i=di.dot(this.direction),n=di.dot(di)-i*i,s=e.radius*e.radius;if(n>s)return null;const r=Math.sqrt(s-n),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,s,r,o,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,n=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,n=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,r=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,r=(e.min.y-h.y)*u),i>r||s>n||((s>i||isNaN(i))&&(i=s),(r<n||isNaN(n))&&(n=r),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,di)!==null}intersectTriangle(e,t,i,n,s){ea.subVectors(t,e),ns.subVectors(i,e),ta.crossVectors(ea,ns);let r=this.direction.dot(ta),o;if(r>0){if(n)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Ei.subVectors(this.origin,e);const l=o*this.direction.dot(ns.crossVectors(Ei,ns));if(l<0)return null;const c=o*this.direction.dot(ea.cross(Ei));if(c<0||l+c>r)return null;const u=-o*Ei.dot(ta);return u<0?null:this.at(u/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class vt{constructor(e,t,i,n,s,r,o,l,c,u,d,h,f,v,g,m){vt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,r,o,l,c,u,d,h,f,v,g,m)}set(e,t,i,n,s,r,o,l,c,u,d,h,f,v,g,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=n,p[1]=s,p[5]=r,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=v,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new vt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,n=1/sn.setFromMatrixColumn(e,0).length(),s=1/sn.setFromMatrixColumn(e,1).length(),r=1/sn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,n=e.y,s=e.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const h=r*u,f=r*d,v=o*u,g=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+v*c,t[5]=h-g*c,t[9]=-o*l,t[2]=g-h*c,t[6]=v+f*c,t[10]=r*l}else if(e.order==="YXZ"){const h=l*u,f=l*d,v=c*u,g=c*d;t[0]=h+g*o,t[4]=v*o-f,t[8]=r*c,t[1]=r*d,t[5]=r*u,t[9]=-o,t[2]=f*o-v,t[6]=g+h*o,t[10]=r*l}else if(e.order==="ZXY"){const h=l*u,f=l*d,v=c*u,g=c*d;t[0]=h-g*o,t[4]=-r*d,t[8]=v+f*o,t[1]=f+v*o,t[5]=r*u,t[9]=g-h*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){const h=r*u,f=r*d,v=o*u,g=o*d;t[0]=l*u,t[4]=v*c-f,t[8]=h*c+g,t[1]=l*d,t[5]=g*c+h,t[9]=f*c-v,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){const h=r*l,f=r*c,v=o*l,g=o*c;t[0]=l*u,t[4]=g-h*d,t[8]=v*d+f,t[1]=d,t[5]=r*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*d+v,t[10]=h-g*d}else if(e.order==="XZY"){const h=r*l,f=r*c,v=o*l,g=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+g,t[5]=r*u,t[9]=f*d-v,t[2]=v*d-f,t[6]=o*u,t[10]=g*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jc,e,Jc)}lookAt(e,t,i){const n=this.elements;return Ht.subVectors(e,t),Ht.lengthSq()===0&&(Ht.z=1),Ht.normalize(),Ti.crossVectors(i,Ht),Ti.lengthSq()===0&&(Math.abs(i.z)===1?Ht.x+=1e-4:Ht.z+=1e-4,Ht.normalize(),Ti.crossVectors(i,Ht)),Ti.normalize(),ss.crossVectors(Ht,Ti),n[0]=Ti.x,n[4]=ss.x,n[8]=Ht.x,n[1]=Ti.y,n[5]=ss.y,n[9]=Ht.y,n[2]=Ti.z,n[6]=ss.z,n[10]=Ht.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,s=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],f=i[13],v=i[2],g=i[6],m=i[10],p=i[14],x=i[3],M=i[7],S=i[11],C=i[15],A=n[0],T=n[4],P=n[8],b=n[12],_=n[1],D=n[5],U=n[9],N=n[13],B=n[2],G=n[6],z=n[10],X=n[14],O=n[3],oe=n[7],pe=n[11],we=n[15];return s[0]=r*A+o*_+l*B+c*O,s[4]=r*T+o*D+l*G+c*oe,s[8]=r*P+o*U+l*z+c*pe,s[12]=r*b+o*N+l*X+c*we,s[1]=u*A+d*_+h*B+f*O,s[5]=u*T+d*D+h*G+f*oe,s[9]=u*P+d*U+h*z+f*pe,s[13]=u*b+d*N+h*X+f*we,s[2]=v*A+g*_+m*B+p*O,s[6]=v*T+g*D+m*G+p*oe,s[10]=v*P+g*U+m*z+p*pe,s[14]=v*b+g*N+m*X+p*we,s[3]=x*A+M*_+S*B+C*O,s[7]=x*T+M*D+S*G+C*oe,s[11]=x*P+M*U+S*z+C*pe,s[15]=x*b+M*N+S*X+C*we,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],n=e[8],s=e[12],r=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],v=e[3],g=e[7],m=e[11],p=e[15];return v*(+s*l*d-n*c*d-s*o*h+i*c*h+n*o*f-i*l*f)+g*(+t*l*f-t*c*h+s*r*h-n*r*f+n*c*u-s*l*u)+m*(+t*c*d-t*o*f-s*r*d+i*r*f+s*o*u-i*c*u)+p*(-n*o*u-t*l*d+t*o*h+n*r*d-i*r*h+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],v=e[12],g=e[13],m=e[14],p=e[15],x=d*m*c-g*h*c+g*l*f-o*m*f-d*l*p+o*h*p,M=v*h*c-u*m*c-v*l*f+r*m*f+u*l*p-r*h*p,S=u*g*c-v*d*c+v*o*f-r*g*f-u*o*p+r*d*p,C=v*d*l-u*g*l-v*o*h+r*g*h+u*o*m-r*d*m,A=t*x+i*M+n*S+s*C;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/A;return e[0]=x*T,e[1]=(g*h*s-d*m*s-g*n*f+i*m*f+d*n*p-i*h*p)*T,e[2]=(o*m*s-g*l*s+g*n*c-i*m*c-o*n*p+i*l*p)*T,e[3]=(d*l*s-o*h*s-d*n*c+i*h*c+o*n*f-i*l*f)*T,e[4]=M*T,e[5]=(u*m*s-v*h*s+v*n*f-t*m*f-u*n*p+t*h*p)*T,e[6]=(v*l*s-r*m*s-v*n*c+t*m*c+r*n*p-t*l*p)*T,e[7]=(r*h*s-u*l*s+u*n*c-t*h*c-r*n*f+t*l*f)*T,e[8]=S*T,e[9]=(v*d*s-u*g*s-v*i*f+t*g*f+u*i*p-t*d*p)*T,e[10]=(r*g*s-v*o*s+v*i*c-t*g*c-r*i*p+t*o*p)*T,e[11]=(u*o*s-r*d*s-u*i*c+t*d*c+r*i*f-t*o*f)*T,e[12]=C*T,e[13]=(u*g*n-v*d*n+v*i*h-t*g*h-u*i*m+t*d*m)*T,e[14]=(v*o*n-r*g*n-v*i*l+t*g*l+r*i*m-t*o*m)*T,e[15]=(r*d*n-u*o*n+u*i*l-t*d*l-r*i*h+t*o*h)*T,this}scale(e){const t=this.elements,i=e.x,n=e.y,s=e.z;return t[0]*=i,t[4]*=n,t[8]*=s,t[1]*=i,t[5]*=n,t[9]*=s,t[2]*=i,t[6]*=n,t[10]*=s,t[3]*=i,t[7]*=n,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),n=Math.sin(t),s=1-i,r=e.x,o=e.y,l=e.z,c=s*r,u=s*o;return this.set(c*r+i,c*o-n*l,c*l+n*o,0,c*o+n*l,u*o+i,u*l-n*r,0,c*l-n*o,u*l+n*r,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,s,r){return this.set(1,i,s,0,e,1,r,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){const n=this.elements,s=t._x,r=t._y,o=t._z,l=t._w,c=s+s,u=r+r,d=o+o,h=s*c,f=s*u,v=s*d,g=r*u,m=r*d,p=o*d,x=l*c,M=l*u,S=l*d,C=i.x,A=i.y,T=i.z;return n[0]=(1-(g+p))*C,n[1]=(f+S)*C,n[2]=(v-M)*C,n[3]=0,n[4]=(f-S)*A,n[5]=(1-(h+p))*A,n[6]=(m+x)*A,n[7]=0,n[8]=(v+M)*T,n[9]=(m-x)*T,n[10]=(1-(h+g))*T,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){const n=this.elements;let s=sn.set(n[0],n[1],n[2]).length();const r=sn.set(n[4],n[5],n[6]).length(),o=sn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),e.x=n[12],e.y=n[13],e.z=n[14],Jt.copy(this);const c=1/s,u=1/r,d=1/o;return Jt.elements[0]*=c,Jt.elements[1]*=c,Jt.elements[2]*=c,Jt.elements[4]*=u,Jt.elements[5]*=u,Jt.elements[6]*=u,Jt.elements[8]*=d,Jt.elements[9]*=d,Jt.elements[10]*=d,t.setFromRotationMatrix(Jt),i.x=s,i.y=r,i.z=o,this}makePerspective(e,t,i,n,s,r,o=vi){const l=this.elements,c=2*s/(t-e),u=2*s/(i-n),d=(t+e)/(t-e),h=(i+n)/(i-n);let f,v;if(o===vi)f=-(r+s)/(r-s),v=-2*r*s/(r-s);else if(o===Us)f=-r/(r-s),v=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,s,r,o=vi){const l=this.elements,c=1/(t-e),u=1/(i-n),d=1/(r-s),h=(t+e)*c,f=(i+n)*u;let v,g;if(o===vi)v=(r+s)*d,g=-2*d;else if(o===Us)v=s*d,g=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=g,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const sn=new E,Jt=new vt,jc=new E(0,0,0),Jc=new E(1,1,1),Ti=new E,ss=new E,Ht=new E,qr=new vt,Yr=new Wn;class li{constructor(e=0,t=0,i=0,n=li.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const n=e.elements,s=n[0],r=n[4],o=n[8],l=n[1],c=n[5],u=n[9],d=n[2],h=n[6],f=n[10];switch(t){case"XYZ":this._y=Math.asin(Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ye(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ye(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return qr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qr,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yr.setFromEuler(this),this.setFromQuaternion(Yr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}li.DEFAULT_ORDER="XYZ";class al{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Qc=0;const Kr=new E,an=new Wn,ui=new vt,as=new E,kn=new E,eh=new E,th=new Wn,Zr=new E(1,0,0),jr=new E(0,1,0),Jr=new E(0,0,1),Qr={type:"added"},ih={type:"removed"},rn={type:"childadded",child:null},ia={type:"childremoved",child:null};class Ot extends Rn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qc++}),this.uuid=Cn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ot.DEFAULT_UP.clone();const e=new E,t=new li,i=new Wn,n=new E(1,1,1);function s(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new vt},normalMatrix:{value:new Oe}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=Ot.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new al,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return an.setFromAxisAngle(e,t),this.quaternion.multiply(an),this}rotateOnWorldAxis(e,t){return an.setFromAxisAngle(e,t),this.quaternion.premultiply(an),this}rotateX(e){return this.rotateOnAxis(Zr,e)}rotateY(e){return this.rotateOnAxis(jr,e)}rotateZ(e){return this.rotateOnAxis(Jr,e)}translateOnAxis(e,t){return Kr.copy(e).applyQuaternion(this.quaternion),this.position.add(Kr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zr,e)}translateY(e){return this.translateOnAxis(jr,e)}translateZ(e){return this.translateOnAxis(Jr,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?as.copy(e):as.set(e,t,i);const n=this.parent;this.updateWorldMatrix(!0,!1),kn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(kn,as,this.up):ui.lookAt(as,kn,this.up),this.quaternion.setFromRotationMatrix(ui),n&&(ui.extractRotation(n.matrixWorld),an.setFromRotationMatrix(ui),this.quaternion.premultiply(an.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qr),rn.child=e,this.dispatchEvent(rn),rn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ih),ia.child=e,this.dispatchEvent(ia),ia.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qr),rn.child=e,this.dispatchEvent(rn),rn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){const r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const n=this.children;for(let s=0,r=n.length;s<r;s++)n[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kn,e,eh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kn,th,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const n=this.children;for(let s=0,r=n.length;s<r;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));n.material=o}else n.material=s(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];n.animations.push(s(e.animations,l))}}if(t){const o=r(e.geometries),l=r(e.materials),c=r(e.textures),u=r(e.images),d=r(e.shapes),h=r(e.skeletons),f=r(e.animations),v=r(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),v.length>0&&(i.nodes=v)}return i.object=n,i;function r(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const n=e.children[i];this.add(n.clone())}return this}}Ot.DEFAULT_UP=new E(0,1,0);Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Qt=new E,pi=new E,na=new E,fi=new E,on=new E,ln=new E,eo=new E,sa=new E,aa=new E,ra=new E,oa=new xt,la=new xt,ca=new xt;class Yt{constructor(e=new E,t=new E,i=new E){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),Qt.subVectors(e,t),n.cross(Qt);const s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(e,t,i,n,s){Qt.subVectors(n,t),pi.subVectors(i,t),na.subVectors(e,t);const r=Qt.dot(Qt),o=Qt.dot(pi),l=Qt.dot(na),c=pi.dot(pi),u=pi.dot(na),d=r*c-o*o;if(d===0)return s.set(0,0,0),null;const h=1/d,f=(c*l-o*u)*h,v=(r*u-o*l)*h;return s.set(1-f-v,v,f)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(e,t,i,n,s,r,o,l){return this.getBarycoord(e,t,i,n,fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,fi.x),l.addScaledVector(r,fi.y),l.addScaledVector(o,fi.z),l)}static getInterpolatedAttribute(e,t,i,n,s,r){return oa.setScalar(0),la.setScalar(0),ca.setScalar(0),oa.fromBufferAttribute(e,t),la.fromBufferAttribute(e,i),ca.fromBufferAttribute(e,n),r.setScalar(0),r.addScaledVector(oa,s.x),r.addScaledVector(la,s.y),r.addScaledVector(ca,s.z),r}static isFrontFacing(e,t,i,n){return Qt.subVectors(i,t),pi.subVectors(e,t),Qt.cross(pi).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qt.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Qt.cross(pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Yt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Yt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,s){return Yt.getInterpolation(e,this.a,this.b,this.c,t,i,n,s)}containsPoint(e){return Yt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Yt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,n=this.b,s=this.c;let r,o;on.subVectors(n,i),ln.subVectors(s,i),sa.subVectors(e,i);const l=on.dot(sa),c=ln.dot(sa);if(l<=0&&c<=0)return t.copy(i);aa.subVectors(e,n);const u=on.dot(aa),d=ln.dot(aa);if(u>=0&&d<=u)return t.copy(n);const h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return r=l/(l-u),t.copy(i).addScaledVector(on,r);ra.subVectors(e,s);const f=on.dot(ra),v=ln.dot(ra);if(v>=0&&f<=v)return t.copy(s);const g=f*c-l*v;if(g<=0&&c>=0&&v<=0)return o=c/(c-v),t.copy(i).addScaledVector(ln,o);const m=u*v-f*d;if(m<=0&&d-u>=0&&f-v>=0)return eo.subVectors(s,n),o=(d-u)/(d-u+(f-v)),t.copy(n).addScaledVector(eo,o);const p=1/(m+g+h);return r=g*p,o=h*p,t.copy(i).addScaledVector(on,r).addScaledVector(ln,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const rl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},rs={h:0,s:0,l:0};function ha(a,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?a+(e-a)*6*t:t<1/2?e:t<2/3?a+(e-a)*6*(2/3-t):a}class et{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.toWorkingColorSpace(this,t),this}setRGB(e,t,i,n=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=i,Qe.toWorkingColorSpace(this,n),this}setHSL(e,t,i,n=Qe.workingColorSpace){if(e=Mr(e,1),t=Ye(t,0,1),i=Ye(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,r=2*i-s;this.r=ha(r,s,e+1/3),this.g=ha(r,s,e),this.b=ha(r,s,e-1/3)}return Qe.toWorkingColorSpace(this,n),this}setStyle(e,t=$t){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const r=n[1],o=n[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=n[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$t){const i=rl[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xi(e.r),this.g=xi(e.g),this.b=xi(e.b),this}copyLinearToSRGB(e){return this.r=xn(e.r),this.g=xn(e.g),this.b=xn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$t){return Qe.fromWorkingColorSpace(Ct.copy(this),e),Math.round(Ye(Ct.r*255,0,255))*65536+Math.round(Ye(Ct.g*255,0,255))*256+Math.round(Ye(Ct.b*255,0,255))}getHexString(e=$t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.fromWorkingColorSpace(Ct.copy(this),t);const i=Ct.r,n=Ct.g,s=Ct.b,r=Math.max(i,n,s),o=Math.min(i,n,s);let l,c;const u=(o+r)/2;if(o===r)l=0,c=0;else{const d=r-o;switch(c=u<=.5?d/(r+o):d/(2-r-o),r){case i:l=(n-s)/d+(n<s?6:0);break;case n:l=(s-i)/d+2;break;case s:l=(i-n)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Qe.workingColorSpace){return Qe.fromWorkingColorSpace(Ct.copy(this),t),e.r=Ct.r,e.g=Ct.g,e.b=Ct.b,e}getStyle(e=$t){Qe.fromWorkingColorSpace(Ct.copy(this),e);const t=Ct.r,i=Ct.g,n=Ct.b;return e!==$t?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(Ai),this.setHSL(Ai.h+e,Ai.s+t,Ai.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ai),e.getHSL(rs);const i=zn(Ai.h,rs.h,t),n=zn(Ai.s,rs.s,t),s=zn(Ai.l,rs.l,t);return this.setHSL(i,n,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,n=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*n,this.g=s[1]*t+s[4]*i+s[7]*n,this.b=s[2]*t+s[5]*i+s[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ct=new et;et.NAMES=rl;let nh=0;class $n extends Rn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nh++}),this.uuid=Cn(),this.name="",this.type="Material",this.blending=mn,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ea,this.blendDst=Ta,this.blendEquation=Vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=_n,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Or,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ji,this.stencilZFail=Ji,this.stencilZPass=Ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const n=this[t];if(n===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==mn&&(i.blending=this.blending),this.side!==_i&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ea&&(i.blendSrc=this.blendSrc),this.blendDst!==Ta&&(i.blendDst=this.blendDst),this.blendEquation!==Vi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==_n&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Or&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ji&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ji&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ji&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){const r=[];for(const o in s){const l=s[o];delete l.metadata,r.push(l)}return r}if(t){const s=n(e.textures),r=n(e.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const n=t.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class dt extends $n{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=Vo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Mt=new E,os=new je;let sh=0;class Lt{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=zr,this.updateRanges=[],this.gpuType=gi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)os.fromBufferAttribute(this,t),os.applyMatrix3(e),this.setXY(t,os.x,os.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix3(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix4(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.applyNormalMatrix(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.transformDirection(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=pn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ut(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=pn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=pn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=pn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=pn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array),n=Ut(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array),n=Ut(n,this.array),s=Ut(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==zr&&(e.usage=this.usage),e}}class ol extends Lt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class ll extends Lt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Ie extends Lt{constructor(e,t,i){super(new Float32Array(e),t,i)}}let ah=0;const Xt=new vt,da=new Ot,cn=new E,Gt=new Xn,Nn=new Xn,bt=new E;class Ve extends Rn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ah++}),this.uuid=Cn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(il(e)?ll:ol)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Oe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Xt.makeRotationFromQuaternion(e),this.applyMatrix4(Xt),this}rotateX(e){return Xt.makeRotationX(e),this.applyMatrix4(Xt),this}rotateY(e){return Xt.makeRotationY(e),this.applyMatrix4(Xt),this}rotateZ(e){return Xt.makeRotationZ(e),this.applyMatrix4(Xt),this}translate(e,t,i){return Xt.makeTranslation(e,t,i),this.applyMatrix4(Xt),this}scale(e,t,i){return Xt.makeScale(e,t,i),this.applyMatrix4(Xt),this}lookAt(e){return da.lookAt(e),da.updateMatrix(),this.applyMatrix4(da.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cn).negate(),this.translate(cn.x,cn.y,cn.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let n=0,s=e.length;n<s;n++){const r=e[n];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Ie(i,3))}else{const i=Math.min(e.length,t.count);for(let n=0;n<i;n++){const s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new E(-1/0,-1/0,-1/0),new E(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){const s=t[i];Gt.setFromBufferAttribute(s),this.morphTargetsRelative?(bt.addVectors(this.boundingBox.min,Gt.min),this.boundingBox.expandByPoint(bt),bt.addVectors(this.boundingBox.max,Gt.max),this.boundingBox.expandByPoint(bt)):(this.boundingBox.expandByPoint(Gt.min),this.boundingBox.expandByPoint(Gt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new E,1/0);return}if(e){const i=this.boundingSphere.center;if(Gt.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){const o=t[s];Nn.setFromBufferAttribute(o),this.morphTargetsRelative?(bt.addVectors(Gt.min,Nn.min),Gt.expandByPoint(bt),bt.addVectors(Gt.max,Nn.max),Gt.expandByPoint(bt)):(Gt.expandByPoint(Nn.min),Gt.expandByPoint(Nn.max))}Gt.getCenter(i);let n=0;for(let s=0,r=e.count;s<r;s++)bt.fromBufferAttribute(e,s),n=Math.max(n,i.distanceToSquared(bt));if(t)for(let s=0,r=t.length;s<r;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)bt.fromBufferAttribute(o,c),l&&(cn.fromBufferAttribute(e,c),bt.add(cn)),n=Math.max(n,i.distanceToSquared(bt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,n=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Lt(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<i.count;P++)o[P]=new E,l[P]=new E;const c=new E,u=new E,d=new E,h=new je,f=new je,v=new je,g=new E,m=new E;function p(P,b,_){c.fromBufferAttribute(i,P),u.fromBufferAttribute(i,b),d.fromBufferAttribute(i,_),h.fromBufferAttribute(s,P),f.fromBufferAttribute(s,b),v.fromBufferAttribute(s,_),u.sub(c),d.sub(c),f.sub(h),v.sub(h);const D=1/(f.x*v.y-v.x*f.y);isFinite(D)&&(g.copy(u).multiplyScalar(v.y).addScaledVector(d,-f.y).multiplyScalar(D),m.copy(d).multiplyScalar(f.x).addScaledVector(u,-v.x).multiplyScalar(D),o[P].add(g),o[b].add(g),o[_].add(g),l[P].add(m),l[b].add(m),l[_].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let P=0,b=x.length;P<b;++P){const _=x[P],D=_.start,U=_.count;for(let N=D,B=D+U;N<B;N+=3)p(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const M=new E,S=new E,C=new E,A=new E;function T(P){C.fromBufferAttribute(n,P),A.copy(C);const b=o[P];M.copy(b),M.sub(C.multiplyScalar(C.dot(b))).normalize(),S.crossVectors(A,b);const D=S.dot(l[P])<0?-1:1;r.setXYZW(P,M.x,M.y,M.z,D)}for(let P=0,b=x.length;P<b;++P){const _=x[P],D=_.start,U=_.count;for(let N=D,B=D+U;N<B;N+=3)T(e.getX(N+0)),T(e.getX(N+1)),T(e.getX(N+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Lt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);const n=new E,s=new E,r=new E,o=new E,l=new E,c=new E,u=new E,d=new E;if(e)for(let h=0,f=e.count;h<f;h+=3){const v=e.getX(h+0),g=e.getX(h+1),m=e.getX(h+2);n.fromBufferAttribute(t,v),s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,m),u.subVectors(r,s),d.subVectors(n,s),u.cross(d),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)n.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),r.fromBufferAttribute(t,h+2),u.subVectors(r,s),d.subVectors(n,s),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)bt.fromBufferAttribute(e,t),bt.normalize(),e.setXYZ(t,bt.x,bt.y,bt.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u);let f=0,v=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?f=l[g]*o.data.stride+o.offset:f=l[g]*u;for(let p=0;p<u;p++)h[v++]=c[f++]}return new Lt(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ve,i=this.index.array,n=this.attributes;for(const o in n){const l=n[o],c=e(l,i);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,d=c.length;u<d;u++){const h=c[u],f=e(h,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const n={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){const f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(n[l]=u,s=!0)}s&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const n=e.attributes;for(const c in n){const u=n[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],d=s[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,u=r.length;c<u;c++){const d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const to=new vt,Ni=new sl,ls=new zs,io=new E,cs=new E,hs=new E,ds=new E,ua=new E,us=new E,no=new E,ps=new E;class Ge extends Ot{constructor(e=new Ve,t=new dt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){const o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,r=i.morphTargetsRelative;t.fromBufferAttribute(n,e);const o=this.morphTargetInfluences;if(s&&o){us.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],d=s[l];u!==0&&(ua.fromBufferAttribute(d,e),r?us.addScaledVector(ua,u):us.addScaledVector(ua.sub(t),u))}t.add(us)}return t}raycast(e,t){const i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ls.copy(i.boundingSphere),ls.applyMatrix4(s),Ni.copy(e.ray).recast(e.near),!(ls.containsPoint(Ni.origin)===!1&&(Ni.intersectSphere(ls,io)===null||Ni.origin.distanceToSquared(io)>(e.far-e.near)**2))&&(to.copy(s).invert(),Ni.copy(e.ray).applyMatrix4(to),!(i.boundingBox!==null&&Ni.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ni)))}_computeIntersections(e,t,i){let n;const s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(r))for(let v=0,g=h.length;v<g;v++){const m=h[v],p=r[m.materialIndex],x=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let S=x,C=M;S<C;S+=3){const A=o.getX(S),T=o.getX(S+1),P=o.getX(S+2);n=fs(this,p,e,i,c,u,d,A,T,P),n&&(n.faceIndex=Math.floor(S/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{const v=Math.max(0,f.start),g=Math.min(o.count,f.start+f.count);for(let m=v,p=g;m<p;m+=3){const x=o.getX(m),M=o.getX(m+1),S=o.getX(m+2);n=fs(this,r,e,i,c,u,d,x,M,S),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}else if(l!==void 0)if(Array.isArray(r))for(let v=0,g=h.length;v<g;v++){const m=h[v],p=r[m.materialIndex],x=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let S=x,C=M;S<C;S+=3){const A=S,T=S+1,P=S+2;n=fs(this,p,e,i,c,u,d,A,T,P),n&&(n.faceIndex=Math.floor(S/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{const v=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=v,p=g;m<p;m+=3){const x=m,M=m+1,S=m+2;n=fs(this,r,e,i,c,u,d,x,M,S),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}}}function rh(a,e,t,i,n,s,r,o){let l;if(e.side===Nt?l=i.intersectTriangle(r,s,n,!0,o):l=i.intersectTriangle(n,s,r,e.side===_i,o),l===null)return null;ps.copy(o),ps.applyMatrix4(a.matrixWorld);const c=t.ray.origin.distanceTo(ps);return c<t.near||c>t.far?null:{distance:c,point:ps.clone(),object:a}}function fs(a,e,t,i,n,s,r,o,l,c){a.getVertexPosition(o,cs),a.getVertexPosition(l,hs),a.getVertexPosition(c,ds);const u=rh(a,e,t,i,cs,hs,ds,no);if(u){const d=new E;Yt.getBarycoord(no,cs,hs,ds,d),n&&(u.uv=Yt.getInterpolatedAttribute(n,o,l,c,d,new je)),s&&(u.uv1=Yt.getInterpolatedAttribute(s,o,l,c,d,new je)),r&&(u.normal=Yt.getInterpolatedAttribute(r,o,l,c,d,new E),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new E,materialIndex:0};Yt.getNormal(cs,hs,ds,h.normal),u.face=h,u.barycoord=d}return u}class ot extends Ve{constructor(e=1,t=1,i=1,n=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:s,depthSegments:r};const o=this;n=Math.floor(n),s=Math.floor(s),r=Math.floor(r);const l=[],c=[],u=[],d=[];let h=0,f=0;v("z","y","x",-1,-1,i,t,e,r,s,0),v("z","y","x",1,-1,i,t,-e,r,s,1),v("x","z","y",1,1,e,i,t,n,r,2),v("x","z","y",1,-1,e,i,-t,n,r,3),v("x","y","z",1,-1,e,t,i,n,s,4),v("x","y","z",-1,-1,e,t,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new Ie(c,3)),this.setAttribute("normal",new Ie(u,3)),this.setAttribute("uv",new Ie(d,2));function v(g,m,p,x,M,S,C,A,T,P,b){const _=S/T,D=C/P,U=S/2,N=C/2,B=A/2,G=T+1,z=P+1;let X=0,O=0;const oe=new E;for(let pe=0;pe<z;pe++){const we=pe*D-N;for(let Fe=0;Fe<G;Fe++){const st=Fe*_-U;oe[g]=st*x,oe[m]=we*M,oe[p]=B,c.push(oe.x,oe.y,oe.z),oe[g]=0,oe[m]=0,oe[p]=A>0?1:-1,u.push(oe.x,oe.y,oe.z),d.push(Fe/T),d.push(1-pe/P),X+=1}}for(let pe=0;pe<P;pe++)for(let we=0;we<T;we++){const Fe=h+we+G*pe,st=h+we+G*(pe+1),K=h+(we+1)+G*(pe+1),ce=h+(we+1)+G*pe;l.push(Fe,st,ce),l.push(st,K,ce),O+=6}o.addGroup(f,O,b),f+=O,h+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ot(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function En(a){const e={};for(const t in a){e[t]={};for(const i in a[t]){const n=a[t][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone():Array.isArray(n)?e[t][i]=n.slice():e[t][i]=n}}return e}function kt(a){const e={};for(let t=0;t<a.length;t++){const i=En(a[t]);for(const n in i)e[n]=i[n]}return e}function oh(a){const e=[];for(let t=0;t<a.length;t++)e.push(a[t].clone());return e}function cl(a){const e=a.getRenderTarget();return e===null?a.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}const lh={clone:En,merge:kt};var ch=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Si extends $n{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ch,this.fragmentShader=hh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=En(e.uniforms),this.uniformsGroups=oh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const n in this.uniforms){const r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:"m4",value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class hl extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=vi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ri=new E,so=new je,ao=new je;class qt extends hl{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Gn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(vn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Gn*2*Math.atan(Math.tan(vn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z),Ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z)}getViewSize(e,t){return this.getViewBounds(e,so,ao),t.subVectors(ao,so)}setViewOffset(e,t,i,n,s,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(vn*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,s=-.5*n;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*n/l,t-=r.offsetY*i/c,n*=r.width/l,i*=r.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const hn=-90,dn=1;class dh extends Ot{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new qt(hn,dn,e,t);n.layers=this.layers,this.add(n);const s=new qt(hn,dn,e,t);s.layers=this.layers,this.add(s);const r=new qt(hn,dn,e,t);r.layers=this.layers,this.add(r);const o=new qt(hn,dn,e,t);o.layers=this.layers,this.add(o);const l=new qt(hn,dn,e,t);l.layers=this.layers,this.add(l);const c=new qt(hn,dn,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,n,s,r,o,l]=t;for(const c of t)this.remove(c);if(e===vi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Us)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,r,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,n),e.render(t,s),e.setRenderTarget(i,1,n),e.render(t,r),e.setRenderTarget(i,2,n),e.render(t,o),e.setRenderTarget(i,3,n),e.render(t,l),e.setRenderTarget(i,4,n),e.render(t,c),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,n),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class dl extends Ft{constructor(e,t,i,n,s,r,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Mn,super(e,t,i,n,s,r,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class uh extends Yi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new dl(n,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:oi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new ot(5,5,5),s=new Si({name:"CubemapFromEquirect",uniforms:En(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Nt,blending:Pi});s.uniforms.tEquirect.value=t;const r=new Ge(n,s),o=t.minFilter;return t.minFilter===$i&&(t.minFilter=oi),new dh(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,i,n){const s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,n);e.setRenderTarget(s)}}class rt extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ph={type:"move"};class pa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new E,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new E),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new E,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new E),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,s=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const g of e.hand.values()){const m=t.getJointPose(g,i),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,v=.005;c.inputState.pinching&&h>f+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ph)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new rt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class fh extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new li,this.environmentIntensity=1,this.environmentRotation=new li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const fa=new E,mh=new E,gh=new Oe;class Hi{constructor(e=new E(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const n=fa.subVectors(i,t).cross(mh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(fa),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||gh.getNormalMatrix(e),n=this.coplanarPoint(fa).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Fi=new zs,ms=new E;class ul{constructor(e=new Hi,t=new Hi,i=new Hi,n=new Hi,s=new Hi,r=new Hi){this.planes=[e,t,i,n,s,r]}set(e,t,i,n,s,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(r),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=vi){const i=this.planes,n=e.elements,s=n[0],r=n[1],o=n[2],l=n[3],c=n[4],u=n[5],d=n[6],h=n[7],f=n[8],v=n[9],g=n[10],m=n[11],p=n[12],x=n[13],M=n[14],S=n[15];if(i[0].setComponents(l-s,h-c,m-f,S-p).normalize(),i[1].setComponents(l+s,h+c,m+f,S+p).normalize(),i[2].setComponents(l+r,h+u,m+v,S+x).normalize(),i[3].setComponents(l-r,h-u,m-v,S-x).normalize(),i[4].setComponents(l-o,h-d,m-g,S-M).normalize(),t===vi)i[5].setComponents(l+o,h+d,m+g,S+M).normalize();else if(t===Us)i[5].setComponents(o,d,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fi)}intersectsSprite(e){return Fi.center.set(0,0,0),Fi.radius=.7071067811865476,Fi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fi)}intersectsSphere(e){const t=this.planes,i=e.center,n=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const n=t[i];if(ms.x=n.normal.x>0?e.max.x:e.min.x,ms.y=n.normal.y>0?e.max.y:e.min.y,ms.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(ms)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ct extends $n{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ns=new E,Fs=new E,ro=new vt,Fn=new sl,gs=new zs,ma=new E,oo=new E;class qn extends Ot{constructor(e=new Ve,t=new ct){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let n=1,s=t.count;n<s;n++)Ns.fromBufferAttribute(t,n-1),Fs.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=Ns.distanceTo(Fs);e.setAttribute("lineDistance",new Ie(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,n=this.matrixWorld,s=e.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),gs.copy(i.boundingSphere),gs.applyMatrix4(n),gs.radius+=s,e.ray.intersectsSphere(gs)===!1)return;ro.copy(n).invert(),Fn.copy(e.ray).applyMatrix4(ro);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){const f=Math.max(0,r.start),v=Math.min(u.count,r.start+r.count);for(let g=f,m=v-1;g<m;g+=c){const p=u.getX(g),x=u.getX(g+1),M=vs(this,e,Fn,l,p,x,g);M&&t.push(M)}if(this.isLineLoop){const g=u.getX(v-1),m=u.getX(f),p=vs(this,e,Fn,l,g,m,v-1);p&&t.push(p)}}else{const f=Math.max(0,r.start),v=Math.min(h.count,r.start+r.count);for(let g=f,m=v-1;g<m;g+=c){const p=vs(this,e,Fn,l,g,g+1,g);p&&t.push(p)}if(this.isLineLoop){const g=vs(this,e,Fn,l,v-1,f,v-1);g&&t.push(g)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){const o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function vs(a,e,t,i,n,s,r){const o=a.geometry.attributes.position;if(Ns.fromBufferAttribute(o,n),Fs.fromBufferAttribute(o,s),t.distanceSqToSegment(Ns,Fs,ma,oo)>i)return;ma.applyMatrix4(a.matrixWorld);const c=e.ray.origin.distanceTo(ma);if(!(c<e.near||c>e.far))return{distance:c,point:oo.clone().applyMatrix4(a.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:a}}const lo=new E,co=new E;class pt extends qn{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let n=0,s=t.count;n<s;n+=2)lo.fromBufferAttribute(t,n),co.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+lo.distanceTo(co);e.setAttribute("lineDistance",new Ie(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class yr extends Ft{constructor(e,t,i,n,s,r,o,l,c){super(e,t,i,n,s,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class pl extends Ft{constructor(e,t,i,n,s,r,o,l,c,u=gn){if(u!==gn&&u!==bn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===gn&&(i=qi),i===void 0&&u===bn&&(i=yn),super(null,n,s,r,o,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:si,this.minFilter=l!==void 0?l:si,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Sr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class br extends Ve{constructor(e=1,t=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);const s=[],r=[],o=[],l=[],c=new E,u=new je;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){const f=i+d/t*n;c.x=e*Math.cos(f),c.y=e*Math.sin(f),r.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(r[h]/e+1)/2,u.y=(r[h+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Ie(r,3)),this.setAttribute("normal",new Ie(o,3)),this.setAttribute("uv",new Ie(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new br(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class wt extends Ve{constructor(e=1,t=1,i=1,n=32,s=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l};const c=this;n=Math.floor(n),s=Math.floor(s);const u=[],d=[],h=[],f=[];let v=0;const g=[],m=i/2;let p=0;x(),r===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Ie(d,3)),this.setAttribute("normal",new Ie(h,3)),this.setAttribute("uv",new Ie(f,2));function x(){const S=new E,C=new E;let A=0;const T=(t-e)/i;for(let P=0;P<=s;P++){const b=[],_=P/s,D=_*(t-e)+e;for(let U=0;U<=n;U++){const N=U/n,B=N*l+o,G=Math.sin(B),z=Math.cos(B);C.x=D*G,C.y=-_*i+m,C.z=D*z,d.push(C.x,C.y,C.z),S.set(G,T,z).normalize(),h.push(S.x,S.y,S.z),f.push(N,1-_),b.push(v++)}g.push(b)}for(let P=0;P<n;P++)for(let b=0;b<s;b++){const _=g[b][P],D=g[b+1][P],U=g[b+1][P+1],N=g[b][P+1];(e>0||b!==0)&&(u.push(_,D,N),A+=3),(t>0||b!==s-1)&&(u.push(D,U,N),A+=3)}c.addGroup(p,A,0),p+=A}function M(S){const C=v,A=new je,T=new E;let P=0;const b=S===!0?e:t,_=S===!0?1:-1;for(let U=1;U<=n;U++)d.push(0,m*_,0),h.push(0,_,0),f.push(.5,.5),v++;const D=v;for(let U=0;U<=n;U++){const B=U/n*l+o,G=Math.cos(B),z=Math.sin(B);T.x=b*z,T.y=m*_,T.z=b*G,d.push(T.x,T.y,T.z),h.push(0,_,0),A.x=G*.5+.5,A.y=z*.5*_+.5,f.push(A.x,A.y),v++}for(let U=0;U<n;U++){const N=C+U,B=D+U;S===!0?u.push(B,B+1,N):u.push(B+1,B,N),P+=3}c.addGroup(p,P,S===!0?1:2),p+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ki extends wt{constructor(e=1,t=1,i=32,n=1,s=!1,r=0,o=Math.PI*2){super(0,e,t,i,n,s,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:r,thetaLength:o}}static fromJSON(e){return new Ki(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Hs extends Ve{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};const s=[],r=[];o(n),c(i),u(),this.setAttribute("position",new Ie(s,3)),this.setAttribute("normal",new Ie(s.slice(),3)),this.setAttribute("uv",new Ie(r,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const M=new E,S=new E,C=new E;for(let A=0;A<t.length;A+=3)f(t[A+0],M),f(t[A+1],S),f(t[A+2],C),l(M,S,C,x)}function l(x,M,S,C){const A=C+1,T=[];for(let P=0;P<=A;P++){T[P]=[];const b=x.clone().lerp(S,P/A),_=M.clone().lerp(S,P/A),D=A-P;for(let U=0;U<=D;U++)U===0&&P===A?T[P][U]=b:T[P][U]=b.clone().lerp(_,U/D)}for(let P=0;P<A;P++)for(let b=0;b<2*(A-P)-1;b++){const _=Math.floor(b/2);b%2===0?(h(T[P][_+1]),h(T[P+1][_]),h(T[P][_])):(h(T[P][_+1]),h(T[P+1][_+1]),h(T[P+1][_]))}}function c(x){const M=new E;for(let S=0;S<s.length;S+=3)M.x=s[S+0],M.y=s[S+1],M.z=s[S+2],M.normalize().multiplyScalar(x),s[S+0]=M.x,s[S+1]=M.y,s[S+2]=M.z}function u(){const x=new E;for(let M=0;M<s.length;M+=3){x.x=s[M+0],x.y=s[M+1],x.z=s[M+2];const S=m(x)/2/Math.PI+.5,C=p(x)/Math.PI+.5;r.push(S,1-C)}v(),d()}function d(){for(let x=0;x<r.length;x+=6){const M=r[x+0],S=r[x+2],C=r[x+4],A=Math.max(M,S,C),T=Math.min(M,S,C);A>.9&&T<.1&&(M<.2&&(r[x+0]+=1),S<.2&&(r[x+2]+=1),C<.2&&(r[x+4]+=1))}}function h(x){s.push(x.x,x.y,x.z)}function f(x,M){const S=x*3;M.x=e[S+0],M.y=e[S+1],M.z=e[S+2]}function v(){const x=new E,M=new E,S=new E,C=new E,A=new je,T=new je,P=new je;for(let b=0,_=0;b<s.length;b+=9,_+=6){x.set(s[b+0],s[b+1],s[b+2]),M.set(s[b+3],s[b+4],s[b+5]),S.set(s[b+6],s[b+7],s[b+8]),A.set(r[_+0],r[_+1]),T.set(r[_+2],r[_+3]),P.set(r[_+4],r[_+5]),C.copy(x).add(M).add(S).divideScalar(3);const D=m(C);g(A,_+0,x,D),g(T,_+2,M,D),g(P,_+4,S,D)}}function g(x,M,S,C){C<0&&x.x===1&&(r[M]=x.x-1),S.x===0&&S.z===0&&(r[M]=C/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hs(e.vertices,e.indices,e.radius,e.details)}}const xs=new E,_s=new E,ga=new E,Ms=new Yt;class Tn extends Ve{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const n=Math.pow(10,4),s=Math.cos(vn*t),r=e.getIndex(),o=e.getAttribute("position"),l=r?r.count:o.count,c=[0,0,0],u=["a","b","c"],d=new Array(3),h={},f=[];for(let v=0;v<l;v+=3){r?(c[0]=r.getX(v),c[1]=r.getX(v+1),c[2]=r.getX(v+2)):(c[0]=v,c[1]=v+1,c[2]=v+2);const{a:g,b:m,c:p}=Ms;if(g.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),p.fromBufferAttribute(o,c[2]),Ms.getNormal(ga),d[0]=`${Math.round(g.x*n)},${Math.round(g.y*n)},${Math.round(g.z*n)}`,d[1]=`${Math.round(m.x*n)},${Math.round(m.y*n)},${Math.round(m.z*n)}`,d[2]=`${Math.round(p.x*n)},${Math.round(p.y*n)},${Math.round(p.z*n)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let x=0;x<3;x++){const M=(x+1)%3,S=d[x],C=d[M],A=Ms[u[x]],T=Ms[u[M]],P=`${S}_${C}`,b=`${C}_${S}`;b in h&&h[b]?(ga.dot(h[b].normal)<=s&&(f.push(A.x,A.y,A.z),f.push(T.x,T.y,T.z)),h[b]=null):P in h||(h[P]={index0:c[x],index1:c[M],normal:ga.clone()})}}for(const v in h)if(h[v]){const{index0:g,index1:m}=h[v];xs.fromBufferAttribute(o,g),_s.fromBufferAttribute(o,m),f.push(xs.x,xs.y,xs.z),f.push(_s.x,_s.y,_s.z)}this.setAttribute("position",new Ie(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class Bs extends Hs{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Bs(e.radius,e.detail)}}class Pn extends Hs{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Pn(e.radius,e.detail)}}class yi extends Ve{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};const s=e/2,r=t/2,o=Math.floor(i),l=Math.floor(n),c=o+1,u=l+1,d=e/o,h=t/l,f=[],v=[],g=[],m=[];for(let p=0;p<u;p++){const x=p*h-r;for(let M=0;M<c;M++){const S=M*d-s;v.push(S,-x,0),g.push(0,0,1),m.push(M/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){const M=x+c*p,S=x+c*(p+1),C=x+1+c*(p+1),A=x+1+c*p;f.push(M,S,A),f.push(S,C,A)}this.setIndex(f),this.setAttribute("position",new Ie(v,3)),this.setAttribute("normal",new Ie(g,3)),this.setAttribute("uv",new Ie(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yi(e.width,e.height,e.widthSegments,e.heightSegments)}}class Yn extends Ve{constructor(e=.5,t=1,i=32,n=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:r},i=Math.max(3,i),n=Math.max(1,n);const o=[],l=[],c=[],u=[];let d=e;const h=(t-e)/n,f=new E,v=new je;for(let g=0;g<=n;g++){for(let m=0;m<=i;m++){const p=s+m/i*r;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),v.x=(f.x/t+1)/2,v.y=(f.y/t+1)/2,u.push(v.x,v.y)}d+=h}for(let g=0;g<n;g++){const m=g*(i+1);for(let p=0;p<i;p++){const x=p+m,M=x,S=x+i+1,C=x+i+2,A=x+1;o.push(M,S,A),o.push(S,C,A)}}this.setIndex(o),this.setAttribute("position",new Ie(l,3)),this.setAttribute("normal",new Ie(c,3)),this.setAttribute("uv",new Ie(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yn(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Gs extends Ve{constructor(e=1,t=32,i=16,n=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:s,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(r+o,Math.PI);let c=0;const u=[],d=new E,h=new E,f=[],v=[],g=[],m=[];for(let p=0;p<=i;p++){const x=[],M=p/i;let S=0;p===0&&r===0?S=.5/t:p===i&&l===Math.PI&&(S=-.5/t);for(let C=0;C<=t;C++){const A=C/t;d.x=-e*Math.cos(n+A*s)*Math.sin(r+M*o),d.y=e*Math.cos(r+M*o),d.z=e*Math.sin(n+A*s)*Math.sin(r+M*o),v.push(d.x,d.y,d.z),h.copy(d).normalize(),g.push(h.x,h.y,h.z),m.push(A+S,1-M),x.push(c++)}u.push(x)}for(let p=0;p<i;p++)for(let x=0;x<t;x++){const M=u[p][x+1],S=u[p][x],C=u[p+1][x],A=u[p+1][x+1];(p!==0||r>0)&&f.push(M,S,A),(p!==i-1||l<Math.PI)&&f.push(S,C,A)}this.setIndex(f),this.setAttribute("position",new Ie(v,3)),this.setAttribute("normal",new Ie(g,3)),this.setAttribute("uv",new Ie(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gs(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class wr extends Ve{constructor(e=1,t=.4,i=12,n=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:s},i=Math.floor(i),n=Math.floor(n);const r=[],o=[],l=[],c=[],u=new E,d=new E,h=new E;for(let f=0;f<=i;f++)for(let v=0;v<=n;v++){const g=v/n*s,m=f/i*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(g),d.y=(e+t*Math.cos(m))*Math.sin(g),d.z=t*Math.sin(m),o.push(d.x,d.y,d.z),u.x=e*Math.cos(g),u.y=e*Math.sin(g),h.subVectors(d,u).normalize(),l.push(h.x,h.y,h.z),c.push(v/n),c.push(f/i)}for(let f=1;f<=i;f++)for(let v=1;v<=n;v++){const g=(n+1)*f+v-1,m=(n+1)*(f-1)+v-1,p=(n+1)*(f-1)+v,x=(n+1)*f+v;r.push(g,m,x),r.push(m,p,x)}this.setIndex(r),this.setAttribute("position",new Ie(o,3)),this.setAttribute("normal",new Ie(l,3)),this.setAttribute("uv",new Ie(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class vh extends $n{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class xh extends $n{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class _h extends hl{constructor(e=-1,t=1,i=1,n=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let s=i-e,r=i+e,o=n+t,l=n-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Mh extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}function ho(a,e,t,i){const n=Sh(i);switch(t){case Yo:return a*e;case Zo:return a*e;case jo:return a*e*2;case Jo:return a*e/n.components*n.byteLength;case vr:return a*e/n.components*n.byteLength;case Qo:return a*e*2/n.components*n.byteLength;case xr:return a*e*2/n.components*n.byteLength;case Ko:return a*e*3/n.components*n.byteLength;case ni:return a*e*4/n.components*n.byteLength;case _r:return a*e*4/n.components*n.byteLength;case As:case Rs:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case Cs:case Ps:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case Oa:case Ha:return Math.max(a,16)*Math.max(e,8)/4;case Ba:case za:return Math.max(a,8)*Math.max(e,8)/2;case Ga:case Va:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case Wa:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case Xa:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case $a:return Math.floor((a+4)/5)*Math.floor((e+3)/4)*16;case qa:return Math.floor((a+4)/5)*Math.floor((e+4)/5)*16;case Ya:return Math.floor((a+5)/6)*Math.floor((e+4)/5)*16;case Ka:return Math.floor((a+5)/6)*Math.floor((e+5)/6)*16;case Za:return Math.floor((a+7)/8)*Math.floor((e+4)/5)*16;case ja:return Math.floor((a+7)/8)*Math.floor((e+5)/6)*16;case Ja:return Math.floor((a+7)/8)*Math.floor((e+7)/8)*16;case Qa:return Math.floor((a+9)/10)*Math.floor((e+4)/5)*16;case er:return Math.floor((a+9)/10)*Math.floor((e+5)/6)*16;case tr:return Math.floor((a+9)/10)*Math.floor((e+7)/8)*16;case ir:return Math.floor((a+9)/10)*Math.floor((e+9)/10)*16;case nr:return Math.floor((a+11)/12)*Math.floor((e+9)/10)*16;case sr:return Math.floor((a+11)/12)*Math.floor((e+11)/12)*16;case Ds:case ar:case rr:return Math.ceil(a/4)*Math.ceil(e/4)*16;case el:case or:return Math.ceil(a/4)*Math.ceil(e/4)*8;case lr:case cr:return Math.ceil(a/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Sh(a){switch(a){case Mi:case Xo:return{byteLength:1,components:1};case Hn:case $o:case Vn:return{byteLength:2,components:1};case mr:case gr:return{byteLength:2,components:4};case qi:case fr:case gi:return{byteLength:4,components:1};case qo:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:pr}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=pr);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function fl(){let a=null,e=!1,t=null,i=null;function n(s,r){t(s,r),i=a.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(i=a.requestAnimationFrame(n),e=!0)},stop:function(){a.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){a=s}}}function yh(a){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,d=c.byteLength,h=a.createBuffer();a.bindBuffer(l,h),a.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=a.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=a.HALF_FLOAT:f=a.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=a.SHORT;else if(c instanceof Uint32Array)f=a.UNSIGNED_INT;else if(c instanceof Int32Array)f=a.INT;else if(c instanceof Int8Array)f=a.BYTE;else if(c instanceof Uint8Array)f=a.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){const u=l.array,d=l.updateRanges;if(a.bindBuffer(c,o),d.length===0)a.bufferSubData(c,0,u);else{d.sort((f,v)=>f.start-v.start);let h=0;for(let f=1;f<d.length;f++){const v=d[h],g=d[f];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++h,d[h]=g)}d.length=h+1;for(let f=0,v=d.length;f<v;f++){const g=d[f];a.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(a.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:s,update:r}}var bh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wh=`#ifdef USE_ALPHAHASH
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
#endif`,Eh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Th=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ah=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ch=`#ifdef USE_AOMAP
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
#endif`,Ph=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dh=`#ifdef USE_BATCHING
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
#endif`,Lh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ih=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Uh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nh=`#ifdef USE_IRIDESCENCE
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
#endif`,Fh=`#ifdef USE_BUMPMAP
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
#endif`,Bh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Oh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Wh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Xh=`#if defined( USE_COLOR_ALPHA )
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
#endif`,$h=`#define PI 3.141592653589793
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
} // validated`,qh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Yh=`vec3 transformedNormal = objectNormal;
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
#endif`,Kh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qh="gl_FragColor = linearToOutputTexel( gl_FragColor );",ed=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,td=`#ifdef USE_ENVMAP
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
#endif`,id=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,nd=`#ifdef USE_ENVMAP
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
#endif`,sd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ad=`#ifdef USE_ENVMAP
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
#endif`,rd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,od=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ld=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hd=`#ifdef USE_GRADIENTMAP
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
}`,dd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ud=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fd=`uniform bool receiveShadow;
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
#endif`,md=`#ifdef USE_ENVMAP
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
#endif`,gd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_d=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Md=`PhysicalMaterial material;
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
#endif`,Sd=`struct PhysicalMaterial {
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
}`,yd=`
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
#endif`,bd=`#if defined( RE_IndirectDiffuse )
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
#endif`,wd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ed=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Td=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ad=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ld=`#if defined( USE_POINTS_UV )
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
#endif`,Id=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ud=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bd=`#ifdef USE_MORPHTARGETS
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
#endif`,Od=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Xd=`#ifdef USE_NORMALMAP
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
#endif`,$d=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,eu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,iu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,su=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,au=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ru=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ou=`float getShadowMask() {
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
}`,lu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cu=`#ifdef USE_SKINNING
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
#endif`,hu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,du=`#ifdef USE_SKINNING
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
#endif`,uu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gu=`#ifdef USE_TRANSMISSION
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
#endif`,vu=`#ifdef USE_TRANSMISSION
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
#endif`,xu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_u=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Su=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const yu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bu=`uniform sampler2D t2D;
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
}`,wu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Eu=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Tu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Au=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ru=`#include <common>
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
}`,Cu=`#if DEPTH_PACKING == 3200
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
}`,Pu=`#define DISTANCE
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
}`,Du=`#define DISTANCE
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
}`,Lu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Iu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Uu=`uniform float scale;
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
}`,ku=`uniform vec3 diffuse;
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
}`,Nu=`#include <common>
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
}`,Fu=`uniform vec3 diffuse;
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
}`,Bu=`#define LAMBERT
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
}`,Ou=`#define LAMBERT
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
}`,zu=`#define MATCAP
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
}`,Hu=`#define MATCAP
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
}`,Gu=`#define NORMAL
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
}`,Vu=`#define NORMAL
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
}`,Wu=`#define PHONG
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
}`,Xu=`#define PHONG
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
}`,$u=`#define STANDARD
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
}`,qu=`#define STANDARD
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
}`,Yu=`#define TOON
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
}`,Ku=`#define TOON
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
}`,Zu=`uniform float size;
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
}`,ju=`uniform vec3 diffuse;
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
}`,Ju=`#include <common>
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
}`,Qu=`uniform vec3 color;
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
}`,ep=`uniform float rotation;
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
}`,tp=`uniform vec3 diffuse;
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
}`,He={alphahash_fragment:bh,alphahash_pars_fragment:wh,alphamap_fragment:Eh,alphamap_pars_fragment:Th,alphatest_fragment:Ah,alphatest_pars_fragment:Rh,aomap_fragment:Ch,aomap_pars_fragment:Ph,batching_pars_vertex:Dh,batching_vertex:Lh,begin_vertex:Ih,beginnormal_vertex:Uh,bsdfs:kh,iridescence_fragment:Nh,bumpmap_pars_fragment:Fh,clipping_planes_fragment:Bh,clipping_planes_pars_fragment:Oh,clipping_planes_pars_vertex:zh,clipping_planes_vertex:Hh,color_fragment:Gh,color_pars_fragment:Vh,color_pars_vertex:Wh,color_vertex:Xh,common:$h,cube_uv_reflection_fragment:qh,defaultnormal_vertex:Yh,displacementmap_pars_vertex:Kh,displacementmap_vertex:Zh,emissivemap_fragment:jh,emissivemap_pars_fragment:Jh,colorspace_fragment:Qh,colorspace_pars_fragment:ed,envmap_fragment:td,envmap_common_pars_fragment:id,envmap_pars_fragment:nd,envmap_pars_vertex:sd,envmap_physical_pars_fragment:md,envmap_vertex:ad,fog_vertex:rd,fog_pars_vertex:od,fog_fragment:ld,fog_pars_fragment:cd,gradientmap_pars_fragment:hd,lightmap_pars_fragment:dd,lights_lambert_fragment:ud,lights_lambert_pars_fragment:pd,lights_pars_begin:fd,lights_toon_fragment:gd,lights_toon_pars_fragment:vd,lights_phong_fragment:xd,lights_phong_pars_fragment:_d,lights_physical_fragment:Md,lights_physical_pars_fragment:Sd,lights_fragment_begin:yd,lights_fragment_maps:bd,lights_fragment_end:wd,logdepthbuf_fragment:Ed,logdepthbuf_pars_fragment:Td,logdepthbuf_pars_vertex:Ad,logdepthbuf_vertex:Rd,map_fragment:Cd,map_pars_fragment:Pd,map_particle_fragment:Dd,map_particle_pars_fragment:Ld,metalnessmap_fragment:Id,metalnessmap_pars_fragment:Ud,morphinstance_vertex:kd,morphcolor_vertex:Nd,morphnormal_vertex:Fd,morphtarget_pars_vertex:Bd,morphtarget_vertex:Od,normal_fragment_begin:zd,normal_fragment_maps:Hd,normal_pars_fragment:Gd,normal_pars_vertex:Vd,normal_vertex:Wd,normalmap_pars_fragment:Xd,clearcoat_normal_fragment_begin:$d,clearcoat_normal_fragment_maps:qd,clearcoat_pars_fragment:Yd,iridescence_pars_fragment:Kd,opaque_fragment:Zd,packing:jd,premultiplied_alpha_fragment:Jd,project_vertex:Qd,dithering_fragment:eu,dithering_pars_fragment:tu,roughnessmap_fragment:iu,roughnessmap_pars_fragment:nu,shadowmap_pars_fragment:su,shadowmap_pars_vertex:au,shadowmap_vertex:ru,shadowmask_pars_fragment:ou,skinbase_vertex:lu,skinning_pars_vertex:cu,skinning_vertex:hu,skinnormal_vertex:du,specularmap_fragment:uu,specularmap_pars_fragment:pu,tonemapping_fragment:fu,tonemapping_pars_fragment:mu,transmission_fragment:gu,transmission_pars_fragment:vu,uv_pars_fragment:xu,uv_pars_vertex:_u,uv_vertex:Mu,worldpos_vertex:Su,background_vert:yu,background_frag:bu,backgroundCube_vert:wu,backgroundCube_frag:Eu,cube_vert:Tu,cube_frag:Au,depth_vert:Ru,depth_frag:Cu,distanceRGBA_vert:Pu,distanceRGBA_frag:Du,equirect_vert:Lu,equirect_frag:Iu,linedashed_vert:Uu,linedashed_frag:ku,meshbasic_vert:Nu,meshbasic_frag:Fu,meshlambert_vert:Bu,meshlambert_frag:Ou,meshmatcap_vert:zu,meshmatcap_frag:Hu,meshnormal_vert:Gu,meshnormal_frag:Vu,meshphong_vert:Wu,meshphong_frag:Xu,meshphysical_vert:$u,meshphysical_frag:qu,meshtoon_vert:Yu,meshtoon_frag:Ku,points_vert:Zu,points_frag:ju,shadow_vert:Ju,shadow_frag:Qu,sprite_vert:ep,sprite_frag:tp},ue={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},ri={basic:{uniforms:kt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:kt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new et(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:kt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:kt([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:kt([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new et(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:kt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:kt([ue.points,ue.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:kt([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:kt([ue.common,ue.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:kt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:kt([ue.sprite,ue.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:kt([ue.common,ue.displacementmap,{referencePosition:{value:new E},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:kt([ue.lights,ue.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};ri.physical={uniforms:kt([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};const Ss={r:0,b:0,g:0},Bi=new li,ip=new vt;function np(a,e,t,i,n,s,r){const o=new et(0);let l=s===!0?0:1,c,u,d=null,h=0,f=null;function v(M){let S=M.isScene===!0?M.background:null;return S&&S.isTexture&&(S=(M.backgroundBlurriness>0?t:e).get(S)),S}function g(M){let S=!1;const C=v(M);C===null?p(o,l):C&&C.isColor&&(p(C,1),S=!0);const A=a.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(a.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function m(M,S){const C=v(S);C&&(C.isCubeTexture||C.mapping===Os)?(u===void 0&&(u=new Ge(new ot(1,1,1),new Si({name:"BackgroundCubeMaterial",uniforms:En(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:Nt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,T,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),Bi.copy(S.backgroundRotation),Bi.x*=-1,Bi.y*=-1,Bi.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Bi.y*=-1,Bi.z*=-1),u.material.uniforms.envMap.value=C,u.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(ip.makeRotationFromEuler(Bi)),u.material.toneMapped=Qe.getTransfer(C.colorSpace)!==lt,(d!==C||h!==C.version||f!==a.toneMapping)&&(u.material.needsUpdate=!0,d=C,h=C.version,f=a.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new Ge(new yi(2,2),new Si({name:"BackgroundMaterial",uniforms:En(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Qe.getTransfer(C.colorSpace)!==lt,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(d!==C||h!==C.version||f!==a.toneMapping)&&(c.material.needsUpdate=!0,d=C,h=C.version,f=a.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,S){M.getRGB(Ss,cl(a)),i.buffers.color.setClear(Ss.r,Ss.g,Ss.b,S,r)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,S=1){o.set(M),l=S,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(o,l)},render:g,addToRenderList:m,dispose:x}}function sp(a,e){const t=a.getParameter(a.MAX_VERTEX_ATTRIBS),i={},n=h(null);let s=n,r=!1;function o(_,D,U,N,B){let G=!1;const z=d(N,U,D);s!==z&&(s=z,c(s.object)),G=f(_,N,U,B),G&&v(_,N,U,B),B!==null&&e.update(B,a.ELEMENT_ARRAY_BUFFER),(G||r)&&(r=!1,S(_,D,U,N),B!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return a.createVertexArray()}function c(_){return a.bindVertexArray(_)}function u(_){return a.deleteVertexArray(_)}function d(_,D,U){const N=U.wireframe===!0;let B=i[_.id];B===void 0&&(B={},i[_.id]=B);let G=B[D.id];G===void 0&&(G={},B[D.id]=G);let z=G[N];return z===void 0&&(z=h(l()),G[N]=z),z}function h(_){const D=[],U=[],N=[];for(let B=0;B<t;B++)D[B]=0,U[B]=0,N[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:U,attributeDivisors:N,object:_,attributes:{},index:null}}function f(_,D,U,N){const B=s.attributes,G=D.attributes;let z=0;const X=U.getAttributes();for(const O in X)if(X[O].location>=0){const pe=B[O];let we=G[O];if(we===void 0&&(O==="instanceMatrix"&&_.instanceMatrix&&(we=_.instanceMatrix),O==="instanceColor"&&_.instanceColor&&(we=_.instanceColor)),pe===void 0||pe.attribute!==we||we&&pe.data!==we.data)return!0;z++}return s.attributesNum!==z||s.index!==N}function v(_,D,U,N){const B={},G=D.attributes;let z=0;const X=U.getAttributes();for(const O in X)if(X[O].location>=0){let pe=G[O];pe===void 0&&(O==="instanceMatrix"&&_.instanceMatrix&&(pe=_.instanceMatrix),O==="instanceColor"&&_.instanceColor&&(pe=_.instanceColor));const we={};we.attribute=pe,pe&&pe.data&&(we.data=pe.data),B[O]=we,z++}s.attributes=B,s.attributesNum=z,s.index=N}function g(){const _=s.newAttributes;for(let D=0,U=_.length;D<U;D++)_[D]=0}function m(_){p(_,0)}function p(_,D){const U=s.newAttributes,N=s.enabledAttributes,B=s.attributeDivisors;U[_]=1,N[_]===0&&(a.enableVertexAttribArray(_),N[_]=1),B[_]!==D&&(a.vertexAttribDivisor(_,D),B[_]=D)}function x(){const _=s.newAttributes,D=s.enabledAttributes;for(let U=0,N=D.length;U<N;U++)D[U]!==_[U]&&(a.disableVertexAttribArray(U),D[U]=0)}function M(_,D,U,N,B,G,z){z===!0?a.vertexAttribIPointer(_,D,U,B,G):a.vertexAttribPointer(_,D,U,N,B,G)}function S(_,D,U,N){g();const B=N.attributes,G=U.getAttributes(),z=D.defaultAttributeValues;for(const X in G){const O=G[X];if(O.location>=0){let oe=B[X];if(oe===void 0&&(X==="instanceMatrix"&&_.instanceMatrix&&(oe=_.instanceMatrix),X==="instanceColor"&&_.instanceColor&&(oe=_.instanceColor)),oe!==void 0){const pe=oe.normalized,we=oe.itemSize,Fe=e.get(oe);if(Fe===void 0)continue;const st=Fe.buffer,K=Fe.type,ce=Fe.bytesPerElement,be=K===a.INT||K===a.UNSIGNED_INT||oe.gpuType===fr;if(oe.isInterleavedBufferAttribute){const fe=oe.data,$=fe.stride,te=oe.offset;if(fe.isInstancedInterleavedBuffer){for(let ie=0;ie<O.locationSize;ie++)p(O.location+ie,fe.meshPerAttribute);_.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let ie=0;ie<O.locationSize;ie++)m(O.location+ie);a.bindBuffer(a.ARRAY_BUFFER,st);for(let ie=0;ie<O.locationSize;ie++)M(O.location+ie,we/O.locationSize,K,pe,$*ce,(te+we/O.locationSize*ie)*ce,be)}else{if(oe.isInstancedBufferAttribute){for(let fe=0;fe<O.locationSize;fe++)p(O.location+fe,oe.meshPerAttribute);_.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let fe=0;fe<O.locationSize;fe++)m(O.location+fe);a.bindBuffer(a.ARRAY_BUFFER,st);for(let fe=0;fe<O.locationSize;fe++)M(O.location+fe,we/O.locationSize,K,pe,we*ce,we/O.locationSize*fe*ce,be)}}else if(z!==void 0){const pe=z[X];if(pe!==void 0)switch(pe.length){case 2:a.vertexAttrib2fv(O.location,pe);break;case 3:a.vertexAttrib3fv(O.location,pe);break;case 4:a.vertexAttrib4fv(O.location,pe);break;default:a.vertexAttrib1fv(O.location,pe)}}}}x()}function C(){P();for(const _ in i){const D=i[_];for(const U in D){const N=D[U];for(const B in N)u(N[B].object),delete N[B];delete D[U]}delete i[_]}}function A(_){if(i[_.id]===void 0)return;const D=i[_.id];for(const U in D){const N=D[U];for(const B in N)u(N[B].object),delete N[B];delete D[U]}delete i[_.id]}function T(_){for(const D in i){const U=i[D];if(U[_.id]===void 0)continue;const N=U[_.id];for(const B in N)u(N[B].object),delete N[B];delete U[_.id]}}function P(){b(),r=!0,s!==n&&(s=n,c(s.object))}function b(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:P,resetDefaultState:b,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfProgram:T,initAttributes:g,enableAttribute:m,disableUnusedAttributes:x}}function ap(a,e,t){let i;function n(c){i=c}function s(c,u){a.drawArrays(i,c,u),t.update(u,i,1)}function r(c,u,d){d!==0&&(a.drawArraysInstanced(i,c,u,d),t.update(u,i,d))}function o(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,d);let f=0;for(let v=0;v<d;v++)f+=u[v];t.update(f,i,1)}function l(c,u,d,h){if(d===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let v=0;v<c.length;v++)r(c[v],u[v],h[v]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,u,0,h,0,d);let v=0;for(let g=0;g<d;g++)v+=u[g]*h[g];t.update(v,i,1)}}this.setMode=n,this.render=s,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function rp(a,e,t,i){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");n=a.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(T){return!(T!==ni&&i.convert(T)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const P=T===Vn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Mi&&i.convert(T)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==gi&&!P)}function l(T){if(T==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),v=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=a.getParameter(a.MAX_TEXTURE_SIZE),m=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),p=a.getParameter(a.MAX_VERTEX_ATTRIBS),x=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),M=a.getParameter(a.MAX_VARYING_VECTORS),S=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),C=v>0,A=a.getParameter(a.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:h,maxTextures:f,maxVertexTextures:v,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:S,vertexTextures:C,maxSamples:A}}function op(a){const e=this;let t=null,i=0,n=!1,s=!1;const r=new Hi,o=new Oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const f=d.length!==0||h||i!==0||n;return n=h,i=d.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){const v=d.clippingPlanes,g=d.clipIntersection,m=d.clipShadows,p=a.get(d);if(!n||v===null||v.length===0||s&&!m)s?u(null):c();else{const x=s?0:i,M=x*4;let S=p.clippingState||null;l.value=S,S=u(v,h,M,f);for(let C=0;C!==M;++C)S[C]=t[C];p.clippingState=S,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,f,v){const g=d!==null?d.length:0;let m=null;if(g!==0){if(m=l.value,v!==!0||m===null){const p=f+g*4,x=h.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,S=f;M!==g;++M,S+=4)r.copy(d[M]).applyMatrix4(x,o),r.normal.toArray(m,S),m[S+3]=r.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function lp(a){let e=new WeakMap;function t(r,o){return o===Ua?r.mapping=Mn:o===ka&&(r.mapping=Sn),r}function i(r){if(r&&r.isTexture){const o=r.mapping;if(o===Ua||o===ka)if(e.has(r)){const l=e.get(r).texture;return t(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new uh(l.height);return c.fromEquirectangularTexture(a,r),e.set(r,c),r.addEventListener("dispose",n),t(c.texture,r.mapping)}else return null}}return r}function n(r){const o=r.target;o.removeEventListener("dispose",n);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const fn=4,uo=[.125,.215,.35,.446,.526,.582],Wi=20,va=new _h,po=new et;let xa=null,_a=0,Ma=0,Sa=!1;const Gi=(1+Math.sqrt(5))/2,un=1/Gi,fo=[new E(-Gi,un,0),new E(Gi,un,0),new E(-un,0,Gi),new E(un,0,Gi),new E(0,Gi,-un),new E(0,Gi,un),new E(-1,1,-1),new E(1,1,-1),new E(-1,1,1),new E(1,1,1)],cp=new E;class mo{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,n=100,s={}){const{size:r=256,position:o=cp}=s;xa=this._renderer.getRenderTarget(),_a=this._renderer.getActiveCubeFace(),Ma=this._renderer.getActiveMipmapLevel(),Sa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,n,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(xa,_a,Ma),this._renderer.xr.enabled=Sa,e.scissorTest=!1,ys(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Mn||e.mapping===Sn?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),xa=this._renderer.getRenderTarget(),_a=this._renderer.getActiveCubeFace(),Ma=this._renderer.getActiveMipmapLevel(),Sa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:oi,minFilter:oi,generateMipmaps:!1,type:Vn,format:ni,colorSpace:wn,depthBuffer:!1},n=go(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=go(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hp(s)),this._blurMaterial=dp(s,e,t)}return n}_compileMaterial(e){const t=new Ge(this._lodPlanes[0],e);this._renderer.compile(t,va)}_sceneToCubeUV(e,t,i,n,s){const l=new qt(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,f=d.toneMapping;d.getClearColor(po),d.toneMapping=Di,d.autoClear=!1;const v=new dt({name:"PMREM.Background",side:Nt,depthWrite:!1,depthTest:!1}),g=new Ge(new ot,v);let m=!1;const p=e.background;p?p.isColor&&(v.color.copy(p),e.background=null,m=!0):(v.color.copy(po),m=!0);for(let x=0;x<6;x++){const M=x%3;M===0?(l.up.set(0,c[x],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[x],s.y,s.z)):M===1?(l.up.set(0,0,c[x]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[x],s.z)):(l.up.set(0,c[x],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[x]));const S=this._cubeSize;ys(n,M*S,x>2?S:0,S,S),d.setRenderTarget(n),m&&d.render(g,l),d.render(e,l)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=f,d.autoClear=h,e.background=p}_textureToCubeUV(e,t){const i=this._renderer,n=e.mapping===Mn||e.mapping===Sn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=xo()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vo());const s=n?this._cubemapMaterial:this._equirectMaterial,r=new Ge(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;ys(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(r,va)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const n=this._lodPlanes.length;for(let s=1;s<n;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=fo[(n-s-1)%fo.length];this._blur(e,s-1,s,r,o)}t.autoClear=i}_blur(e,t,i,n,s){const r=this._pingPongRenderTarget;this._halfBlur(e,r,t,i,n,"latitudinal",s),this._halfBlur(r,e,i,i,n,"longitudinal",s)}_halfBlur(e,t,i,n,s,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new Ge(this._lodPlanes[n],c),h=c.uniforms,f=this._sizeLods[i]-1,v=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Wi-1),g=s/v,m=isFinite(s)?1+Math.floor(u*g):Wi;m>Wi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Wi}`);const p=[];let x=0;for(let T=0;T<Wi;++T){const P=T/g,b=Math.exp(-P*P/2);p.push(b),T===0?x+=b:T<m&&(x+=2*b)}for(let T=0;T<p.length;T++)p[T]=p[T]/x;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=r==="latitudinal",o&&(h.poleAxis.value=o);const{_lodMax:M}=this;h.dTheta.value=v,h.mipInt.value=M-i;const S=this._sizeLods[n],C=3*S*(n>M-fn?n-M+fn:0),A=4*(this._cubeSize-S);ys(t,C,A,3*S,2*S),l.setRenderTarget(t),l.render(d,va)}}function hp(a){const e=[],t=[],i=[];let n=a;const s=a-fn+1+uo.length;for(let r=0;r<s;r++){const o=Math.pow(2,n);t.push(o);let l=1/o;r>a-fn?l=uo[r-a+fn-1]:r===0&&(l=0),i.push(l);const c=1/(o-2),u=-c,d=1+c,h=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,v=6,g=3,m=2,p=1,x=new Float32Array(g*v*f),M=new Float32Array(m*v*f),S=new Float32Array(p*v*f);for(let A=0;A<f;A++){const T=A%3*2/3-1,P=A>2?0:-1,b=[T,P,0,T+2/3,P,0,T+2/3,P+1,0,T,P,0,T+2/3,P+1,0,T,P+1,0];x.set(b,g*v*A),M.set(h,m*v*A);const _=[A,A,A,A,A,A];S.set(_,p*v*A)}const C=new Ve;C.setAttribute("position",new Lt(x,g)),C.setAttribute("uv",new Lt(M,m)),C.setAttribute("faceIndex",new Lt(S,p)),e.push(C),n>fn&&n--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function go(a,e,t){const i=new Yi(a,e,t);return i.texture.mapping=Os,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ys(a,e,t,i,n){a.viewport.set(e,t,i,n),a.scissor.set(e,t,i,n)}function dp(a,e,t){const i=new Float32Array(Wi),n=new E(0,1,0);return new Si({name:"SphericalGaussianBlur",defines:{n:Wi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Er(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function vo(){return new Si({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Er(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function xo(){return new Si({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Er(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Er(){return`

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
	`}function up(a){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===Ua||l===ka,u=l===Mn||l===Sn;if(c||u){let d=e.get(o);const h=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new mo(a)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const f=o.image;return c&&f&&f.height>0||u&&f&&n(f)?(t===null&&(t=new mo(a)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",s),d.texture):null}}}return o}function n(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:r}}function pp(a){const e={};function t(i){if(e[i]!==void 0)return e[i];let n;switch(i){case"WEBGL_depth_texture":n=a.getExtension("WEBGL_depth_texture")||a.getExtension("MOZ_WEBGL_depth_texture")||a.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=a.getExtension("EXT_texture_filter_anisotropic")||a.getExtension("MOZ_EXT_texture_filter_anisotropic")||a.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=a.getExtension("WEBGL_compressed_texture_s3tc")||a.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=a.getExtension("WEBGL_compressed_texture_pvrtc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=a.getExtension(i)}return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const n=t(i);return n===null&&zi("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function fp(a,e,t,i){const n={},s=new WeakMap;function r(d){const h=d.target;h.index!==null&&e.remove(h.index);for(const v in h.attributes)e.remove(h.attributes[v]);h.removeEventListener("dispose",r),delete n[h.id];const f=s.get(h);f&&(e.remove(f),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(d,h){return n[h.id]===!0||(h.addEventListener("dispose",r),n[h.id]=!0,t.memory.geometries++),h}function l(d){const h=d.attributes;for(const f in h)e.update(h[f],a.ARRAY_BUFFER)}function c(d){const h=[],f=d.index,v=d.attributes.position;let g=0;if(f!==null){const x=f.array;g=f.version;for(let M=0,S=x.length;M<S;M+=3){const C=x[M+0],A=x[M+1],T=x[M+2];h.push(C,A,A,T,T,C)}}else if(v!==void 0){const x=v.array;g=v.version;for(let M=0,S=x.length/3-1;M<S;M+=3){const C=M+0,A=M+1,T=M+2;h.push(C,A,A,T,T,C)}}else return;const m=new(il(h)?ll:ol)(h,1);m.version=g;const p=s.get(d);p&&e.remove(p),s.set(d,m)}function u(d){const h=s.get(d);if(h){const f=d.index;f!==null&&h.version<f.version&&c(d)}else c(d);return s.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function mp(a,e,t){let i;function n(h){i=h}let s,r;function o(h){s=h.type,r=h.bytesPerElement}function l(h,f){a.drawElements(i,f,s,h*r),t.update(f,i,1)}function c(h,f,v){v!==0&&(a.drawElementsInstanced(i,f,s,h*r,v),t.update(f,i,v))}function u(h,f,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,h,0,v);let m=0;for(let p=0;p<v;p++)m+=f[p];t.update(m,i,1)}function d(h,f,v,g){if(v===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)c(h[p]/r,f[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,s,h,0,g,0,v);let p=0;for(let x=0;x<v;x++)p+=f[x]*g[x];t.update(p,i,1)}}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function gp(a){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,r,o){switch(t.calls++,r){case a.TRIANGLES:t.triangles+=o*(s/3);break;case a.LINES:t.lines+=o*(s/2);break;case a.LINE_STRIP:t.lines+=o*(s-1);break;case a.LINE_LOOP:t.lines+=o*s;break;case a.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function vp(a,e,t){const i=new WeakMap,n=new xt;function s(r,o,l){const c=r.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let h=i.get(o);if(h===void 0||h.count!==d){let _=function(){P.dispose(),i.delete(o),o.removeEventListener("dispose",_)};var f=_;h!==void 0&&h.texture.dispose();const v=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let S=0;v===!0&&(S=1),g===!0&&(S=2),m===!0&&(S=3);let C=o.attributes.position.count*S,A=1;C>e.maxTextureSize&&(A=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);const T=new Float32Array(C*A*4*d),P=new nl(T,C,A,d);P.type=gi,P.needsUpdate=!0;const b=S*4;for(let D=0;D<d;D++){const U=p[D],N=x[D],B=M[D],G=C*A*4*D;for(let z=0;z<U.count;z++){const X=z*b;v===!0&&(n.fromBufferAttribute(U,z),T[G+X+0]=n.x,T[G+X+1]=n.y,T[G+X+2]=n.z,T[G+X+3]=0),g===!0&&(n.fromBufferAttribute(N,z),T[G+X+4]=n.x,T[G+X+5]=n.y,T[G+X+6]=n.z,T[G+X+7]=0),m===!0&&(n.fromBufferAttribute(B,z),T[G+X+8]=n.x,T[G+X+9]=n.y,T[G+X+10]=n.z,T[G+X+11]=B.itemSize===4?n.w:1)}}h={count:d,texture:P,size:new je(C,A)},i.set(o,h),o.addEventListener("dispose",_)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(a,"morphTexture",r.morphTexture,t);else{let v=0;for(let m=0;m<c.length;m++)v+=c[m];const g=o.morphTargetsRelative?1:1-v;l.getUniforms().setValue(a,"morphTargetBaseInfluence",g),l.getUniforms().setValue(a,"morphTargetInfluences",c)}l.getUniforms().setValue(a,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(a,"morphTargetsTextureSize",h.size)}return{update:s}}function xp(a,e,t,i){let n=new WeakMap;function s(l){const c=i.render.frame,u=l.geometry,d=e.get(l,u);if(n.get(d)!==c&&(e.update(d),n.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),n.get(l)!==c&&(t.update(l.instanceMatrix,a.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,a.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;n.get(h)!==c&&(h.update(),n.set(h,c))}return d}function r(){n=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:r}}const ml=new Ft,_o=new pl(1,1),gl=new nl,vl=new Kc,xl=new dl,Mo=[],So=[],yo=new Float32Array(16),bo=new Float32Array(9),wo=new Float32Array(4);function Dn(a,e,t){const i=a[0];if(i<=0||i>0)return a;const n=e*t;let s=Mo[n];if(s===void 0&&(s=new Float32Array(n),Mo[n]=s),e!==0){i.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=t,a[r].toArray(s,o)}return s}function St(a,e){if(a.length!==e.length)return!1;for(let t=0,i=a.length;t<i;t++)if(a[t]!==e[t])return!1;return!0}function yt(a,e){for(let t=0,i=e.length;t<i;t++)a[t]=e[t]}function Vs(a,e){let t=So[e];t===void 0&&(t=new Int32Array(e),So[e]=t);for(let i=0;i!==e;++i)t[i]=a.allocateTextureUnit();return t}function _p(a,e){const t=this.cache;t[0]!==e&&(a.uniform1f(this.addr,e),t[0]=e)}function Mp(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;a.uniform2fv(this.addr,e),yt(t,e)}}function Sp(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(a.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(St(t,e))return;a.uniform3fv(this.addr,e),yt(t,e)}}function yp(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;a.uniform4fv(this.addr,e),yt(t,e)}}function bp(a,e){const t=this.cache,i=e.elements;if(i===void 0){if(St(t,e))return;a.uniformMatrix2fv(this.addr,!1,e),yt(t,e)}else{if(St(t,i))return;wo.set(i),a.uniformMatrix2fv(this.addr,!1,wo),yt(t,i)}}function wp(a,e){const t=this.cache,i=e.elements;if(i===void 0){if(St(t,e))return;a.uniformMatrix3fv(this.addr,!1,e),yt(t,e)}else{if(St(t,i))return;bo.set(i),a.uniformMatrix3fv(this.addr,!1,bo),yt(t,i)}}function Ep(a,e){const t=this.cache,i=e.elements;if(i===void 0){if(St(t,e))return;a.uniformMatrix4fv(this.addr,!1,e),yt(t,e)}else{if(St(t,i))return;yo.set(i),a.uniformMatrix4fv(this.addr,!1,yo),yt(t,i)}}function Tp(a,e){const t=this.cache;t[0]!==e&&(a.uniform1i(this.addr,e),t[0]=e)}function Ap(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;a.uniform2iv(this.addr,e),yt(t,e)}}function Rp(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;a.uniform3iv(this.addr,e),yt(t,e)}}function Cp(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;a.uniform4iv(this.addr,e),yt(t,e)}}function Pp(a,e){const t=this.cache;t[0]!==e&&(a.uniform1ui(this.addr,e),t[0]=e)}function Dp(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;a.uniform2uiv(this.addr,e),yt(t,e)}}function Lp(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;a.uniform3uiv(this.addr,e),yt(t,e)}}function Ip(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;a.uniform4uiv(this.addr,e),yt(t,e)}}function Up(a,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n);let s;this.type===a.SAMPLER_2D_SHADOW?(_o.compareFunction=tl,s=_o):s=ml,t.setTexture2D(e||s,n)}function kp(a,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||vl,n)}function Np(a,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||xl,n)}function Fp(a,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||gl,n)}function Bp(a){switch(a){case 5126:return _p;case 35664:return Mp;case 35665:return Sp;case 35666:return yp;case 35674:return bp;case 35675:return wp;case 35676:return Ep;case 5124:case 35670:return Tp;case 35667:case 35671:return Ap;case 35668:case 35672:return Rp;case 35669:case 35673:return Cp;case 5125:return Pp;case 36294:return Dp;case 36295:return Lp;case 36296:return Ip;case 35678:case 36198:case 36298:case 36306:case 35682:return Up;case 35679:case 36299:case 36307:return kp;case 35680:case 36300:case 36308:case 36293:return Np;case 36289:case 36303:case 36311:case 36292:return Fp}}function Op(a,e){a.uniform1fv(this.addr,e)}function zp(a,e){const t=Dn(e,this.size,2);a.uniform2fv(this.addr,t)}function Hp(a,e){const t=Dn(e,this.size,3);a.uniform3fv(this.addr,t)}function Gp(a,e){const t=Dn(e,this.size,4);a.uniform4fv(this.addr,t)}function Vp(a,e){const t=Dn(e,this.size,4);a.uniformMatrix2fv(this.addr,!1,t)}function Wp(a,e){const t=Dn(e,this.size,9);a.uniformMatrix3fv(this.addr,!1,t)}function Xp(a,e){const t=Dn(e,this.size,16);a.uniformMatrix4fv(this.addr,!1,t)}function $p(a,e){a.uniform1iv(this.addr,e)}function qp(a,e){a.uniform2iv(this.addr,e)}function Yp(a,e){a.uniform3iv(this.addr,e)}function Kp(a,e){a.uniform4iv(this.addr,e)}function Zp(a,e){a.uniform1uiv(this.addr,e)}function jp(a,e){a.uniform2uiv(this.addr,e)}function Jp(a,e){a.uniform3uiv(this.addr,e)}function Qp(a,e){a.uniform4uiv(this.addr,e)}function ef(a,e,t){const i=this.cache,n=e.length,s=Vs(t,n);St(i,s)||(a.uniform1iv(this.addr,s),yt(i,s));for(let r=0;r!==n;++r)t.setTexture2D(e[r]||ml,s[r])}function tf(a,e,t){const i=this.cache,n=e.length,s=Vs(t,n);St(i,s)||(a.uniform1iv(this.addr,s),yt(i,s));for(let r=0;r!==n;++r)t.setTexture3D(e[r]||vl,s[r])}function nf(a,e,t){const i=this.cache,n=e.length,s=Vs(t,n);St(i,s)||(a.uniform1iv(this.addr,s),yt(i,s));for(let r=0;r!==n;++r)t.setTextureCube(e[r]||xl,s[r])}function sf(a,e,t){const i=this.cache,n=e.length,s=Vs(t,n);St(i,s)||(a.uniform1iv(this.addr,s),yt(i,s));for(let r=0;r!==n;++r)t.setTexture2DArray(e[r]||gl,s[r])}function af(a){switch(a){case 5126:return Op;case 35664:return zp;case 35665:return Hp;case 35666:return Gp;case 35674:return Vp;case 35675:return Wp;case 35676:return Xp;case 5124:case 35670:return $p;case 35667:case 35671:return qp;case 35668:case 35672:return Yp;case 35669:case 35673:return Kp;case 5125:return Zp;case 36294:return jp;case 36295:return Jp;case 36296:return Qp;case 35678:case 36198:case 36298:case 36306:case 35682:return ef;case 35679:case 36299:case 36307:return tf;case 35680:case 36300:case 36308:case 36293:return nf;case 36289:case 36303:case 36311:case 36292:return sf}}class rf{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Bp(t.type)}}class of{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=af(t.type)}}class lf{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const n=this.seq;for(let s=0,r=n.length;s!==r;++s){const o=n[s];o.setValue(e,t[o.id],i)}}}const ya=/(\w+)(\])?(\[|\.)?/g;function Eo(a,e){a.seq.push(e),a.map[e.id]=e}function cf(a,e,t){const i=a.name,n=i.length;for(ya.lastIndex=0;;){const s=ya.exec(i),r=ya.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===n){Eo(t,c===void 0?new rf(o,a,e):new of(o,a,e));break}else{let d=t.map[o];d===void 0&&(d=new lf(o),Eo(t,d)),t=d}}}class Ls{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){const s=e.getActiveUniform(t,n),r=e.getUniformLocation(t,s.name);cf(s,r,this)}}setValue(e,t,i,n){const s=this.map[t];s!==void 0&&s.setValue(e,i,n)}setOptional(e,t,i){const n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let s=0,r=t.length;s!==r;++s){const o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,n)}}static seqWithValue(e,t){const i=[];for(let n=0,s=e.length;n!==s;++n){const r=e[n];r.id in t&&i.push(r)}return i}}function To(a,e,t){const i=a.createShader(e);return a.shaderSource(i,t),a.compileShader(i),i}const hf=37297;let df=0;function uf(a,e){const t=a.split(`
`),i=[],n=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let r=n;r<s;r++){const o=r+1;i.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return i.join(`
`)}const Ao=new Oe;function pf(a){Qe._getMatrix(Ao,Qe.workingColorSpace,a);const e=`mat3( ${Ao.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(a)){case Is:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",a),[e,"LinearTransferOETF"]}}function Ro(a,e,t){const i=a.getShaderParameter(e,a.COMPILE_STATUS),n=a.getShaderInfoLog(e).trim();if(i&&n==="")return"";const s=/ERROR: 0:(\d+)/.exec(n);if(s){const r=parseInt(s[1]);return t.toUpperCase()+`

`+n+`

`+uf(a.getShaderSource(e),r)}else return n}function ff(a,e){const t=pf(e);return[`vec4 ${a}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function mf(a,e){let t;switch(e){case ac:t="Linear";break;case rc:t="Reinhard";break;case oc:t="Cineon";break;case lc:t="ACESFilmic";break;case hc:t="AgX";break;case dc:t="Neutral";break;case cc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+a+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const bs=new E;function gf(){Qe.getLuminanceCoefficients(bs);const a=bs.x.toFixed(4),e=bs.y.toFixed(4),t=bs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vf(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(On).join(`
`)}function xf(a){const e=[];for(const t in a){const i=a[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function _f(a,e){const t={},i=a.getProgramParameter(e,a.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const s=a.getActiveAttrib(e,n),r=s.name;let o=1;s.type===a.FLOAT_MAT2&&(o=2),s.type===a.FLOAT_MAT3&&(o=3),s.type===a.FLOAT_MAT4&&(o=4),t[r]={type:s.type,location:a.getAttribLocation(e,r),locationSize:o}}return t}function On(a){return a!==""}function Co(a,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return a.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Po(a,e){return a.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Mf=/^[ \t]*#include +<([\w\d./]+)>/gm;function hr(a){return a.replace(Mf,yf)}const Sf=new Map;function yf(a,e){let t=He[e];if(t===void 0){const i=Sf.get(e);if(i!==void 0)t=He[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return hr(t)}const bf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Do(a){return a.replace(bf,wf)}function wf(a,e,t,i){let n="";for(let s=parseInt(e);s<parseInt(t);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function Lo(a){let e=`precision ${a.precision} float;
	precision ${a.precision} int;
	precision ${a.precision} sampler2D;
	precision ${a.precision} samplerCube;
	precision ${a.precision} sampler3D;
	precision ${a.precision} sampler2DArray;
	precision ${a.precision} sampler2DShadow;
	precision ${a.precision} samplerCubeShadow;
	precision ${a.precision} sampler2DArrayShadow;
	precision ${a.precision} isampler2D;
	precision ${a.precision} isampler3D;
	precision ${a.precision} isamplerCube;
	precision ${a.precision} isampler2DArray;
	precision ${a.precision} usampler2D;
	precision ${a.precision} usampler3D;
	precision ${a.precision} usamplerCube;
	precision ${a.precision} usampler2DArray;
	`;return a.precision==="highp"?e+=`
#define HIGH_PRECISION`:a.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:a.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Ef(a){let e="SHADOWMAP_TYPE_BASIC";return a.shadowMapType===Go?e="SHADOWMAP_TYPE_PCF":a.shadowMapType===Bl?e="SHADOWMAP_TYPE_PCF_SOFT":a.shadowMapType===mi&&(e="SHADOWMAP_TYPE_VSM"),e}function Tf(a){let e="ENVMAP_TYPE_CUBE";if(a.envMap)switch(a.envMapMode){case Mn:case Sn:e="ENVMAP_TYPE_CUBE";break;case Os:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Af(a){let e="ENVMAP_MODE_REFLECTION";if(a.envMap)switch(a.envMapMode){case Sn:e="ENVMAP_MODE_REFRACTION";break}return e}function Rf(a){let e="ENVMAP_BLENDING_NONE";if(a.envMap)switch(a.combine){case Vo:e="ENVMAP_BLENDING_MULTIPLY";break;case nc:e="ENVMAP_BLENDING_MIX";break;case sc:e="ENVMAP_BLENDING_ADD";break}return e}function Cf(a){const e=a.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Pf(a,e,t,i){const n=a.getContext(),s=t.defines;let r=t.vertexShader,o=t.fragmentShader;const l=Ef(t),c=Tf(t),u=Af(t),d=Rf(t),h=Cf(t),f=vf(t),v=xf(s),g=n.createProgram();let m,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(On).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(On).join(`
`),p.length>0&&(p+=`
`)):(m=[Lo(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(On).join(`
`),p=[Lo(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Di?"#define TONE_MAPPING":"",t.toneMapping!==Di?He.tonemapping_pars_fragment:"",t.toneMapping!==Di?mf("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,ff("linearToOutputTexel",t.outputColorSpace),gf(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(On).join(`
`)),r=hr(r),r=Co(r,t),r=Po(r,t),o=hr(o),o=Co(o,t),o=Po(o,t),r=Do(r),o=Do(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Hr?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=x+m+r,S=x+p+o,C=To(n,n.VERTEX_SHADER,M),A=To(n,n.FRAGMENT_SHADER,S);n.attachShader(g,C),n.attachShader(g,A),t.index0AttributeName!==void 0?n.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(g,0,"position"),n.linkProgram(g);function T(D){if(a.debug.checkShaderErrors){const U=n.getProgramInfoLog(g).trim(),N=n.getShaderInfoLog(C).trim(),B=n.getShaderInfoLog(A).trim();let G=!0,z=!0;if(n.getProgramParameter(g,n.LINK_STATUS)===!1)if(G=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(n,g,C,A);else{const X=Ro(n,C,"vertex"),O=Ro(n,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(g,n.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+U+`
`+X+`
`+O)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(N===""||B==="")&&(z=!1);z&&(D.diagnostics={runnable:G,programLog:U,vertexShader:{log:N,prefix:m},fragmentShader:{log:B,prefix:p}})}n.deleteShader(C),n.deleteShader(A),P=new Ls(n,g),b=_f(n,g)}let P;this.getUniforms=function(){return P===void 0&&T(this),P};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=n.getProgramParameter(g,hf)),_},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=df++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=C,this.fragmentShader=A,this}let Df=0;class Lf{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,n=this._getShaderStage(t),s=this._getShaderStage(i),r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new If(e),t.set(e,i)),i}}class If{constructor(e){this.id=Df++,this.code=e,this.usedTimes=0}}function Uf(a,e,t,i,n,s,r){const o=new al,l=new Lf,c=new Set,u=[],d=n.logarithmicDepthBuffer,h=n.vertexTextures;let f=n.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,_,D,U,N){const B=U.fog,G=N.geometry,z=b.isMeshStandardMaterial?U.environment:null,X=(b.isMeshStandardMaterial?t:e).get(b.envMap||z),O=X&&X.mapping===Os?X.image.height:null,oe=v[b.type];b.precision!==null&&(f=n.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));const pe=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,we=pe!==void 0?pe.length:0;let Fe=0;G.morphAttributes.position!==void 0&&(Fe=1),G.morphAttributes.normal!==void 0&&(Fe=2),G.morphAttributes.color!==void 0&&(Fe=3);let st,K,ce,be;if(oe){const at=ri[oe];st=at.vertexShader,K=at.fragmentShader}else st=b.vertexShader,K=b.fragmentShader,l.update(b),ce=l.getVertexShaderID(b),be=l.getFragmentShaderID(b);const fe=a.getRenderTarget(),$=a.state.buffers.depth.getReversed(),te=N.isInstancedMesh===!0,ie=N.isBatchedMesh===!0,he=!!b.map,J=!!b.matcap,de=!!X,L=!!b.aoMap,We=!!b.lightMap,Re=!!b.bumpMap,De=!!b.normalMap,Ee=!!b.displacementMap,tt=!!b.emissiveMap,Ae=!!b.metalnessMap,R=!!b.roughnessMap,y=b.anisotropy>0,H=b.clearcoat>0,j=b.dispersion>0,ee=b.iridescence>0,Y=b.sheen>0,Te=b.transmission>0,le=y&&!!b.anisotropyMap,ne=H&&!!b.clearcoatMap,Xe=H&&!!b.clearcoatNormalMap,ae=H&&!!b.clearcoatRoughnessMap,Me=ee&&!!b.iridescenceMap,Le=ee&&!!b.iridescenceThicknessMap,Ue=Y&&!!b.sheenColorMap,Se=Y&&!!b.sheenRoughnessMap,Ke=!!b.specularMap,ze=!!b.specularColorMap,ht=!!b.specularIntensityMap,I=Te&&!!b.transmissionMap,me=Te&&!!b.thicknessMap,q=!!b.gradientMap,Q=!!b.alphaMap,xe=b.alphaTest>0,ve=!!b.alphaHash,Be=!!b.extensions;let ft=Di;b.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(ft=a.toneMapping);const At={shaderID:oe,shaderType:b.type,shaderName:b.name,vertexShader:st,fragmentShader:K,defines:b.defines,customVertexShaderID:ce,customFragmentShaderID:be,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:ie,batchingColor:ie&&N._colorsTexture!==null,instancing:te,instancingColor:te&&N.instanceColor!==null,instancingMorph:te&&N.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:fe===null?a.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:wn,alphaToCoverage:!!b.alphaToCoverage,map:he,matcap:J,envMap:de,envMapMode:de&&X.mapping,envMapCubeUVHeight:O,aoMap:L,lightMap:We,bumpMap:Re,normalMap:De,displacementMap:h&&Ee,emissiveMap:tt,normalMapObjectSpace:De&&b.normalMapType===gc,normalMapTangentSpace:De&&b.normalMapType===mc,metalnessMap:Ae,roughnessMap:R,anisotropy:y,anisotropyMap:le,clearcoat:H,clearcoatMap:ne,clearcoatNormalMap:Xe,clearcoatRoughnessMap:ae,dispersion:j,iridescence:ee,iridescenceMap:Me,iridescenceThicknessMap:Le,sheen:Y,sheenColorMap:Ue,sheenRoughnessMap:Se,specularMap:Ke,specularColorMap:ze,specularIntensityMap:ht,transmission:Te,transmissionMap:I,thicknessMap:me,gradientMap:q,opaque:b.transparent===!1&&b.blending===mn&&b.alphaToCoverage===!1,alphaMap:Q,alphaTest:xe,alphaHash:ve,combine:b.combine,mapUv:he&&g(b.map.channel),aoMapUv:L&&g(b.aoMap.channel),lightMapUv:We&&g(b.lightMap.channel),bumpMapUv:Re&&g(b.bumpMap.channel),normalMapUv:De&&g(b.normalMap.channel),displacementMapUv:Ee&&g(b.displacementMap.channel),emissiveMapUv:tt&&g(b.emissiveMap.channel),metalnessMapUv:Ae&&g(b.metalnessMap.channel),roughnessMapUv:R&&g(b.roughnessMap.channel),anisotropyMapUv:le&&g(b.anisotropyMap.channel),clearcoatMapUv:ne&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:Xe&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ae&&g(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:Se&&g(b.sheenRoughnessMap.channel),specularMapUv:Ke&&g(b.specularMap.channel),specularColorMapUv:ze&&g(b.specularColorMap.channel),specularIntensityMapUv:ht&&g(b.specularIntensityMap.channel),transmissionMapUv:I&&g(b.transmissionMap.channel),thicknessMapUv:me&&g(b.thicknessMap.channel),alphaMapUv:Q&&g(b.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(De||y),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!G.attributes.uv&&(he||Q),fog:!!B,useFog:b.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:$,skinning:N.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:we,morphTextureStride:Fe,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:a.shadowMap.enabled&&D.length>0,shadowMapType:a.shadowMap.type,toneMapping:ft,decodeVideoTexture:he&&b.map.isVideoTexture===!0&&Qe.getTransfer(b.map.colorSpace)===lt,decodeVideoTextureEmissive:tt&&b.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(b.emissiveMap.colorSpace)===lt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Tt,flipSided:b.side===Nt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Be&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&b.extensions.multiDraw===!0||ie)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return At.vertexUv1s=c.has(1),At.vertexUv2s=c.has(2),At.vertexUv3s=c.has(3),c.clear(),At}function p(b){const _=[];if(b.shaderID?_.push(b.shaderID):(_.push(b.customVertexShaderID),_.push(b.customFragmentShaderID)),b.defines!==void 0)for(const D in b.defines)_.push(D),_.push(b.defines[D]);return b.isRawShaderMaterial===!1&&(x(_,b),M(_,b),_.push(a.outputColorSpace)),_.push(b.customProgramCacheKey),_.join()}function x(b,_){b.push(_.precision),b.push(_.outputColorSpace),b.push(_.envMapMode),b.push(_.envMapCubeUVHeight),b.push(_.mapUv),b.push(_.alphaMapUv),b.push(_.lightMapUv),b.push(_.aoMapUv),b.push(_.bumpMapUv),b.push(_.normalMapUv),b.push(_.displacementMapUv),b.push(_.emissiveMapUv),b.push(_.metalnessMapUv),b.push(_.roughnessMapUv),b.push(_.anisotropyMapUv),b.push(_.clearcoatMapUv),b.push(_.clearcoatNormalMapUv),b.push(_.clearcoatRoughnessMapUv),b.push(_.iridescenceMapUv),b.push(_.iridescenceThicknessMapUv),b.push(_.sheenColorMapUv),b.push(_.sheenRoughnessMapUv),b.push(_.specularMapUv),b.push(_.specularColorMapUv),b.push(_.specularIntensityMapUv),b.push(_.transmissionMapUv),b.push(_.thicknessMapUv),b.push(_.combine),b.push(_.fogExp2),b.push(_.sizeAttenuation),b.push(_.morphTargetsCount),b.push(_.morphAttributeCount),b.push(_.numDirLights),b.push(_.numPointLights),b.push(_.numSpotLights),b.push(_.numSpotLightMaps),b.push(_.numHemiLights),b.push(_.numRectAreaLights),b.push(_.numDirLightShadows),b.push(_.numPointLightShadows),b.push(_.numSpotLightShadows),b.push(_.numSpotLightShadowsWithMaps),b.push(_.numLightProbes),b.push(_.shadowMapType),b.push(_.toneMapping),b.push(_.numClippingPlanes),b.push(_.numClipIntersection),b.push(_.depthPacking)}function M(b,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),b.push(o.mask)}function S(b){const _=v[b.type];let D;if(_){const U=ri[_];D=lh.clone(U.uniforms)}else D=b.uniforms;return D}function C(b,_){let D;for(let U=0,N=u.length;U<N;U++){const B=u[U];if(B.cacheKey===_){D=B,++D.usedTimes;break}}return D===void 0&&(D=new Pf(a,_,b,s),u.push(D)),D}function A(b){if(--b.usedTimes===0){const _=u.indexOf(b);u[_]=u[u.length-1],u.pop(),b.destroy()}}function T(b){l.remove(b)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:S,acquireProgram:C,releaseProgram:A,releaseShaderCache:T,programs:u,dispose:P}}function kf(){let a=new WeakMap;function e(r){return a.has(r)}function t(r){let o=a.get(r);return o===void 0&&(o={},a.set(r,o)),o}function i(r){a.delete(r)}function n(r,o,l){a.get(r)[o]=l}function s(){a=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:s}}function Nf(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.material.id!==e.material.id?a.material.id-e.material.id:a.z!==e.z?a.z-e.z:a.id-e.id}function Io(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.z!==e.z?e.z-a.z:a.id-e.id}function Uo(){const a=[];let e=0;const t=[],i=[],n=[];function s(){e=0,t.length=0,i.length=0,n.length=0}function r(d,h,f,v,g,m){let p=a[e];return p===void 0?(p={id:d.id,object:d,geometry:h,material:f,groupOrder:v,renderOrder:d.renderOrder,z:g,group:m},a[e]=p):(p.id=d.id,p.object=d,p.geometry=h,p.material=f,p.groupOrder=v,p.renderOrder=d.renderOrder,p.z=g,p.group=m),e++,p}function o(d,h,f,v,g,m){const p=r(d,h,f,v,g,m);f.transmission>0?i.push(p):f.transparent===!0?n.push(p):t.push(p)}function l(d,h,f,v,g,m){const p=r(d,h,f,v,g,m);f.transmission>0?i.unshift(p):f.transparent===!0?n.unshift(p):t.unshift(p)}function c(d,h){t.length>1&&t.sort(d||Nf),i.length>1&&i.sort(h||Io),n.length>1&&n.sort(h||Io)}function u(){for(let d=e,h=a.length;d<h;d++){const f=a[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:n,init:s,push:o,unshift:l,finish:u,sort:c}}function Ff(){let a=new WeakMap;function e(i,n){const s=a.get(i);let r;return s===void 0?(r=new Uo,a.set(i,[r])):n>=s.length?(r=new Uo,s.push(r)):r=s[n],r}function t(){a=new WeakMap}return{get:e,dispose:t}}function Bf(){const a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new E,color:new et};break;case"SpotLight":t={position:new E,direction:new E,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new E,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new E,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new E,halfWidth:new E,halfHeight:new E};break}return a[e.id]=t,t}}}function Of(){const a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[e.id]=t,t}}}let zf=0;function Hf(a,e){return(e.castShadow?2:0)-(a.castShadow?2:0)+(e.map?1:0)-(a.map?1:0)}function Gf(a){const e=new Bf,t=Of(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new E);const n=new E,s=new vt,r=new vt;function o(c){let u=0,d=0,h=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let f=0,v=0,g=0,m=0,p=0,x=0,M=0,S=0,C=0,A=0,T=0;c.sort(Hf);for(let b=0,_=c.length;b<_;b++){const D=c[b],U=D.color,N=D.intensity,B=D.distance,G=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=U.r*N,d+=U.g*N,h+=U.b*N;else if(D.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(D.sh.coefficients[z],N);T++}else if(D.isDirectionalLight){const z=e.get(D);if(z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const X=D.shadow,O=t.get(D);O.shadowIntensity=X.intensity,O.shadowBias=X.bias,O.shadowNormalBias=X.normalBias,O.shadowRadius=X.radius,O.shadowMapSize=X.mapSize,i.directionalShadow[f]=O,i.directionalShadowMap[f]=G,i.directionalShadowMatrix[f]=D.shadow.matrix,x++}i.directional[f]=z,f++}else if(D.isSpotLight){const z=e.get(D);z.position.setFromMatrixPosition(D.matrixWorld),z.color.copy(U).multiplyScalar(N),z.distance=B,z.coneCos=Math.cos(D.angle),z.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),z.decay=D.decay,i.spot[g]=z;const X=D.shadow;if(D.map&&(i.spotLightMap[C]=D.map,C++,X.updateMatrices(D),D.castShadow&&A++),i.spotLightMatrix[g]=X.matrix,D.castShadow){const O=t.get(D);O.shadowIntensity=X.intensity,O.shadowBias=X.bias,O.shadowNormalBias=X.normalBias,O.shadowRadius=X.radius,O.shadowMapSize=X.mapSize,i.spotShadow[g]=O,i.spotShadowMap[g]=G,S++}g++}else if(D.isRectAreaLight){const z=e.get(D);z.color.copy(U).multiplyScalar(N),z.halfWidth.set(D.width*.5,0,0),z.halfHeight.set(0,D.height*.5,0),i.rectArea[m]=z,m++}else if(D.isPointLight){const z=e.get(D);if(z.color.copy(D.color).multiplyScalar(D.intensity),z.distance=D.distance,z.decay=D.decay,D.castShadow){const X=D.shadow,O=t.get(D);O.shadowIntensity=X.intensity,O.shadowBias=X.bias,O.shadowNormalBias=X.normalBias,O.shadowRadius=X.radius,O.shadowMapSize=X.mapSize,O.shadowCameraNear=X.camera.near,O.shadowCameraFar=X.camera.far,i.pointShadow[v]=O,i.pointShadowMap[v]=G,i.pointShadowMatrix[v]=D.shadow.matrix,M++}i.point[v]=z,v++}else if(D.isHemisphereLight){const z=e.get(D);z.skyColor.copy(D.color).multiplyScalar(N),z.groundColor.copy(D.groundColor).multiplyScalar(N),i.hemi[p]=z,p++}}m>0&&(a.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ue.LTC_FLOAT_1,i.rectAreaLTC2=ue.LTC_FLOAT_2):(i.rectAreaLTC1=ue.LTC_HALF_1,i.rectAreaLTC2=ue.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;const P=i.hash;(P.directionalLength!==f||P.pointLength!==v||P.spotLength!==g||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==x||P.numPointShadows!==M||P.numSpotShadows!==S||P.numSpotMaps!==C||P.numLightProbes!==T)&&(i.directional.length=f,i.spot.length=g,i.rectArea.length=m,i.point.length=v,i.hemi.length=p,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=S+C-A,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=T,P.directionalLength=f,P.pointLength=v,P.spotLength=g,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=x,P.numPointShadows=M,P.numSpotShadows=S,P.numSpotMaps=C,P.numLightProbes=T,i.version=zf++)}function l(c,u){let d=0,h=0,f=0,v=0,g=0;const m=u.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){const M=c[p];if(M.isDirectionalLight){const S=i.directional[d];S.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(m),d++}else if(M.isSpotLight){const S=i.spot[f];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(m),f++}else if(M.isRectAreaLight){const S=i.rectArea[v];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),r.identity(),s.copy(M.matrixWorld),s.premultiply(m),r.extractRotation(s),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(r),S.halfHeight.applyMatrix4(r),v++}else if(M.isPointLight){const S=i.point[h];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),h++}else if(M.isHemisphereLight){const S=i.hemi[g];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function ko(a){const e=new Gf(a),t=[],i=[];function n(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function r(u){i.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:r}}function Vf(a){let e=new WeakMap;function t(n,s=0){const r=e.get(n);let o;return r===void 0?(o=new ko(a),e.set(n,[o])):s>=r.length?(o=new ko(a),r.push(o)):o=r[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const Wf=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xf=`uniform sampler2D shadow_pass;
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
}`;function $f(a,e,t){let i=new ul;const n=new je,s=new je,r=new xt,o=new vh({depthPacking:fc}),l=new xh,c={},u=t.maxTextureSize,d={[_i]:Nt,[Nt]:_i,[Tt]:Tt},h=new Si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new je},radius:{value:4}},vertexShader:Wf,fragmentShader:Xf}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const v=new Ve;v.setAttribute("position",new Lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new Ge(v,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Go;let p=this.type;this.render=function(A,T,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const b=a.getRenderTarget(),_=a.getActiveCubeFace(),D=a.getActiveMipmapLevel(),U=a.state;U.setBlending(Pi),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const N=p!==mi&&this.type===mi,B=p===mi&&this.type!==mi;for(let G=0,z=A.length;G<z;G++){const X=A[G],O=X.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;n.copy(O.mapSize);const oe=O.getFrameExtents();if(n.multiply(oe),s.copy(O.mapSize),(n.x>u||n.y>u)&&(n.x>u&&(s.x=Math.floor(u/oe.x),n.x=s.x*oe.x,O.mapSize.x=s.x),n.y>u&&(s.y=Math.floor(u/oe.y),n.y=s.y*oe.y,O.mapSize.y=s.y)),O.map===null||N===!0||B===!0){const we=this.type!==mi?{minFilter:si,magFilter:si}:{};O.map!==null&&O.map.dispose(),O.map=new Yi(n.x,n.y,we),O.map.texture.name=X.name+".shadowMap",O.camera.updateProjectionMatrix()}a.setRenderTarget(O.map),a.clear();const pe=O.getViewportCount();for(let we=0;we<pe;we++){const Fe=O.getViewport(we);r.set(s.x*Fe.x,s.y*Fe.y,s.x*Fe.z,s.y*Fe.w),U.viewport(r),O.updateMatrices(X,we),i=O.getFrustum(),S(T,P,O.camera,X,this.type)}O.isPointLightShadow!==!0&&this.type===mi&&x(O,P),O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,a.setRenderTarget(b,_,D)};function x(A,T){const P=e.update(g);h.defines.VSM_SAMPLES!==A.blurSamples&&(h.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Yi(n.x,n.y)),h.uniforms.shadow_pass.value=A.map.texture,h.uniforms.resolution.value=A.mapSize,h.uniforms.radius.value=A.radius,a.setRenderTarget(A.mapPass),a.clear(),a.renderBufferDirect(T,null,P,h,g,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,a.setRenderTarget(A.map),a.clear(),a.renderBufferDirect(T,null,P,f,g,null)}function M(A,T,P,b){let _=null;const D=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)_=D;else if(_=P.isPointLight===!0?l:o,a.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const U=_.uuid,N=T.uuid;let B=c[U];B===void 0&&(B={},c[U]=B);let G=B[N];G===void 0&&(G=_.clone(),B[N]=G,T.addEventListener("dispose",C)),_=G}if(_.visible=T.visible,_.wireframe=T.wireframe,b===mi?_.side=T.shadowSide!==null?T.shadowSide:T.side:_.side=T.shadowSide!==null?T.shadowSide:d[T.side],_.alphaMap=T.alphaMap,_.alphaTest=T.alphaTest,_.map=T.map,_.clipShadows=T.clipShadows,_.clippingPlanes=T.clippingPlanes,_.clipIntersection=T.clipIntersection,_.displacementMap=T.displacementMap,_.displacementScale=T.displacementScale,_.displacementBias=T.displacementBias,_.wireframeLinewidth=T.wireframeLinewidth,_.linewidth=T.linewidth,P.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const U=a.properties.get(_);U.light=P}return _}function S(A,T,P,b,_){if(A.visible===!1)return;if(A.layers.test(T.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&_===mi)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);const N=e.update(A),B=A.material;if(Array.isArray(B)){const G=N.groups;for(let z=0,X=G.length;z<X;z++){const O=G[z],oe=B[O.materialIndex];if(oe&&oe.visible){const pe=M(A,oe,b,_);A.onBeforeShadow(a,A,T,P,N,pe,O),a.renderBufferDirect(P,null,N,pe,A,O),A.onAfterShadow(a,A,T,P,N,pe,O)}}}else if(B.visible){const G=M(A,B,b,_);A.onBeforeShadow(a,A,T,P,N,G,null),a.renderBufferDirect(P,null,N,G,A,null),A.onAfterShadow(a,A,T,P,N,G,null)}}const U=A.children;for(let N=0,B=U.length;N<B;N++)S(U[N],T,P,b,_)}function C(A){A.target.removeEventListener("dispose",C);for(const P in c){const b=c[P],_=A.target.uuid;_ in b&&(b[_].dispose(),delete b[_])}}}const qf={[Aa]:Ra,[Ca]:La,[Pa]:Ia,[_n]:Da,[Ra]:Aa,[La]:Ca,[Ia]:Pa,[Da]:_n};function Yf(a,e){function t(){let I=!1;const me=new xt;let q=null;const Q=new xt(0,0,0,0);return{setMask:function(xe){q!==xe&&!I&&(a.colorMask(xe,xe,xe,xe),q=xe)},setLocked:function(xe){I=xe},setClear:function(xe,ve,Be,ft,At){At===!0&&(xe*=ft,ve*=ft,Be*=ft),me.set(xe,ve,Be,ft),Q.equals(me)===!1&&(a.clearColor(xe,ve,Be,ft),Q.copy(me))},reset:function(){I=!1,q=null,Q.set(-1,0,0,0)}}}function i(){let I=!1,me=!1,q=null,Q=null,xe=null;return{setReversed:function(ve){if(me!==ve){const Be=e.get("EXT_clip_control");me?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT);const ft=xe;xe=null,this.setClear(ft)}me=ve},getReversed:function(){return me},setTest:function(ve){ve?fe(a.DEPTH_TEST):$(a.DEPTH_TEST)},setMask:function(ve){q!==ve&&!I&&(a.depthMask(ve),q=ve)},setFunc:function(ve){if(me&&(ve=qf[ve]),Q!==ve){switch(ve){case Aa:a.depthFunc(a.NEVER);break;case Ra:a.depthFunc(a.ALWAYS);break;case Ca:a.depthFunc(a.LESS);break;case _n:a.depthFunc(a.LEQUAL);break;case Pa:a.depthFunc(a.EQUAL);break;case Da:a.depthFunc(a.GEQUAL);break;case La:a.depthFunc(a.GREATER);break;case Ia:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}Q=ve}},setLocked:function(ve){I=ve},setClear:function(ve){xe!==ve&&(me&&(ve=1-ve),a.clearDepth(ve),xe=ve)},reset:function(){I=!1,q=null,Q=null,xe=null,me=!1}}}function n(){let I=!1,me=null,q=null,Q=null,xe=null,ve=null,Be=null,ft=null,At=null;return{setTest:function(at){I||(at?fe(a.STENCIL_TEST):$(a.STENCIL_TEST))},setMask:function(at){me!==at&&!I&&(a.stencilMask(at),me=at)},setFunc:function(at,Kt,ci){(q!==at||Q!==Kt||xe!==ci)&&(a.stencilFunc(at,Kt,ci),q=at,Q=Kt,xe=ci)},setOp:function(at,Kt,ci){(ve!==at||Be!==Kt||ft!==ci)&&(a.stencilOp(at,Kt,ci),ve=at,Be=Kt,ft=ci)},setLocked:function(at){I=at},setClear:function(at){At!==at&&(a.clearStencil(at),At=at)},reset:function(){I=!1,me=null,q=null,Q=null,xe=null,ve=null,Be=null,ft=null,At=null}}}const s=new t,r=new i,o=new n,l=new WeakMap,c=new WeakMap;let u={},d={},h=new WeakMap,f=[],v=null,g=!1,m=null,p=null,x=null,M=null,S=null,C=null,A=null,T=new et(0,0,0),P=0,b=!1,_=null,D=null,U=null,N=null,B=null;const G=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,X=0;const O=a.getParameter(a.VERSION);O.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(O)[1]),z=X>=1):O.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),z=X>=2);let oe=null,pe={};const we=a.getParameter(a.SCISSOR_BOX),Fe=a.getParameter(a.VIEWPORT),st=new xt().fromArray(we),K=new xt().fromArray(Fe);function ce(I,me,q,Q){const xe=new Uint8Array(4),ve=a.createTexture();a.bindTexture(I,ve),a.texParameteri(I,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(I,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let Be=0;Be<q;Be++)I===a.TEXTURE_3D||I===a.TEXTURE_2D_ARRAY?a.texImage3D(me,0,a.RGBA,1,1,Q,0,a.RGBA,a.UNSIGNED_BYTE,xe):a.texImage2D(me+Be,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,xe);return ve}const be={};be[a.TEXTURE_2D]=ce(a.TEXTURE_2D,a.TEXTURE_2D,1),be[a.TEXTURE_CUBE_MAP]=ce(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[a.TEXTURE_2D_ARRAY]=ce(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),be[a.TEXTURE_3D]=ce(a.TEXTURE_3D,a.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),fe(a.DEPTH_TEST),r.setFunc(_n),Re(!1),De(kr),fe(a.CULL_FACE),L(Pi);function fe(I){u[I]!==!0&&(a.enable(I),u[I]=!0)}function $(I){u[I]!==!1&&(a.disable(I),u[I]=!1)}function te(I,me){return d[I]!==me?(a.bindFramebuffer(I,me),d[I]=me,I===a.DRAW_FRAMEBUFFER&&(d[a.FRAMEBUFFER]=me),I===a.FRAMEBUFFER&&(d[a.DRAW_FRAMEBUFFER]=me),!0):!1}function ie(I,me){let q=f,Q=!1;if(I){q=h.get(me),q===void 0&&(q=[],h.set(me,q));const xe=I.textures;if(q.length!==xe.length||q[0]!==a.COLOR_ATTACHMENT0){for(let ve=0,Be=xe.length;ve<Be;ve++)q[ve]=a.COLOR_ATTACHMENT0+ve;q.length=xe.length,Q=!0}}else q[0]!==a.BACK&&(q[0]=a.BACK,Q=!0);Q&&a.drawBuffers(q)}function he(I){return v!==I?(a.useProgram(I),v=I,!0):!1}const J={[Vi]:a.FUNC_ADD,[zl]:a.FUNC_SUBTRACT,[Hl]:a.FUNC_REVERSE_SUBTRACT};J[Gl]=a.MIN,J[Vl]=a.MAX;const de={[Wl]:a.ZERO,[Xl]:a.ONE,[$l]:a.SRC_COLOR,[Ea]:a.SRC_ALPHA,[Jl]:a.SRC_ALPHA_SATURATE,[Zl]:a.DST_COLOR,[Yl]:a.DST_ALPHA,[ql]:a.ONE_MINUS_SRC_COLOR,[Ta]:a.ONE_MINUS_SRC_ALPHA,[jl]:a.ONE_MINUS_DST_COLOR,[Kl]:a.ONE_MINUS_DST_ALPHA,[Ql]:a.CONSTANT_COLOR,[ec]:a.ONE_MINUS_CONSTANT_COLOR,[tc]:a.CONSTANT_ALPHA,[ic]:a.ONE_MINUS_CONSTANT_ALPHA};function L(I,me,q,Q,xe,ve,Be,ft,At,at){if(I===Pi){g===!0&&($(a.BLEND),g=!1);return}if(g===!1&&(fe(a.BLEND),g=!0),I!==Ol){if(I!==m||at!==b){if((p!==Vi||S!==Vi)&&(a.blendEquation(a.FUNC_ADD),p=Vi,S=Vi),at)switch(I){case mn:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Nr:a.blendFunc(a.ONE,a.ONE);break;case Fr:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case Br:a.blendFuncSeparate(a.ZERO,a.SRC_COLOR,a.ZERO,a.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case mn:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Nr:a.blendFunc(a.SRC_ALPHA,a.ONE);break;case Fr:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case Br:a.blendFunc(a.ZERO,a.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}x=null,M=null,C=null,A=null,T.set(0,0,0),P=0,m=I,b=at}return}xe=xe||me,ve=ve||q,Be=Be||Q,(me!==p||xe!==S)&&(a.blendEquationSeparate(J[me],J[xe]),p=me,S=xe),(q!==x||Q!==M||ve!==C||Be!==A)&&(a.blendFuncSeparate(de[q],de[Q],de[ve],de[Be]),x=q,M=Q,C=ve,A=Be),(ft.equals(T)===!1||At!==P)&&(a.blendColor(ft.r,ft.g,ft.b,At),T.copy(ft),P=At),m=I,b=!1}function We(I,me){I.side===Tt?$(a.CULL_FACE):fe(a.CULL_FACE);let q=I.side===Nt;me&&(q=!q),Re(q),I.blending===mn&&I.transparent===!1?L(Pi):L(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),r.setFunc(I.depthFunc),r.setTest(I.depthTest),r.setMask(I.depthWrite),s.setMask(I.colorWrite);const Q=I.stencilWrite;o.setTest(Q),Q&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),tt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?fe(a.SAMPLE_ALPHA_TO_COVERAGE):$(a.SAMPLE_ALPHA_TO_COVERAGE)}function Re(I){_!==I&&(I?a.frontFace(a.CW):a.frontFace(a.CCW),_=I)}function De(I){I!==Nl?(fe(a.CULL_FACE),I!==D&&(I===kr?a.cullFace(a.BACK):I===Fl?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):$(a.CULL_FACE),D=I}function Ee(I){I!==U&&(z&&a.lineWidth(I),U=I)}function tt(I,me,q){I?(fe(a.POLYGON_OFFSET_FILL),(N!==me||B!==q)&&(a.polygonOffset(me,q),N=me,B=q)):$(a.POLYGON_OFFSET_FILL)}function Ae(I){I?fe(a.SCISSOR_TEST):$(a.SCISSOR_TEST)}function R(I){I===void 0&&(I=a.TEXTURE0+G-1),oe!==I&&(a.activeTexture(I),oe=I)}function y(I,me,q){q===void 0&&(oe===null?q=a.TEXTURE0+G-1:q=oe);let Q=pe[q];Q===void 0&&(Q={type:void 0,texture:void 0},pe[q]=Q),(Q.type!==I||Q.texture!==me)&&(oe!==q&&(a.activeTexture(q),oe=q),a.bindTexture(I,me||be[I]),Q.type=I,Q.texture=me)}function H(){const I=pe[oe];I!==void 0&&I.type!==void 0&&(a.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function j(){try{a.compressedTexImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ee(){try{a.compressedTexImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Y(){try{a.texSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Te(){try{a.texSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function le(){try{a.compressedTexSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ne(){try{a.compressedTexSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Xe(){try{a.texStorage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ae(){try{a.texStorage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Me(){try{a.texImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Le(){try{a.texImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ue(I){st.equals(I)===!1&&(a.scissor(I.x,I.y,I.z,I.w),st.copy(I))}function Se(I){K.equals(I)===!1&&(a.viewport(I.x,I.y,I.z,I.w),K.copy(I))}function Ke(I,me){let q=c.get(me);q===void 0&&(q=new WeakMap,c.set(me,q));let Q=q.get(I);Q===void 0&&(Q=a.getUniformBlockIndex(me,I.name),q.set(I,Q))}function ze(I,me){const Q=c.get(me).get(I);l.get(me)!==Q&&(a.uniformBlockBinding(me,Q,I.__bindingPointIndex),l.set(me,Q))}function ht(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),r.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),u={},oe=null,pe={},d={},h=new WeakMap,f=[],v=null,g=!1,m=null,p=null,x=null,M=null,S=null,C=null,A=null,T=new et(0,0,0),P=0,b=!1,_=null,D=null,U=null,N=null,B=null,st.set(0,0,a.canvas.width,a.canvas.height),K.set(0,0,a.canvas.width,a.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:fe,disable:$,bindFramebuffer:te,drawBuffers:ie,useProgram:he,setBlending:L,setMaterial:We,setFlipSided:Re,setCullFace:De,setLineWidth:Ee,setPolygonOffset:tt,setScissorTest:Ae,activeTexture:R,bindTexture:y,unbindTexture:H,compressedTexImage2D:j,compressedTexImage3D:ee,texImage2D:Me,texImage3D:Le,updateUBOMapping:Ke,uniformBlockBinding:ze,texStorage2D:Xe,texStorage3D:ae,texSubImage2D:Y,texSubImage3D:Te,compressedTexSubImage2D:le,compressedTexSubImage3D:ne,scissor:Ue,viewport:Se,reset:ht}}function Kf(a,e,t,i,n,s,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new je,u=new WeakMap;let d;const h=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(R,y){return f?new OffscreenCanvas(R,y):ks("canvas")}function g(R,y,H){let j=1;const ee=Ae(R);if((ee.width>H||ee.height>H)&&(j=H/Math.max(ee.width,ee.height)),j<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const Y=Math.floor(j*ee.width),Te=Math.floor(j*ee.height);d===void 0&&(d=v(Y,Te));const le=y?v(Y,Te):d;return le.width=Y,le.height=Te,le.getContext("2d").drawImage(R,0,0,Y,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+Y+"x"+Te+")."),le}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){a.generateMipmap(R)}function x(R){return R.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?a.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function M(R,y,H,j,ee=!1){if(R!==null){if(a[R]!==void 0)return a[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Y=y;if(y===a.RED&&(H===a.FLOAT&&(Y=a.R32F),H===a.HALF_FLOAT&&(Y=a.R16F),H===a.UNSIGNED_BYTE&&(Y=a.R8)),y===a.RED_INTEGER&&(H===a.UNSIGNED_BYTE&&(Y=a.R8UI),H===a.UNSIGNED_SHORT&&(Y=a.R16UI),H===a.UNSIGNED_INT&&(Y=a.R32UI),H===a.BYTE&&(Y=a.R8I),H===a.SHORT&&(Y=a.R16I),H===a.INT&&(Y=a.R32I)),y===a.RG&&(H===a.FLOAT&&(Y=a.RG32F),H===a.HALF_FLOAT&&(Y=a.RG16F),H===a.UNSIGNED_BYTE&&(Y=a.RG8)),y===a.RG_INTEGER&&(H===a.UNSIGNED_BYTE&&(Y=a.RG8UI),H===a.UNSIGNED_SHORT&&(Y=a.RG16UI),H===a.UNSIGNED_INT&&(Y=a.RG32UI),H===a.BYTE&&(Y=a.RG8I),H===a.SHORT&&(Y=a.RG16I),H===a.INT&&(Y=a.RG32I)),y===a.RGB_INTEGER&&(H===a.UNSIGNED_BYTE&&(Y=a.RGB8UI),H===a.UNSIGNED_SHORT&&(Y=a.RGB16UI),H===a.UNSIGNED_INT&&(Y=a.RGB32UI),H===a.BYTE&&(Y=a.RGB8I),H===a.SHORT&&(Y=a.RGB16I),H===a.INT&&(Y=a.RGB32I)),y===a.RGBA_INTEGER&&(H===a.UNSIGNED_BYTE&&(Y=a.RGBA8UI),H===a.UNSIGNED_SHORT&&(Y=a.RGBA16UI),H===a.UNSIGNED_INT&&(Y=a.RGBA32UI),H===a.BYTE&&(Y=a.RGBA8I),H===a.SHORT&&(Y=a.RGBA16I),H===a.INT&&(Y=a.RGBA32I)),y===a.RGB&&H===a.UNSIGNED_INT_5_9_9_9_REV&&(Y=a.RGB9_E5),y===a.RGBA){const Te=ee?Is:Qe.getTransfer(j);H===a.FLOAT&&(Y=a.RGBA32F),H===a.HALF_FLOAT&&(Y=a.RGBA16F),H===a.UNSIGNED_BYTE&&(Y=Te===lt?a.SRGB8_ALPHA8:a.RGBA8),H===a.UNSIGNED_SHORT_4_4_4_4&&(Y=a.RGBA4),H===a.UNSIGNED_SHORT_5_5_5_1&&(Y=a.RGB5_A1)}return(Y===a.R16F||Y===a.R32F||Y===a.RG16F||Y===a.RG32F||Y===a.RGBA16F||Y===a.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function S(R,y){let H;return R?y===null||y===qi||y===yn?H=a.DEPTH24_STENCIL8:y===gi?H=a.DEPTH32F_STENCIL8:y===Hn&&(H=a.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===qi||y===yn?H=a.DEPTH_COMPONENT24:y===gi?H=a.DEPTH_COMPONENT32F:y===Hn&&(H=a.DEPTH_COMPONENT16),H}function C(R,y){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==si&&R.minFilter!==oi?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function A(R){const y=R.target;y.removeEventListener("dispose",A),P(y),y.isVideoTexture&&u.delete(y)}function T(R){const y=R.target;y.removeEventListener("dispose",T),_(y)}function P(R){const y=i.get(R);if(y.__webglInit===void 0)return;const H=R.source,j=h.get(H);if(j){const ee=j[y.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&b(R),Object.keys(j).length===0&&h.delete(H)}i.remove(R)}function b(R){const y=i.get(R);a.deleteTexture(y.__webglTexture);const H=R.source,j=h.get(H);delete j[y.__cacheKey],r.memory.textures--}function _(R){const y=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(y.__webglFramebuffer[j]))for(let ee=0;ee<y.__webglFramebuffer[j].length;ee++)a.deleteFramebuffer(y.__webglFramebuffer[j][ee]);else a.deleteFramebuffer(y.__webglFramebuffer[j]);y.__webglDepthbuffer&&a.deleteRenderbuffer(y.__webglDepthbuffer[j])}else{if(Array.isArray(y.__webglFramebuffer))for(let j=0;j<y.__webglFramebuffer.length;j++)a.deleteFramebuffer(y.__webglFramebuffer[j]);else a.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&a.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&a.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let j=0;j<y.__webglColorRenderbuffer.length;j++)y.__webglColorRenderbuffer[j]&&a.deleteRenderbuffer(y.__webglColorRenderbuffer[j]);y.__webglDepthRenderbuffer&&a.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const H=R.textures;for(let j=0,ee=H.length;j<ee;j++){const Y=i.get(H[j]);Y.__webglTexture&&(a.deleteTexture(Y.__webglTexture),r.memory.textures--),i.remove(H[j])}i.remove(R)}let D=0;function U(){D=0}function N(){const R=D;return R>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+n.maxTextures),D+=1,R}function B(R){const y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function G(R,y){const H=i.get(R);if(R.isVideoTexture&&Ee(R),R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){const j=R.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(H,R,y);return}}t.bindTexture(a.TEXTURE_2D,H.__webglTexture,a.TEXTURE0+y)}function z(R,y){const H=i.get(R);if(R.version>0&&H.__version!==R.version){K(H,R,y);return}t.bindTexture(a.TEXTURE_2D_ARRAY,H.__webglTexture,a.TEXTURE0+y)}function X(R,y){const H=i.get(R);if(R.version>0&&H.__version!==R.version){K(H,R,y);return}t.bindTexture(a.TEXTURE_3D,H.__webglTexture,a.TEXTURE0+y)}function O(R,y){const H=i.get(R);if(R.version>0&&H.__version!==R.version){ce(H,R,y);return}t.bindTexture(a.TEXTURE_CUBE_MAP,H.__webglTexture,a.TEXTURE0+y)}const oe={[Na]:a.REPEAT,[Xi]:a.CLAMP_TO_EDGE,[Fa]:a.MIRRORED_REPEAT},pe={[si]:a.NEAREST,[uc]:a.NEAREST_MIPMAP_NEAREST,[Jn]:a.NEAREST_MIPMAP_LINEAR,[oi]:a.LINEAR,[qs]:a.LINEAR_MIPMAP_NEAREST,[$i]:a.LINEAR_MIPMAP_LINEAR},we={[vc]:a.NEVER,[bc]:a.ALWAYS,[xc]:a.LESS,[tl]:a.LEQUAL,[_c]:a.EQUAL,[yc]:a.GEQUAL,[Mc]:a.GREATER,[Sc]:a.NOTEQUAL};function Fe(R,y){if(y.type===gi&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===oi||y.magFilter===qs||y.magFilter===Jn||y.magFilter===$i||y.minFilter===oi||y.minFilter===qs||y.minFilter===Jn||y.minFilter===$i)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(R,a.TEXTURE_WRAP_S,oe[y.wrapS]),a.texParameteri(R,a.TEXTURE_WRAP_T,oe[y.wrapT]),(R===a.TEXTURE_3D||R===a.TEXTURE_2D_ARRAY)&&a.texParameteri(R,a.TEXTURE_WRAP_R,oe[y.wrapR]),a.texParameteri(R,a.TEXTURE_MAG_FILTER,pe[y.magFilter]),a.texParameteri(R,a.TEXTURE_MIN_FILTER,pe[y.minFilter]),y.compareFunction&&(a.texParameteri(R,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(R,a.TEXTURE_COMPARE_FUNC,we[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===si||y.minFilter!==Jn&&y.minFilter!==$i||y.type===gi&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");a.texParameterf(R,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,n.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function st(R,y){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",A));const j=y.source;let ee=h.get(j);ee===void 0&&(ee={},h.set(j,ee));const Y=B(y);if(Y!==R.__cacheKey){ee[Y]===void 0&&(ee[Y]={texture:a.createTexture(),usedTimes:0},r.memory.textures++,H=!0),ee[Y].usedTimes++;const Te=ee[R.__cacheKey];Te!==void 0&&(ee[R.__cacheKey].usedTimes--,Te.usedTimes===0&&b(y)),R.__cacheKey=Y,R.__webglTexture=ee[Y].texture}return H}function K(R,y,H){let j=a.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(j=a.TEXTURE_2D_ARRAY),y.isData3DTexture&&(j=a.TEXTURE_3D);const ee=st(R,y),Y=y.source;t.bindTexture(j,R.__webglTexture,a.TEXTURE0+H);const Te=i.get(Y);if(Y.version!==Te.__version||ee===!0){t.activeTexture(a.TEXTURE0+H);const le=Qe.getPrimaries(Qe.workingColorSpace),ne=y.colorSpace===Ci?null:Qe.getPrimaries(y.colorSpace),Xe=y.colorSpace===Ci||le===ne?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,y.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,y.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe);let ae=g(y.image,!1,n.maxTextureSize);ae=tt(y,ae);const Me=s.convert(y.format,y.colorSpace),Le=s.convert(y.type);let Ue=M(y.internalFormat,Me,Le,y.colorSpace,y.isVideoTexture);Fe(j,y);let Se;const Ke=y.mipmaps,ze=y.isVideoTexture!==!0,ht=Te.__version===void 0||ee===!0,I=Y.dataReady,me=C(y,ae);if(y.isDepthTexture)Ue=S(y.format===bn,y.type),ht&&(ze?t.texStorage2D(a.TEXTURE_2D,1,Ue,ae.width,ae.height):t.texImage2D(a.TEXTURE_2D,0,Ue,ae.width,ae.height,0,Me,Le,null));else if(y.isDataTexture)if(Ke.length>0){ze&&ht&&t.texStorage2D(a.TEXTURE_2D,me,Ue,Ke[0].width,Ke[0].height);for(let q=0,Q=Ke.length;q<Q;q++)Se=Ke[q],ze?I&&t.texSubImage2D(a.TEXTURE_2D,q,0,0,Se.width,Se.height,Me,Le,Se.data):t.texImage2D(a.TEXTURE_2D,q,Ue,Se.width,Se.height,0,Me,Le,Se.data);y.generateMipmaps=!1}else ze?(ht&&t.texStorage2D(a.TEXTURE_2D,me,Ue,ae.width,ae.height),I&&t.texSubImage2D(a.TEXTURE_2D,0,0,0,ae.width,ae.height,Me,Le,ae.data)):t.texImage2D(a.TEXTURE_2D,0,Ue,ae.width,ae.height,0,Me,Le,ae.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ze&&ht&&t.texStorage3D(a.TEXTURE_2D_ARRAY,me,Ue,Ke[0].width,Ke[0].height,ae.depth);for(let q=0,Q=Ke.length;q<Q;q++)if(Se=Ke[q],y.format!==ni)if(Me!==null)if(ze){if(I)if(y.layerUpdates.size>0){const xe=ho(Se.width,Se.height,y.format,y.type);for(const ve of y.layerUpdates){const Be=Se.data.subarray(ve*xe/Se.data.BYTES_PER_ELEMENT,(ve+1)*xe/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,q,0,0,ve,Se.width,Se.height,1,Me,Be)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,q,0,0,0,Se.width,Se.height,ae.depth,Me,Se.data)}else t.compressedTexImage3D(a.TEXTURE_2D_ARRAY,q,Ue,Se.width,Se.height,ae.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ze?I&&t.texSubImage3D(a.TEXTURE_2D_ARRAY,q,0,0,0,Se.width,Se.height,ae.depth,Me,Le,Se.data):t.texImage3D(a.TEXTURE_2D_ARRAY,q,Ue,Se.width,Se.height,ae.depth,0,Me,Le,Se.data)}else{ze&&ht&&t.texStorage2D(a.TEXTURE_2D,me,Ue,Ke[0].width,Ke[0].height);for(let q=0,Q=Ke.length;q<Q;q++)Se=Ke[q],y.format!==ni?Me!==null?ze?I&&t.compressedTexSubImage2D(a.TEXTURE_2D,q,0,0,Se.width,Se.height,Me,Se.data):t.compressedTexImage2D(a.TEXTURE_2D,q,Ue,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ze?I&&t.texSubImage2D(a.TEXTURE_2D,q,0,0,Se.width,Se.height,Me,Le,Se.data):t.texImage2D(a.TEXTURE_2D,q,Ue,Se.width,Se.height,0,Me,Le,Se.data)}else if(y.isDataArrayTexture)if(ze){if(ht&&t.texStorage3D(a.TEXTURE_2D_ARRAY,me,Ue,ae.width,ae.height,ae.depth),I)if(y.layerUpdates.size>0){const q=ho(ae.width,ae.height,y.format,y.type);for(const Q of y.layerUpdates){const xe=ae.data.subarray(Q*q/ae.data.BYTES_PER_ELEMENT,(Q+1)*q/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,Q,ae.width,ae.height,1,Me,Le,xe)}y.clearLayerUpdates()}else t.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Me,Le,ae.data)}else t.texImage3D(a.TEXTURE_2D_ARRAY,0,Ue,ae.width,ae.height,ae.depth,0,Me,Le,ae.data);else if(y.isData3DTexture)ze?(ht&&t.texStorage3D(a.TEXTURE_3D,me,Ue,ae.width,ae.height,ae.depth),I&&t.texSubImage3D(a.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Me,Le,ae.data)):t.texImage3D(a.TEXTURE_3D,0,Ue,ae.width,ae.height,ae.depth,0,Me,Le,ae.data);else if(y.isFramebufferTexture){if(ht)if(ze)t.texStorage2D(a.TEXTURE_2D,me,Ue,ae.width,ae.height);else{let q=ae.width,Q=ae.height;for(let xe=0;xe<me;xe++)t.texImage2D(a.TEXTURE_2D,xe,Ue,q,Q,0,Me,Le,null),q>>=1,Q>>=1}}else if(Ke.length>0){if(ze&&ht){const q=Ae(Ke[0]);t.texStorage2D(a.TEXTURE_2D,me,Ue,q.width,q.height)}for(let q=0,Q=Ke.length;q<Q;q++)Se=Ke[q],ze?I&&t.texSubImage2D(a.TEXTURE_2D,q,0,0,Me,Le,Se):t.texImage2D(a.TEXTURE_2D,q,Ue,Me,Le,Se);y.generateMipmaps=!1}else if(ze){if(ht){const q=Ae(ae);t.texStorage2D(a.TEXTURE_2D,me,Ue,q.width,q.height)}I&&t.texSubImage2D(a.TEXTURE_2D,0,0,0,Me,Le,ae)}else t.texImage2D(a.TEXTURE_2D,0,Ue,Me,Le,ae);m(y)&&p(j),Te.__version=Y.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function ce(R,y,H){if(y.image.length!==6)return;const j=st(R,y),ee=y.source;t.bindTexture(a.TEXTURE_CUBE_MAP,R.__webglTexture,a.TEXTURE0+H);const Y=i.get(ee);if(ee.version!==Y.__version||j===!0){t.activeTexture(a.TEXTURE0+H);const Te=Qe.getPrimaries(Qe.workingColorSpace),le=y.colorSpace===Ci?null:Qe.getPrimaries(y.colorSpace),ne=y.colorSpace===Ci||Te===le?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,y.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,y.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);const Xe=y.isCompressedTexture||y.image[0].isCompressedTexture,ae=y.image[0]&&y.image[0].isDataTexture,Me=[];for(let Q=0;Q<6;Q++)!Xe&&!ae?Me[Q]=g(y.image[Q],!0,n.maxCubemapSize):Me[Q]=ae?y.image[Q].image:y.image[Q],Me[Q]=tt(y,Me[Q]);const Le=Me[0],Ue=s.convert(y.format,y.colorSpace),Se=s.convert(y.type),Ke=M(y.internalFormat,Ue,Se,y.colorSpace),ze=y.isVideoTexture!==!0,ht=Y.__version===void 0||j===!0,I=ee.dataReady;let me=C(y,Le);Fe(a.TEXTURE_CUBE_MAP,y);let q;if(Xe){ze&&ht&&t.texStorage2D(a.TEXTURE_CUBE_MAP,me,Ke,Le.width,Le.height);for(let Q=0;Q<6;Q++){q=Me[Q].mipmaps;for(let xe=0;xe<q.length;xe++){const ve=q[xe];y.format!==ni?Ue!==null?ze?I&&t.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xe,0,0,ve.width,ve.height,Ue,ve.data):t.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xe,Ke,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?I&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xe,0,0,ve.width,ve.height,Ue,Se,ve.data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xe,Ke,ve.width,ve.height,0,Ue,Se,ve.data)}}}else{if(q=y.mipmaps,ze&&ht){q.length>0&&me++;const Q=Ae(Me[0]);t.texStorage2D(a.TEXTURE_CUBE_MAP,me,Ke,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(ae){ze?I&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Me[Q].width,Me[Q].height,Ue,Se,Me[Q].data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ke,Me[Q].width,Me[Q].height,0,Ue,Se,Me[Q].data);for(let xe=0;xe<q.length;xe++){const Be=q[xe].image[Q].image;ze?I&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xe+1,0,0,Be.width,Be.height,Ue,Se,Be.data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xe+1,Ke,Be.width,Be.height,0,Ue,Se,Be.data)}}else{ze?I&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ue,Se,Me[Q]):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ke,Ue,Se,Me[Q]);for(let xe=0;xe<q.length;xe++){const ve=q[xe];ze?I&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xe+1,0,0,Ue,Se,ve.image[Q]):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xe+1,Ke,Ue,Se,ve.image[Q])}}}m(y)&&p(a.TEXTURE_CUBE_MAP),Y.__version=ee.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function be(R,y,H,j,ee,Y){const Te=s.convert(H.format,H.colorSpace),le=s.convert(H.type),ne=M(H.internalFormat,Te,le,H.colorSpace),Xe=i.get(y),ae=i.get(H);if(ae.__renderTarget=y,!Xe.__hasExternalTextures){const Me=Math.max(1,y.width>>Y),Le=Math.max(1,y.height>>Y);ee===a.TEXTURE_3D||ee===a.TEXTURE_2D_ARRAY?t.texImage3D(ee,Y,ne,Me,Le,y.depth,0,Te,le,null):t.texImage2D(ee,Y,ne,Me,Le,0,Te,le,null)}t.bindFramebuffer(a.FRAMEBUFFER,R),De(y)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,j,ee,ae.__webglTexture,0,Re(y)):(ee===a.TEXTURE_2D||ee>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,j,ee,ae.__webglTexture,Y),t.bindFramebuffer(a.FRAMEBUFFER,null)}function fe(R,y,H){if(a.bindRenderbuffer(a.RENDERBUFFER,R),y.depthBuffer){const j=y.depthTexture,ee=j&&j.isDepthTexture?j.type:null,Y=S(y.stencilBuffer,ee),Te=y.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,le=Re(y);De(y)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,le,Y,y.width,y.height):H?a.renderbufferStorageMultisample(a.RENDERBUFFER,le,Y,y.width,y.height):a.renderbufferStorage(a.RENDERBUFFER,Y,y.width,y.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,Te,a.RENDERBUFFER,R)}else{const j=y.textures;for(let ee=0;ee<j.length;ee++){const Y=j[ee],Te=s.convert(Y.format,Y.colorSpace),le=s.convert(Y.type),ne=M(Y.internalFormat,Te,le,Y.colorSpace),Xe=Re(y);H&&De(y)===!1?a.renderbufferStorageMultisample(a.RENDERBUFFER,Xe,ne,y.width,y.height):De(y)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,Xe,ne,y.width,y.height):a.renderbufferStorage(a.RENDERBUFFER,ne,y.width,y.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function $(R,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(a.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=i.get(y.depthTexture);j.__renderTarget=y,(!j.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),G(y.depthTexture,0);const ee=j.__webglTexture,Y=Re(y);if(y.depthTexture.format===gn)De(y)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,ee,0,Y):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,ee,0);else if(y.depthTexture.format===bn)De(y)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,ee,0,Y):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function te(R){const y=i.get(R),H=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){const j=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),j){const ee=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,j.removeEventListener("dispose",ee)};j.addEventListener("dispose",ee),y.__depthDisposeCallback=ee}y.__boundDepthTexture=j}if(R.depthTexture&&!y.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");$(y.__webglFramebuffer,R)}else if(H){y.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(a.FRAMEBUFFER,y.__webglFramebuffer[j]),y.__webglDepthbuffer[j]===void 0)y.__webglDepthbuffer[j]=a.createRenderbuffer(),fe(y.__webglDepthbuffer[j],R,!1);else{const ee=R.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Y=y.__webglDepthbuffer[j];a.bindRenderbuffer(a.RENDERBUFFER,Y),a.framebufferRenderbuffer(a.FRAMEBUFFER,ee,a.RENDERBUFFER,Y)}}else if(t.bindFramebuffer(a.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=a.createRenderbuffer(),fe(y.__webglDepthbuffer,R,!1);else{const j=R.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,ee=y.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,ee),a.framebufferRenderbuffer(a.FRAMEBUFFER,j,a.RENDERBUFFER,ee)}t.bindFramebuffer(a.FRAMEBUFFER,null)}function ie(R,y,H){const j=i.get(R);y!==void 0&&be(j.__webglFramebuffer,R,R.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),H!==void 0&&te(R)}function he(R){const y=R.texture,H=i.get(R),j=i.get(y);R.addEventListener("dispose",T);const ee=R.textures,Y=R.isWebGLCubeRenderTarget===!0,Te=ee.length>1;if(Te||(j.__webglTexture===void 0&&(j.__webglTexture=a.createTexture()),j.__version=y.version,r.memory.textures++),Y){H.__webglFramebuffer=[];for(let le=0;le<6;le++)if(y.mipmaps&&y.mipmaps.length>0){H.__webglFramebuffer[le]=[];for(let ne=0;ne<y.mipmaps.length;ne++)H.__webglFramebuffer[le][ne]=a.createFramebuffer()}else H.__webglFramebuffer[le]=a.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){H.__webglFramebuffer=[];for(let le=0;le<y.mipmaps.length;le++)H.__webglFramebuffer[le]=a.createFramebuffer()}else H.__webglFramebuffer=a.createFramebuffer();if(Te)for(let le=0,ne=ee.length;le<ne;le++){const Xe=i.get(ee[le]);Xe.__webglTexture===void 0&&(Xe.__webglTexture=a.createTexture(),r.memory.textures++)}if(R.samples>0&&De(R)===!1){H.__webglMultisampledFramebuffer=a.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(a.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let le=0;le<ee.length;le++){const ne=ee[le];H.__webglColorRenderbuffer[le]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,H.__webglColorRenderbuffer[le]);const Xe=s.convert(ne.format,ne.colorSpace),ae=s.convert(ne.type),Me=M(ne.internalFormat,Xe,ae,ne.colorSpace,R.isXRRenderTarget===!0),Le=Re(R);a.renderbufferStorageMultisample(a.RENDERBUFFER,Le,Me,R.width,R.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+le,a.RENDERBUFFER,H.__webglColorRenderbuffer[le])}a.bindRenderbuffer(a.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=a.createRenderbuffer(),fe(H.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(a.FRAMEBUFFER,null)}}if(Y){t.bindTexture(a.TEXTURE_CUBE_MAP,j.__webglTexture),Fe(a.TEXTURE_CUBE_MAP,y);for(let le=0;le<6;le++)if(y.mipmaps&&y.mipmaps.length>0)for(let ne=0;ne<y.mipmaps.length;ne++)be(H.__webglFramebuffer[le][ne],R,y,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+le,ne);else be(H.__webglFramebuffer[le],R,y,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);m(y)&&p(a.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let le=0,ne=ee.length;le<ne;le++){const Xe=ee[le],ae=i.get(Xe);t.bindTexture(a.TEXTURE_2D,ae.__webglTexture),Fe(a.TEXTURE_2D,Xe),be(H.__webglFramebuffer,R,Xe,a.COLOR_ATTACHMENT0+le,a.TEXTURE_2D,0),m(Xe)&&p(a.TEXTURE_2D)}t.unbindTexture()}else{let le=a.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(le=R.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),t.bindTexture(le,j.__webglTexture),Fe(le,y),y.mipmaps&&y.mipmaps.length>0)for(let ne=0;ne<y.mipmaps.length;ne++)be(H.__webglFramebuffer[ne],R,y,a.COLOR_ATTACHMENT0,le,ne);else be(H.__webglFramebuffer,R,y,a.COLOR_ATTACHMENT0,le,0);m(y)&&p(le),t.unbindTexture()}R.depthBuffer&&te(R)}function J(R){const y=R.textures;for(let H=0,j=y.length;H<j;H++){const ee=y[H];if(m(ee)){const Y=x(R),Te=i.get(ee).__webglTexture;t.bindTexture(Y,Te),p(Y),t.unbindTexture()}}}const de=[],L=[];function We(R){if(R.samples>0){if(De(R)===!1){const y=R.textures,H=R.width,j=R.height;let ee=a.COLOR_BUFFER_BIT;const Y=R.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Te=i.get(R),le=y.length>1;if(le)for(let ne=0;ne<y.length;ne++)t.bindFramebuffer(a.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+ne,a.RENDERBUFFER,null),t.bindFramebuffer(a.FRAMEBUFFER,Te.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+ne,a.TEXTURE_2D,null,0);t.bindFramebuffer(a.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),t.bindFramebuffer(a.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let ne=0;ne<y.length;ne++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ee|=a.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ee|=a.STENCIL_BUFFER_BIT)),le){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,Te.__webglColorRenderbuffer[ne]);const Xe=i.get(y[ne]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,Xe,0)}a.blitFramebuffer(0,0,H,j,0,0,H,j,ee,a.NEAREST),l===!0&&(de.length=0,L.length=0,de.push(a.COLOR_ATTACHMENT0+ne),R.depthBuffer&&R.resolveDepthBuffer===!1&&(de.push(Y),L.push(Y),a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,L)),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,de))}if(t.bindFramebuffer(a.READ_FRAMEBUFFER,null),t.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),le)for(let ne=0;ne<y.length;ne++){t.bindFramebuffer(a.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+ne,a.RENDERBUFFER,Te.__webglColorRenderbuffer[ne]);const Xe=i.get(y[ne]).__webglTexture;t.bindFramebuffer(a.FRAMEBUFFER,Te.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+ne,a.TEXTURE_2D,Xe,0)}t.bindFramebuffer(a.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const y=R.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[y])}}}function Re(R){return Math.min(n.maxSamples,R.samples)}function De(R){const y=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ee(R){const y=r.render.frame;u.get(R)!==y&&(u.set(R,y),R.update())}function tt(R,y){const H=R.colorSpace,j=R.format,ee=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==wn&&H!==Ci&&(Qe.getTransfer(H)===lt?(j!==ni||ee!==Mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),y}function Ae(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=U,this.setTexture2D=G,this.setTexture2DArray=z,this.setTexture3D=X,this.setTextureCube=O,this.rebindTextures=ie,this.setupRenderTarget=he,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=We,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=be,this.useMultisampledRTT=De}function Zf(a,e){function t(i,n=Ci){let s;const r=Qe.getTransfer(n);if(i===Mi)return a.UNSIGNED_BYTE;if(i===mr)return a.UNSIGNED_SHORT_4_4_4_4;if(i===gr)return a.UNSIGNED_SHORT_5_5_5_1;if(i===qo)return a.UNSIGNED_INT_5_9_9_9_REV;if(i===Xo)return a.BYTE;if(i===$o)return a.SHORT;if(i===Hn)return a.UNSIGNED_SHORT;if(i===fr)return a.INT;if(i===qi)return a.UNSIGNED_INT;if(i===gi)return a.FLOAT;if(i===Vn)return a.HALF_FLOAT;if(i===Yo)return a.ALPHA;if(i===Ko)return a.RGB;if(i===ni)return a.RGBA;if(i===Zo)return a.LUMINANCE;if(i===jo)return a.LUMINANCE_ALPHA;if(i===gn)return a.DEPTH_COMPONENT;if(i===bn)return a.DEPTH_STENCIL;if(i===Jo)return a.RED;if(i===vr)return a.RED_INTEGER;if(i===Qo)return a.RG;if(i===xr)return a.RG_INTEGER;if(i===_r)return a.RGBA_INTEGER;if(i===As||i===Rs||i===Cs||i===Ps)if(r===lt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===As)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Rs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Cs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ps)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===As)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Rs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Cs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ps)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ba||i===Oa||i===za||i===Ha)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ba)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Oa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===za)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ha)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ga||i===Va||i===Wa)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ga||i===Va)return r===lt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Wa)return r===lt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Xa||i===$a||i===qa||i===Ya||i===Ka||i===Za||i===ja||i===Ja||i===Qa||i===er||i===tr||i===ir||i===nr||i===sr)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Xa)return r===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===$a)return r===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===qa)return r===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ya)return r===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ka)return r===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Za)return r===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ja)return r===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ja)return r===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Qa)return r===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===er)return r===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===tr)return r===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ir)return r===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===nr)return r===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===sr)return r===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ds||i===ar||i===rr)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Ds)return r===lt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ar)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===rr)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===el||i===or||i===lr||i===cr)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ds)return s.COMPRESSED_RED_RGTC1_EXT;if(i===or)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===lr)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===cr)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===yn?a.UNSIGNED_INT_24_8:a[i]!==void 0?a[i]:null}return{convert:t}}const jf=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jf=`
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

}`;class Qf{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const n=new Ft,s=e.properties.get(n);s.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Si({vertexShader:jf,fragmentShader:Jf,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ge(new yi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class em extends Rn{constructor(e,t){super();const i=this;let n=null,s=1,r=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,v=null;const g=new Qf,m=t.getContextAttributes();let p=null,x=null;const M=[],S=[],C=new je;let A=null;const T=new qt;T.viewport=new xt;const P=new qt;P.viewport=new xt;const b=[T,P],_=new Mh;let D=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ce=M[K];return ce===void 0&&(ce=new pa,M[K]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(K){let ce=M[K];return ce===void 0&&(ce=new pa,M[K]=ce),ce.getGripSpace()},this.getHand=function(K){let ce=M[K];return ce===void 0&&(ce=new pa,M[K]=ce),ce.getHandSpace()};function N(K){const ce=S.indexOf(K.inputSource);if(ce===-1)return;const be=M[ce];be!==void 0&&(be.update(K.inputSource,K.frame,c||r),be.dispatchEvent({type:K.type,data:K.inputSource}))}function B(){n.removeEventListener("select",N),n.removeEventListener("selectstart",N),n.removeEventListener("selectend",N),n.removeEventListener("squeeze",N),n.removeEventListener("squeezestart",N),n.removeEventListener("squeezeend",N),n.removeEventListener("end",B),n.removeEventListener("inputsourceschange",G);for(let K=0;K<M.length;K++){const ce=S[K];ce!==null&&(S[K]=null,M[K].disconnect(ce))}D=null,U=null,g.reset(),e.setRenderTarget(p),f=null,h=null,d=null,n=null,x=null,st.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d},this.getFrame=function(){return v},this.getSession=function(){return n},this.setSession=async function(K){if(n=K,n!==null){if(p=e.getRenderTarget(),n.addEventListener("select",N),n.addEventListener("selectstart",N),n.addEventListener("selectend",N),n.addEventListener("squeeze",N),n.addEventListener("squeezestart",N),n.addEventListener("squeezeend",N),n.addEventListener("end",B),n.addEventListener("inputsourceschange",G),m.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(C),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,fe=null,$=null;m.depth&&($=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=m.stencil?bn:gn,fe=m.stencil?yn:qi);const te={colorFormat:t.RGBA8,depthFormat:$,scaleFactor:s};d=new XRWebGLBinding(n,t),h=d.createProjectionLayer(te),n.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),x=new Yi(h.textureWidth,h.textureHeight,{format:ni,type:Mi,depthTexture:new pl(h.textureWidth,h.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const be={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(n,t,be),n.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Yi(f.framebufferWidth,f.framebufferHeight,{format:ni,type:Mi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await n.requestReferenceSpace(o),st.setContext(n),st.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function G(K){for(let ce=0;ce<K.removed.length;ce++){const be=K.removed[ce],fe=S.indexOf(be);fe>=0&&(S[fe]=null,M[fe].disconnect(be))}for(let ce=0;ce<K.added.length;ce++){const be=K.added[ce];let fe=S.indexOf(be);if(fe===-1){for(let te=0;te<M.length;te++)if(te>=S.length){S.push(be),fe=te;break}else if(S[te]===null){S[te]=be,fe=te;break}if(fe===-1)break}const $=M[fe];$&&$.connect(be)}}const z=new E,X=new E;function O(K,ce,be){z.setFromMatrixPosition(ce.matrixWorld),X.setFromMatrixPosition(be.matrixWorld);const fe=z.distanceTo(X),$=ce.projectionMatrix.elements,te=be.projectionMatrix.elements,ie=$[14]/($[10]-1),he=$[14]/($[10]+1),J=($[9]+1)/$[5],de=($[9]-1)/$[5],L=($[8]-1)/$[0],We=(te[8]+1)/te[0],Re=ie*L,De=ie*We,Ee=fe/(-L+We),tt=Ee*-L;if(ce.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(tt),K.translateZ(Ee),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),$[10]===-1)K.projectionMatrix.copy(ce.projectionMatrix),K.projectionMatrixInverse.copy(ce.projectionMatrixInverse);else{const Ae=ie+Ee,R=he+Ee,y=Re-tt,H=De+(fe-tt),j=J*he/R*Ae,ee=de*he/R*Ae;K.projectionMatrix.makePerspective(y,H,j,ee,Ae,R),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function oe(K,ce){ce===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ce.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(n===null)return;let ce=K.near,be=K.far;g.texture!==null&&(g.depthNear>0&&(ce=g.depthNear),g.depthFar>0&&(be=g.depthFar)),_.near=P.near=T.near=ce,_.far=P.far=T.far=be,(D!==_.near||U!==_.far)&&(n.updateRenderState({depthNear:_.near,depthFar:_.far}),D=_.near,U=_.far),T.layers.mask=K.layers.mask|2,P.layers.mask=K.layers.mask|4,_.layers.mask=T.layers.mask|P.layers.mask;const fe=K.parent,$=_.cameras;oe(_,fe);for(let te=0;te<$.length;te++)oe($[te],fe);$.length===2?O(_,T,P):_.projectionMatrix.copy(T.projectionMatrix),pe(K,_,fe)};function pe(K,ce,be){be===null?K.matrix.copy(ce.matrixWorld):(K.matrix.copy(be.matrixWorld),K.matrix.invert(),K.matrix.multiply(ce.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ce.projectionMatrix),K.projectionMatrixInverse.copy(ce.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Gn*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(K){l=K,h!==null&&(h.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(_)};let we=null;function Fe(K,ce){if(u=ce.getViewerPose(c||r),v=ce,u!==null){const be=u.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let fe=!1;be.length!==_.cameras.length&&(_.cameras.length=0,fe=!0);for(let ie=0;ie<be.length;ie++){const he=be[ie];let J=null;if(f!==null)J=f.getViewport(he);else{const L=d.getViewSubImage(h,he);J=L.viewport,ie===0&&(e.setRenderTargetTextures(x,L.colorTexture,h.ignoreDepthValues?void 0:L.depthStencilTexture),e.setRenderTarget(x))}let de=b[ie];de===void 0&&(de=new qt,de.layers.enable(ie),de.viewport=new xt,b[ie]=de),de.matrix.fromArray(he.transform.matrix),de.matrix.decompose(de.position,de.quaternion,de.scale),de.projectionMatrix.fromArray(he.projectionMatrix),de.projectionMatrixInverse.copy(de.projectionMatrix).invert(),de.viewport.set(J.x,J.y,J.width,J.height),ie===0&&(_.matrix.copy(de.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),fe===!0&&_.cameras.push(de)}const $=n.enabledFeatures;if($&&$.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&d){const ie=d.getDepthInformation(be[0]);ie&&ie.isValid&&ie.texture&&g.init(e,ie,n.renderState)}}for(let be=0;be<M.length;be++){const fe=S[be],$=M[be];fe!==null&&$!==void 0&&$.update(fe,ce,c||r)}we&&we(K,ce),ce.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ce}),v=null}const st=new fl;st.setAnimationLoop(Fe),this.setAnimationLoop=function(K){we=K},this.dispose=function(){}}}const Oi=new li,tm=new vt;function im(a,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,cl(a)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function n(m,p,x,M,S){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),d(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,S)):p.isMeshMatcapMaterial?(s(m,p),v(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),g(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,x,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Nt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Nt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const x=e.get(p),M=x.envMap,S=x.envMapRotation;M&&(m.envMap.value=M,Oi.copy(S),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),m.envMapRotation.value.setFromMatrix4(tm.makeRotationFromEuler(Oi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Nt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){const x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function nm(a,e,t,i){let n={},s={},r=[];const o=a.getParameter(a.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,M){const S=M.program;i.uniformBlockBinding(x,S)}function c(x,M){let S=n[x.id];S===void 0&&(v(x),S=u(x),n[x.id]=S,x.addEventListener("dispose",m));const C=M.program;i.updateUBOMapping(x,C);const A=e.render.frame;s[x.id]!==A&&(h(x),s[x.id]=A)}function u(x){const M=d();x.__bindingPointIndex=M;const S=a.createBuffer(),C=x.__size,A=x.usage;return a.bindBuffer(a.UNIFORM_BUFFER,S),a.bufferData(a.UNIFORM_BUFFER,C,A),a.bindBuffer(a.UNIFORM_BUFFER,null),a.bindBufferBase(a.UNIFORM_BUFFER,M,S),S}function d(){for(let x=0;x<o;x++)if(r.indexOf(x)===-1)return r.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(x){const M=n[x.id],S=x.uniforms,C=x.__cache;a.bindBuffer(a.UNIFORM_BUFFER,M);for(let A=0,T=S.length;A<T;A++){const P=Array.isArray(S[A])?S[A]:[S[A]];for(let b=0,_=P.length;b<_;b++){const D=P[b];if(f(D,A,b,C)===!0){const U=D.__offset,N=Array.isArray(D.value)?D.value:[D.value];let B=0;for(let G=0;G<N.length;G++){const z=N[G],X=g(z);typeof z=="number"||typeof z=="boolean"?(D.__data[0]=z,a.bufferSubData(a.UNIFORM_BUFFER,U+B,D.__data)):z.isMatrix3?(D.__data[0]=z.elements[0],D.__data[1]=z.elements[1],D.__data[2]=z.elements[2],D.__data[3]=0,D.__data[4]=z.elements[3],D.__data[5]=z.elements[4],D.__data[6]=z.elements[5],D.__data[7]=0,D.__data[8]=z.elements[6],D.__data[9]=z.elements[7],D.__data[10]=z.elements[8],D.__data[11]=0):(z.toArray(D.__data,B),B+=X.storage/Float32Array.BYTES_PER_ELEMENT)}a.bufferSubData(a.UNIFORM_BUFFER,U,D.__data)}}}a.bindBuffer(a.UNIFORM_BUFFER,null)}function f(x,M,S,C){const A=x.value,T=M+"_"+S;if(C[T]===void 0)return typeof A=="number"||typeof A=="boolean"?C[T]=A:C[T]=A.clone(),!0;{const P=C[T];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return C[T]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function v(x){const M=x.uniforms;let S=0;const C=16;for(let T=0,P=M.length;T<P;T++){const b=Array.isArray(M[T])?M[T]:[M[T]];for(let _=0,D=b.length;_<D;_++){const U=b[_],N=Array.isArray(U.value)?U.value:[U.value];for(let B=0,G=N.length;B<G;B++){const z=N[B],X=g(z),O=S%C,oe=O%X.boundary,pe=O+oe;S+=oe,pe!==0&&C-pe<X.storage&&(S+=C-pe),U.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=S,S+=X.storage}}}const A=S%C;return A>0&&(S+=C-A),x.__size=S,x.__cache={},this}function g(x){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),M}function m(x){const M=x.target;M.removeEventListener("dispose",m);const S=r.indexOf(M.__bindingPointIndex);r.splice(S,1),a.deleteBuffer(n[M.id]),delete n[M.id],delete s[M.id]}function p(){for(const x in n)a.deleteBuffer(n[x]);r=[],n={},s={}}return{bind:l,update:c,dispose:p}}class sm{constructor(e={}){const{canvas:t=zc(),context:i=null,depth:n=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=r;const v=new Uint32Array(4),g=new Int32Array(4);let m=null,p=null;const x=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=$t,this.toneMapping=Di,this.toneMappingExposure=1;const S=this;let C=!1,A=0,T=0,P=null,b=-1,_=null;const D=new xt,U=new xt;let N=null;const B=new et(0);let G=0,z=t.width,X=t.height,O=1,oe=null,pe=null;const we=new xt(0,0,z,X),Fe=new xt(0,0,z,X);let st=!1;const K=new ul;let ce=!1,be=!1;this.transmissionResolutionScale=1;const fe=new vt,$=new vt,te=new E,ie=new xt,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let J=!1;function de(){return P===null?O:1}let L=i;function We(w,k){return t.getContext(w,k)}try{const w={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${pr}`),t.addEventListener("webglcontextlost",Q,!1),t.addEventListener("webglcontextrestored",xe,!1),t.addEventListener("webglcontextcreationerror",ve,!1),L===null){const k="webgl2";if(L=We(k,w),L===null)throw We(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Re,De,Ee,tt,Ae,R,y,H,j,ee,Y,Te,le,ne,Xe,ae,Me,Le,Ue,Se,Ke,ze,ht,I;function me(){Re=new pp(L),Re.init(),ze=new Zf(L,Re),De=new rp(L,Re,e,ze),Ee=new Yf(L,Re),De.reverseDepthBuffer&&h&&Ee.buffers.depth.setReversed(!0),tt=new gp(L),Ae=new kf,R=new Kf(L,Re,Ee,Ae,De,ze,tt),y=new lp(S),H=new up(S),j=new yh(L),ht=new sp(L,j),ee=new fp(L,j,tt,ht),Y=new xp(L,ee,j,tt),Ue=new vp(L,De,R),ae=new op(Ae),Te=new Uf(S,y,H,Re,De,ht,ae),le=new im(S,Ae),ne=new Ff,Xe=new Vf(Re),Le=new np(S,y,H,Ee,Y,f,l),Me=new $f(S,Y,De),I=new nm(L,tt,De,Ee),Se=new ap(L,Re,tt),Ke=new mp(L,Re,tt),tt.programs=Te.programs,S.capabilities=De,S.extensions=Re,S.properties=Ae,S.renderLists=ne,S.shadowMap=Me,S.state=Ee,S.info=tt}me();const q=new em(S,L);this.xr=q,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const w=Re.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Re.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(w){w!==void 0&&(O=w,this.setSize(z,X,!1))},this.getSize=function(w){return w.set(z,X)},this.setSize=function(w,k,V=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=w,X=k,t.width=Math.floor(w*O),t.height=Math.floor(k*O),V===!0&&(t.style.width=w+"px",t.style.height=k+"px"),this.setViewport(0,0,w,k)},this.getDrawingBufferSize=function(w){return w.set(z*O,X*O).floor()},this.setDrawingBufferSize=function(w,k,V){z=w,X=k,O=V,t.width=Math.floor(w*V),t.height=Math.floor(k*V),this.setViewport(0,0,w,k)},this.getCurrentViewport=function(w){return w.copy(D)},this.getViewport=function(w){return w.copy(we)},this.setViewport=function(w,k,V,W){w.isVector4?we.set(w.x,w.y,w.z,w.w):we.set(w,k,V,W),Ee.viewport(D.copy(we).multiplyScalar(O).round())},this.getScissor=function(w){return w.copy(Fe)},this.setScissor=function(w,k,V,W){w.isVector4?Fe.set(w.x,w.y,w.z,w.w):Fe.set(w,k,V,W),Ee.scissor(U.copy(Fe).multiplyScalar(O).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(w){Ee.setScissorTest(st=w)},this.setOpaqueSort=function(w){oe=w},this.setTransparentSort=function(w){pe=w},this.getClearColor=function(w){return w.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(w=!0,k=!0,V=!0){let W=0;if(w){let F=!1;if(P!==null){const re=P.texture.format;F=re===_r||re===xr||re===vr}if(F){const re=P.texture.type,ge=re===Mi||re===qi||re===Hn||re===yn||re===mr||re===gr,_e=Le.getClearColor(),ye=Le.getClearAlpha(),ke=_e.r,Ne=_e.g,Ce=_e.b;ge?(v[0]=ke,v[1]=Ne,v[2]=Ce,v[3]=ye,L.clearBufferuiv(L.COLOR,0,v)):(g[0]=ke,g[1]=Ne,g[2]=Ce,g[3]=ye,L.clearBufferiv(L.COLOR,0,g))}else W|=L.COLOR_BUFFER_BIT}k&&(W|=L.DEPTH_BUFFER_BIT),V&&(W|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",xe,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Le.dispose(),ne.dispose(),Xe.dispose(),Ae.dispose(),y.dispose(),H.dispose(),Y.dispose(),ht.dispose(),I.dispose(),Te.dispose(),q.dispose(),q.removeEventListener("sessionstart",Rr),q.removeEventListener("sessionend",Cr),Li.stop()};function Q(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function xe(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const w=tt.autoReset,k=Me.enabled,V=Me.autoUpdate,W=Me.needsUpdate,F=Me.type;me(),tt.autoReset=w,Me.enabled=k,Me.autoUpdate=V,Me.needsUpdate=W,Me.type=F}function ve(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Be(w){const k=w.target;k.removeEventListener("dispose",Be),ft(k)}function ft(w){At(w),Ae.remove(w)}function At(w){const k=Ae.get(w).programs;k!==void 0&&(k.forEach(function(V){Te.releaseProgram(V)}),w.isShaderMaterial&&Te.releaseShaderCache(w))}this.renderBufferDirect=function(w,k,V,W,F,re){k===null&&(k=he);const ge=F.isMesh&&F.matrixWorld.determinant()<0,_e=Pl(w,k,V,W,F);Ee.setMaterial(W,ge);let ye=V.index,ke=1;if(W.wireframe===!0){if(ye=ee.getWireframeAttribute(V),ye===void 0)return;ke=2}const Ne=V.drawRange,Ce=V.attributes.position;let Ze=Ne.start*ke,it=(Ne.start+Ne.count)*ke;re!==null&&(Ze=Math.max(Ze,re.start*ke),it=Math.min(it,(re.start+re.count)*ke)),ye!==null?(Ze=Math.max(Ze,0),it=Math.min(it,ye.count)):Ce!=null&&(Ze=Math.max(Ze,0),it=Math.min(it,Ce.count));const _t=it-Ze;if(_t<0||_t===1/0)return;ht.setup(F,W,_e,V,ye);let mt,Je=Se;if(ye!==null&&(mt=j.get(ye),Je=Ke,Je.setIndex(mt)),F.isMesh)W.wireframe===!0?(Ee.setLineWidth(W.wireframeLinewidth*de()),Je.setMode(L.LINES)):Je.setMode(L.TRIANGLES);else if(F.isLine){let Pe=W.linewidth;Pe===void 0&&(Pe=1),Ee.setLineWidth(Pe*de()),F.isLineSegments?Je.setMode(L.LINES):F.isLineLoop?Je.setMode(L.LINE_LOOP):Je.setMode(L.LINE_STRIP)}else F.isPoints?Je.setMode(L.POINTS):F.isSprite&&Je.setMode(L.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)zi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Je.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Re.get("WEBGL_multi_draw"))Je.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Pe=F._multiDrawStarts,Et=F._multiDrawCounts,nt=F._multiDrawCount,Zt=ye?j.get(ye).bytesPerElement:1,ji=Ae.get(W).currentProgram.getUniforms();for(let zt=0;zt<nt;zt++)ji.setValue(L,"_gl_DrawID",zt),Je.render(Pe[zt]/Zt,Et[zt])}else if(F.isInstancedMesh)Je.renderInstances(Ze,_t,F.count);else if(V.isInstancedBufferGeometry){const Pe=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Et=Math.min(V.instanceCount,Pe);Je.renderInstances(Ze,_t,Et)}else Je.render(Ze,_t)};function at(w,k,V){w.transparent===!0&&w.side===Tt&&w.forceSinglePass===!1?(w.side=Nt,w.needsUpdate=!0,jn(w,k,V),w.side=_i,w.needsUpdate=!0,jn(w,k,V),w.side=Tt):jn(w,k,V)}this.compile=function(w,k,V=null){V===null&&(V=w),p=Xe.get(V),p.init(k),M.push(p),V.traverseVisible(function(F){F.isLight&&F.layers.test(k.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),w!==V&&w.traverseVisible(function(F){F.isLight&&F.layers.test(k.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();const W=new Set;return w.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const re=F.material;if(re)if(Array.isArray(re))for(let ge=0;ge<re.length;ge++){const _e=re[ge];at(_e,V,F),W.add(_e)}else at(re,V,F),W.add(re)}),p=M.pop(),W},this.compileAsync=function(w,k,V=null){const W=this.compile(w,k,V);return new Promise(F=>{function re(){if(W.forEach(function(ge){Ae.get(ge).currentProgram.isReady()&&W.delete(ge)}),W.size===0){F(w);return}setTimeout(re,10)}Re.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let Kt=null;function ci(w){Kt&&Kt(w)}function Rr(){Li.stop()}function Cr(){Li.start()}const Li=new fl;Li.setAnimationLoop(ci),typeof self<"u"&&Li.setContext(self),this.setAnimationLoop=function(w){Kt=w,q.setAnimationLoop(w),w===null?Li.stop():Li.start()},q.addEventListener("sessionstart",Rr),q.addEventListener("sessionend",Cr),this.render=function(w,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(k),k=q.getCamera()),w.isScene===!0&&w.onBeforeRender(S,w,k,P),p=Xe.get(w,M.length),p.init(k),M.push(p),$.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),K.setFromProjectionMatrix($),be=this.localClippingEnabled,ce=ae.init(this.clippingPlanes,be),m=ne.get(w,x.length),m.init(),x.push(m),q.enabled===!0&&q.isPresenting===!0){const re=S.xr.getDepthSensingMesh();re!==null&&Xs(re,k,-1/0,S.sortObjects)}Xs(w,k,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort(oe,pe),J=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,J&&Le.addToRenderList(m,w),this.info.render.frame++,ce===!0&&ae.beginShadows();const V=p.state.shadowsArray;Me.render(V,w,k),ce===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=m.opaque,F=m.transmissive;if(p.setupLights(),k.isArrayCamera){const re=k.cameras;if(F.length>0)for(let ge=0,_e=re.length;ge<_e;ge++){const ye=re[ge];Dr(W,F,w,ye)}J&&Le.render(w);for(let ge=0,_e=re.length;ge<_e;ge++){const ye=re[ge];Pr(m,w,ye,ye.viewport)}}else F.length>0&&Dr(W,F,w,k),J&&Le.render(w),Pr(m,w,k);P!==null&&T===0&&(R.updateMultisampleRenderTarget(P),R.updateRenderTargetMipmap(P)),w.isScene===!0&&w.onAfterRender(S,w,k),ht.resetDefaultState(),b=-1,_=null,M.pop(),M.length>0?(p=M[M.length-1],ce===!0&&ae.setGlobalState(S.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function Xs(w,k,V,W){if(w.visible===!1)return;if(w.layers.test(k.layers)){if(w.isGroup)V=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(k);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||K.intersectsSprite(w)){W&&ie.setFromMatrixPosition(w.matrixWorld).applyMatrix4($);const ge=Y.update(w),_e=w.material;_e.visible&&m.push(w,ge,_e,V,ie.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||K.intersectsObject(w))){const ge=Y.update(w),_e=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ie.copy(w.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),ie.copy(ge.boundingSphere.center)),ie.applyMatrix4(w.matrixWorld).applyMatrix4($)),Array.isArray(_e)){const ye=ge.groups;for(let ke=0,Ne=ye.length;ke<Ne;ke++){const Ce=ye[ke],Ze=_e[Ce.materialIndex];Ze&&Ze.visible&&m.push(w,ge,Ze,V,ie.z,Ce)}}else _e.visible&&m.push(w,ge,_e,V,ie.z,null)}}const re=w.children;for(let ge=0,_e=re.length;ge<_e;ge++)Xs(re[ge],k,V,W)}function Pr(w,k,V,W){const F=w.opaque,re=w.transmissive,ge=w.transparent;p.setupLightsView(V),ce===!0&&ae.setGlobalState(S.clippingPlanes,V),W&&Ee.viewport(D.copy(W)),F.length>0&&Zn(F,k,V),re.length>0&&Zn(re,k,V),ge.length>0&&Zn(ge,k,V),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function Dr(w,k,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new Yi(1,1,{generateMipmaps:!0,type:Re.has("EXT_color_buffer_half_float")||Re.has("EXT_color_buffer_float")?Vn:Mi,minFilter:$i,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qe.workingColorSpace}));const re=p.state.transmissionRenderTarget[W.id],ge=W.viewport||D;re.setSize(ge.z*S.transmissionResolutionScale,ge.w*S.transmissionResolutionScale);const _e=S.getRenderTarget();S.setRenderTarget(re),S.getClearColor(B),G=S.getClearAlpha(),G<1&&S.setClearColor(16777215,.5),S.clear(),J&&Le.render(V);const ye=S.toneMapping;S.toneMapping=Di;const ke=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),ce===!0&&ae.setGlobalState(S.clippingPlanes,W),Zn(w,V,W),R.updateMultisampleRenderTarget(re),R.updateRenderTargetMipmap(re),Re.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let Ce=0,Ze=k.length;Ce<Ze;Ce++){const it=k[Ce],_t=it.object,mt=it.geometry,Je=it.material,Pe=it.group;if(Je.side===Tt&&_t.layers.test(W.layers)){const Et=Je.side;Je.side=Nt,Je.needsUpdate=!0,Lr(_t,V,W,mt,Je,Pe),Je.side=Et,Je.needsUpdate=!0,Ne=!0}}Ne===!0&&(R.updateMultisampleRenderTarget(re),R.updateRenderTargetMipmap(re))}S.setRenderTarget(_e),S.setClearColor(B,G),ke!==void 0&&(W.viewport=ke),S.toneMapping=ye}function Zn(w,k,V){const W=k.isScene===!0?k.overrideMaterial:null;for(let F=0,re=w.length;F<re;F++){const ge=w[F],_e=ge.object,ye=ge.geometry,ke=W===null?ge.material:W,Ne=ge.group;_e.layers.test(V.layers)&&Lr(_e,k,V,ye,ke,Ne)}}function Lr(w,k,V,W,F,re){w.onBeforeRender(S,k,V,W,F,re),w.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),F.onBeforeRender(S,k,V,W,w,re),F.transparent===!0&&F.side===Tt&&F.forceSinglePass===!1?(F.side=Nt,F.needsUpdate=!0,S.renderBufferDirect(V,k,W,F,w,re),F.side=_i,F.needsUpdate=!0,S.renderBufferDirect(V,k,W,F,w,re),F.side=Tt):S.renderBufferDirect(V,k,W,F,w,re),w.onAfterRender(S,k,V,W,F,re)}function jn(w,k,V){k.isScene!==!0&&(k=he);const W=Ae.get(w),F=p.state.lights,re=p.state.shadowsArray,ge=F.state.version,_e=Te.getParameters(w,F.state,re,k,V),ye=Te.getProgramCacheKey(_e);let ke=W.programs;W.environment=w.isMeshStandardMaterial?k.environment:null,W.fog=k.fog,W.envMap=(w.isMeshStandardMaterial?H:y).get(w.envMap||W.environment),W.envMapRotation=W.environment!==null&&w.envMap===null?k.environmentRotation:w.envMapRotation,ke===void 0&&(w.addEventListener("dispose",Be),ke=new Map,W.programs=ke);let Ne=ke.get(ye);if(Ne!==void 0){if(W.currentProgram===Ne&&W.lightsStateVersion===ge)return Ur(w,_e),Ne}else _e.uniforms=Te.getUniforms(w),w.onBeforeCompile(_e,S),Ne=Te.acquireProgram(_e,ye),ke.set(ye,Ne),W.uniforms=_e.uniforms;const Ce=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ce.clippingPlanes=ae.uniform),Ur(w,_e),W.needsLights=Ll(w),W.lightsStateVersion=ge,W.needsLights&&(Ce.ambientLightColor.value=F.state.ambient,Ce.lightProbe.value=F.state.probe,Ce.directionalLights.value=F.state.directional,Ce.directionalLightShadows.value=F.state.directionalShadow,Ce.spotLights.value=F.state.spot,Ce.spotLightShadows.value=F.state.spotShadow,Ce.rectAreaLights.value=F.state.rectArea,Ce.ltc_1.value=F.state.rectAreaLTC1,Ce.ltc_2.value=F.state.rectAreaLTC2,Ce.pointLights.value=F.state.point,Ce.pointLightShadows.value=F.state.pointShadow,Ce.hemisphereLights.value=F.state.hemi,Ce.directionalShadowMap.value=F.state.directionalShadowMap,Ce.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ce.spotShadowMap.value=F.state.spotShadowMap,Ce.spotLightMatrix.value=F.state.spotLightMatrix,Ce.spotLightMap.value=F.state.spotLightMap,Ce.pointShadowMap.value=F.state.pointShadowMap,Ce.pointShadowMatrix.value=F.state.pointShadowMatrix),W.currentProgram=Ne,W.uniformsList=null,Ne}function Ir(w){if(w.uniformsList===null){const k=w.currentProgram.getUniforms();w.uniformsList=Ls.seqWithValue(k.seq,w.uniforms)}return w.uniformsList}function Ur(w,k){const V=Ae.get(w);V.outputColorSpace=k.outputColorSpace,V.batching=k.batching,V.batchingColor=k.batchingColor,V.instancing=k.instancing,V.instancingColor=k.instancingColor,V.instancingMorph=k.instancingMorph,V.skinning=k.skinning,V.morphTargets=k.morphTargets,V.morphNormals=k.morphNormals,V.morphColors=k.morphColors,V.morphTargetsCount=k.morphTargetsCount,V.numClippingPlanes=k.numClippingPlanes,V.numIntersection=k.numClipIntersection,V.vertexAlphas=k.vertexAlphas,V.vertexTangents=k.vertexTangents,V.toneMapping=k.toneMapping}function Pl(w,k,V,W,F){k.isScene!==!0&&(k=he),R.resetTextureUnits();const re=k.fog,ge=W.isMeshStandardMaterial?k.environment:null,_e=P===null?S.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:wn,ye=(W.isMeshStandardMaterial?H:y).get(W.envMap||ge),ke=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ne=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ce=!!V.morphAttributes.position,Ze=!!V.morphAttributes.normal,it=!!V.morphAttributes.color;let _t=Di;W.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(_t=S.toneMapping);const mt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Je=mt!==void 0?mt.length:0,Pe=Ae.get(W),Et=p.state.lights;if(ce===!0&&(be===!0||w!==_)){const It=w===_&&W.id===b;ae.setState(W,w,It)}let nt=!1;W.version===Pe.__version?(Pe.needsLights&&Pe.lightsStateVersion!==Et.state.version||Pe.outputColorSpace!==_e||F.isBatchedMesh&&Pe.batching===!1||!F.isBatchedMesh&&Pe.batching===!0||F.isBatchedMesh&&Pe.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Pe.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Pe.instancing===!1||!F.isInstancedMesh&&Pe.instancing===!0||F.isSkinnedMesh&&Pe.skinning===!1||!F.isSkinnedMesh&&Pe.skinning===!0||F.isInstancedMesh&&Pe.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Pe.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Pe.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Pe.instancingMorph===!1&&F.morphTexture!==null||Pe.envMap!==ye||W.fog===!0&&Pe.fog!==re||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==ae.numPlanes||Pe.numIntersection!==ae.numIntersection)||Pe.vertexAlphas!==ke||Pe.vertexTangents!==Ne||Pe.morphTargets!==Ce||Pe.morphNormals!==Ze||Pe.morphColors!==it||Pe.toneMapping!==_t||Pe.morphTargetsCount!==Je)&&(nt=!0):(nt=!0,Pe.__version=W.version);let Zt=Pe.currentProgram;nt===!0&&(Zt=jn(W,k,F));let ji=!1,zt=!1,Ln=!1;const ut=Zt.getUniforms(),Vt=Pe.uniforms;if(Ee.useProgram(Zt.program)&&(ji=!0,zt=!0,Ln=!0),W.id!==b&&(b=W.id,zt=!0),ji||_!==w){Ee.buffers.depth.getReversed()?(fe.copy(w.projectionMatrix),Gc(fe),Vc(fe),ut.setValue(L,"projectionMatrix",fe)):ut.setValue(L,"projectionMatrix",w.projectionMatrix),ut.setValue(L,"viewMatrix",w.matrixWorldInverse);const Bt=ut.map.cameraPosition;Bt!==void 0&&Bt.setValue(L,te.setFromMatrixPosition(w.matrixWorld)),De.logarithmicDepthBuffer&&ut.setValue(L,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ut.setValue(L,"isOrthographic",w.isOrthographicCamera===!0),_!==w&&(_=w,zt=!0,Ln=!0)}if(F.isSkinnedMesh){ut.setOptional(L,F,"bindMatrix"),ut.setOptional(L,F,"bindMatrixInverse");const It=F.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),ut.setValue(L,"boneTexture",It.boneTexture,R))}F.isBatchedMesh&&(ut.setOptional(L,F,"batchingTexture"),ut.setValue(L,"batchingTexture",F._matricesTexture,R),ut.setOptional(L,F,"batchingIdTexture"),ut.setValue(L,"batchingIdTexture",F._indirectTexture,R),ut.setOptional(L,F,"batchingColorTexture"),F._colorsTexture!==null&&ut.setValue(L,"batchingColorTexture",F._colorsTexture,R));const Wt=V.morphAttributes;if((Wt.position!==void 0||Wt.normal!==void 0||Wt.color!==void 0)&&Ue.update(F,V,Zt),(zt||Pe.receiveShadow!==F.receiveShadow)&&(Pe.receiveShadow=F.receiveShadow,ut.setValue(L,"receiveShadow",F.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Vt.envMap.value=ye,Vt.flipEnvMap.value=ye.isCubeTexture&&ye.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&k.environment!==null&&(Vt.envMapIntensity.value=k.environmentIntensity),zt&&(ut.setValue(L,"toneMappingExposure",S.toneMappingExposure),Pe.needsLights&&Dl(Vt,Ln),re&&W.fog===!0&&le.refreshFogUniforms(Vt,re),le.refreshMaterialUniforms(Vt,W,O,X,p.state.transmissionRenderTarget[w.id]),Ls.upload(L,Ir(Pe),Vt,R)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Ls.upload(L,Ir(Pe),Vt,R),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ut.setValue(L,"center",F.center),ut.setValue(L,"modelViewMatrix",F.modelViewMatrix),ut.setValue(L,"normalMatrix",F.normalMatrix),ut.setValue(L,"modelMatrix",F.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const It=W.uniformsGroups;for(let Bt=0,$s=It.length;Bt<$s;Bt++){const Ii=It[Bt];I.update(Ii,Zt),I.bind(Ii,Zt)}}return Zt}function Dl(w,k){w.ambientLightColor.needsUpdate=k,w.lightProbe.needsUpdate=k,w.directionalLights.needsUpdate=k,w.directionalLightShadows.needsUpdate=k,w.pointLights.needsUpdate=k,w.pointLightShadows.needsUpdate=k,w.spotLights.needsUpdate=k,w.spotLightShadows.needsUpdate=k,w.rectAreaLights.needsUpdate=k,w.hemisphereLights.needsUpdate=k}function Ll(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(w,k,V){Ae.get(w.texture).__webglTexture=k,Ae.get(w.depthTexture).__webglTexture=V;const W=Ae.get(w);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=V===void 0,W.__autoAllocateDepthBuffer||Re.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,k){const V=Ae.get(w);V.__webglFramebuffer=k,V.__useDefaultFramebuffer=k===void 0};const Il=L.createFramebuffer();this.setRenderTarget=function(w,k=0,V=0){P=w,A=k,T=V;let W=!0,F=null,re=!1,ge=!1;if(w){const ye=Ae.get(w);if(ye.__useDefaultFramebuffer!==void 0)Ee.bindFramebuffer(L.FRAMEBUFFER,null),W=!1;else if(ye.__webglFramebuffer===void 0)R.setupRenderTarget(w);else if(ye.__hasExternalTextures)R.rebindTextures(w,Ae.get(w.texture).__webglTexture,Ae.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ce=w.depthTexture;if(ye.__boundDepthTexture!==Ce){if(Ce!==null&&Ae.has(Ce)&&(w.width!==Ce.image.width||w.height!==Ce.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(w)}}const ke=w.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(ge=!0);const Ne=Ae.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ne[k])?F=Ne[k][V]:F=Ne[k],re=!0):w.samples>0&&R.useMultisampledRTT(w)===!1?F=Ae.get(w).__webglMultisampledFramebuffer:Array.isArray(Ne)?F=Ne[V]:F=Ne,D.copy(w.viewport),U.copy(w.scissor),N=w.scissorTest}else D.copy(we).multiplyScalar(O).floor(),U.copy(Fe).multiplyScalar(O).floor(),N=st;if(V!==0&&(F=Il),Ee.bindFramebuffer(L.FRAMEBUFFER,F)&&W&&Ee.drawBuffers(w,F),Ee.viewport(D),Ee.scissor(U),Ee.setScissorTest(N),re){const ye=Ae.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+k,ye.__webglTexture,V)}else if(ge){const ye=Ae.get(w.texture),ke=k;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,ye.__webglTexture,V,ke)}else if(w!==null&&V!==0){const ye=Ae.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ye.__webglTexture,V)}b=-1},this.readRenderTargetPixels=function(w,k,V,W,F,re,ge){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Ae.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ge!==void 0&&(_e=_e[ge]),_e){Ee.bindFramebuffer(L.FRAMEBUFFER,_e);try{const ye=w.texture,ke=ye.format,Ne=ye.type;if(!De.textureFormatReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!De.textureTypeReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=w.width-W&&V>=0&&V<=w.height-F&&L.readPixels(k,V,W,F,ze.convert(ke),ze.convert(Ne),re)}finally{const ye=P!==null?Ae.get(P).__webglFramebuffer:null;Ee.bindFramebuffer(L.FRAMEBUFFER,ye)}}},this.readRenderTargetPixelsAsync=async function(w,k,V,W,F,re,ge){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Ae.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ge!==void 0&&(_e=_e[ge]),_e){const ye=w.texture,ke=ye.format,Ne=ye.type;if(!De.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!De.textureTypeReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=w.width-W&&V>=0&&V<=w.height-F){Ee.bindFramebuffer(L.FRAMEBUFFER,_e);const Ce=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ce),L.bufferData(L.PIXEL_PACK_BUFFER,re.byteLength,L.STREAM_READ),L.readPixels(k,V,W,F,ze.convert(ke),ze.convert(Ne),0);const Ze=P!==null?Ae.get(P).__webglFramebuffer:null;Ee.bindFramebuffer(L.FRAMEBUFFER,Ze);const it=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Hc(L,it,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ce),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,re),L.deleteBuffer(Ce),L.deleteSync(it),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,k=null,V=0){w.isTexture!==!0&&(zi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,w=arguments[1]);const W=Math.pow(2,-V),F=Math.floor(w.image.width*W),re=Math.floor(w.image.height*W),ge=k!==null?k.x:0,_e=k!==null?k.y:0;R.setTexture2D(w,0),L.copyTexSubImage2D(L.TEXTURE_2D,V,0,0,ge,_e,F,re),Ee.unbindTexture()};const Ul=L.createFramebuffer(),kl=L.createFramebuffer();this.copyTextureToTexture=function(w,k,V=null,W=null,F=0,re=null){w.isTexture!==!0&&(zi("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,w=arguments[1],k=arguments[2],re=arguments[3]||0,V=null),re===null&&(F!==0?(zi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),re=F,F=0):re=0);let ge,_e,ye,ke,Ne,Ce,Ze,it,_t;const mt=w.isCompressedTexture?w.mipmaps[re]:w.image;if(V!==null)ge=V.max.x-V.min.x,_e=V.max.y-V.min.y,ye=V.isBox3?V.max.z-V.min.z:1,ke=V.min.x,Ne=V.min.y,Ce=V.isBox3?V.min.z:0;else{const Wt=Math.pow(2,-F);ge=Math.floor(mt.width*Wt),_e=Math.floor(mt.height*Wt),w.isDataArrayTexture?ye=mt.depth:w.isData3DTexture?ye=Math.floor(mt.depth*Wt):ye=1,ke=0,Ne=0,Ce=0}W!==null?(Ze=W.x,it=W.y,_t=W.z):(Ze=0,it=0,_t=0);const Je=ze.convert(k.format),Pe=ze.convert(k.type);let Et;k.isData3DTexture?(R.setTexture3D(k,0),Et=L.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(R.setTexture2DArray(k,0),Et=L.TEXTURE_2D_ARRAY):(R.setTexture2D(k,0),Et=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,k.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,k.unpackAlignment);const nt=L.getParameter(L.UNPACK_ROW_LENGTH),Zt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),ji=L.getParameter(L.UNPACK_SKIP_PIXELS),zt=L.getParameter(L.UNPACK_SKIP_ROWS),Ln=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,mt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,mt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,ke),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ne),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ce);const ut=w.isDataArrayTexture||w.isData3DTexture,Vt=k.isDataArrayTexture||k.isData3DTexture;if(w.isDepthTexture){const Wt=Ae.get(w),It=Ae.get(k),Bt=Ae.get(Wt.__renderTarget),$s=Ae.get(It.__renderTarget);Ee.bindFramebuffer(L.READ_FRAMEBUFFER,Bt.__webglFramebuffer),Ee.bindFramebuffer(L.DRAW_FRAMEBUFFER,$s.__webglFramebuffer);for(let Ii=0;Ii<ye;Ii++)ut&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ae.get(w).__webglTexture,F,Ce+Ii),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ae.get(k).__webglTexture,re,_t+Ii)),L.blitFramebuffer(ke,Ne,ge,_e,Ze,it,ge,_e,L.DEPTH_BUFFER_BIT,L.NEAREST);Ee.bindFramebuffer(L.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(F!==0||w.isRenderTargetTexture||Ae.has(w)){const Wt=Ae.get(w),It=Ae.get(k);Ee.bindFramebuffer(L.READ_FRAMEBUFFER,Ul),Ee.bindFramebuffer(L.DRAW_FRAMEBUFFER,kl);for(let Bt=0;Bt<ye;Bt++)ut?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Wt.__webglTexture,F,Ce+Bt):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Wt.__webglTexture,F),Vt?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,It.__webglTexture,re,_t+Bt):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,It.__webglTexture,re),F!==0?L.blitFramebuffer(ke,Ne,ge,_e,Ze,it,ge,_e,L.COLOR_BUFFER_BIT,L.NEAREST):Vt?L.copyTexSubImage3D(Et,re,Ze,it,_t+Bt,ke,Ne,ge,_e):L.copyTexSubImage2D(Et,re,Ze,it,ke,Ne,ge,_e);Ee.bindFramebuffer(L.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Vt?w.isDataTexture||w.isData3DTexture?L.texSubImage3D(Et,re,Ze,it,_t,ge,_e,ye,Je,Pe,mt.data):k.isCompressedArrayTexture?L.compressedTexSubImage3D(Et,re,Ze,it,_t,ge,_e,ye,Je,mt.data):L.texSubImage3D(Et,re,Ze,it,_t,ge,_e,ye,Je,Pe,mt):w.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,re,Ze,it,ge,_e,Je,Pe,mt.data):w.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,re,Ze,it,mt.width,mt.height,Je,mt.data):L.texSubImage2D(L.TEXTURE_2D,re,Ze,it,ge,_e,Je,Pe,mt);L.pixelStorei(L.UNPACK_ROW_LENGTH,nt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Zt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,ji),L.pixelStorei(L.UNPACK_SKIP_ROWS,zt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ln),re===0&&k.generateMipmaps&&L.generateMipmap(Et),Ee.unbindTexture()},this.copyTextureToTexture3D=function(w,k,V=null,W=null,F=0){return w.isTexture!==!0&&(zi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,W=arguments[1]||null,w=arguments[2],k=arguments[3],F=arguments[4]||0),zi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,k,V,W,F)},this.initRenderTarget=function(w){Ae.get(w).__webglFramebuffer===void 0&&R.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?R.setTextureCube(w,0):w.isData3DTexture?R.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?R.setTexture2DArray(w,0):R.setTexture2D(w,0),Ee.unbindTexture()},this.resetState=function(){A=0,T=0,P=null,Ee.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}}const ai={hpPerLevel:0,dmgPerLevelLow:.06,dmgLowCapLevel:10,dmgPerLevelHigh:.03,baseXpToNext:120,xpStepPerLevel:60,maxDamageResistance:.55,xpByEnemy:{grunt:20,shooter:25,rusher:28,flyer:30,sniper:35,boss:180}};function ba(a){return ai.baseXpToNext+Math.max(0,a-1)*ai.xpStepPerLevel}function _l(a){return Math.max(0,a-1)*ai.hpPerLevel}function dr(a){const e=Math.max(0,a-1),t=Math.min(e,ai.dmgLowCapLevel-1),i=Math.max(0,e-t);return 1+t*ai.dmgPerLevelLow+i*ai.dmgPerLevelHigh}function Ml(a){const e=Math.max(1,a);return Math.min(1.8,1+Math.max(0,e-1)*.05)}function Sl(a){const e=Math.max(1,a);return e<=1?1:e<=5?1+(e-1)*.15:e<=8?1.6+(e-5)*.22:Math.min(5,2.26+(e-8)*.245)}function yl(a){const e=Math.max(1,a);return Math.max(.62,1-Math.max(0,e-1)*.03)}const $e={playerMaxHp:100,playerStartingHp:100,healPickupAmount:25,healPadAmount:35,ammoPickupRefillRatio:.35,lowHpThreshold:30,comboDecaySec:4.5,maxComboMultiplier:12,styleBonuses:{airborneKill:60,slideKill:85,grappleKill:110,wallKill:100,meleeKill:75,parryKill:150,headshot:45,multiKill:90},waveIntermissionSec:1.6,waveClearHeal:8,maxConcurrentEnemies:24,minSpawnDistanceFromPlayer:15,storageKeys:{settings:"doodle_district_settings_v1",records:"doodle_district_records_v1"}};class am{score=0;kills=0;combo=1;maxCombo=1;level=1;xp=0;xpToNext=ba(1);totalDamage=0;hitCount=0;critHits=0;parryCount=0;spaceSlashCount=0;spaceSlashHits=0;comboTimer=0;recentKillTimer=0;recentKillCount=0;events;time;particles;modifiers;constructor(e,t,i,n){this.events=e,this.time=t,this.particles=i,this.modifiers=n,this.events.on("weapon:parry",()=>{this.parryCount+=1}),this.events.on("weapon:spaceSlash",()=>{this.spaceSlashCount+=1})}reset(){this.score=0,this.kills=0,this.combo=1,this.maxCombo=1,this.level=1,this.xp=0,this.xpToNext=ba(1),this.totalDamage=0,this.hitCount=0,this.critHits=0,this.parryCount=0,this.spaceSlashCount=0,this.spaceSlashHits=0,this.comboTimer=0,this.recentKillTimer=0,this.recentKillCount=0,this.emitScore()}update(e){this.combo>1&&(this.comboTimer-=e,this.comboTimer<=0&&(this.combo=1,this.comboTimer=0),this.emitScore()),this.recentKillTimer>0&&(this.recentKillTimer-=e,this.recentKillTimer<=0&&(this.recentKillCount=0))}applyDamageToEnemy(e,t,i){if(!e.alive)return!1;const n=i.isCrit&&this.modifiers?this.modifiers.critDamageMult:1,s=Math.max(1,Math.round(i.damage*dr(this.level)*n)),r=e.takeDamage(s,i.knockbackDir,i.knockbackForce);if(this.totalDamage+=s,this.hitCount+=1,i.isCrit&&(this.critHits+=1),i.isSpaceSlash&&(this.spaceSlashHits+=1),this.events.emit("enemy:hit",{isCrit:i.isCrit,isKill:r,damage:s,hitPoint:i.hitPoint}),this.comboTimer=$e.comboDecaySec,this.particles.spawnInkBurst(i.hitPoint,i.hitNormal,"red",i.isCrit?15:8,i.isCrit?10.5:7),(i.isMelee||i.isCrit||r)&&this.time.triggerHitstop(i.isMelee?.032:r?.02:.014),r){this.kills+=1,this.combo=Math.min($e.maxComboMultiplier,this.combo+1),this.combo>this.maxCombo&&(this.maxCombo=this.combo),this.comboTimer=$e.comboDecaySec,this.recentKillCount+=1,this.recentKillTimer=1.6;let o=0;i.isParryReflect?(o+=$e.styleBonuses.parryKill,this.events.emit("score:style",{label:"PARRY KILL",labelZh:"弹反击杀",points:$e.styleBonuses.parryKill})):t.movement.grapple.active?(o+=$e.styleBonuses.grappleKill,this.events.emit("score:style",{label:"GRAPPLE KILL",labelZh:"抓钩摆荡击杀",points:$e.styleBonuses.grappleKill,isBlue:!0})):t.movement.wall.isWallRunning?(o+=$e.styleBonuses.wallKill,this.events.emit("score:style",{label:"WALL KILL",labelZh:"蹬墙击杀",points:$e.styleBonuses.wallKill,isBlue:!0})):t.movement.slide.isSliding?(o+=$e.styleBonuses.slideKill,this.events.emit("score:style",{label:"SLIDE KILL",labelZh:"滑铲击杀",points:$e.styleBonuses.slideKill,isBlue:!0})):t.isAirborne()&&(o+=$e.styleBonuses.airborneKill,this.events.emit("score:style",{label:"AIRBORNE KILL",labelZh:"空中击杀",points:$e.styleBonuses.airborneKill,isBlue:!0})),i.isSpaceSlash?(o+=140,this.events.emit("score:style",{label:"SPACE SLASH",labelZh:"空间斩",points:140,isBlue:!0})):i.isMelee&&(o+=$e.styleBonuses.meleeKill,this.events.emit("score:style",{label:"KATANA SLICE",labelZh:"武士刀斩杀",points:$e.styleBonuses.meleeKill})),i.isCrit&&(o+=$e.styleBonuses.headshot,this.events.emit("score:style",{label:"CRITICAL INK",labelZh:"暴击爆头",points:$e.styleBonuses.headshot})),this.recentKillCount>=2&&(o+=$e.styleBonuses.multiKill,this.events.emit("score:style",{label:`MULTI KILL x${this.recentKillCount}`,labelZh:`连续击杀 x${this.recentKillCount}`,points:$e.styleBonuses.multiKill})),r&&(i.isCrit||i.isMelee)&&this.modifiers&&this.modifiers.critMeleeHeal>0&&t.health.heal(this.modifiers.critMeleeHeal);const l=(e.archetype.scoreValue+o)*this.combo;this.score+=l,this.grantXp(e.archetype.id,t),this.events.emit("enemy:killed",{type:e.archetype.id,score:l})}return this.emitScore(),r}grantXp(e,t){const i=ai.xpByEnemy[e]??20;this.xp+=i;let n=0;for(;this.xp>=this.xpToNext;)this.xp-=this.xpToNext,this.level+=1,this.xpToNext=ba(this.level),n+=1;if(n>0){const s=n*ai.hpPerLevel;if(s>0){const r=this.modifiers?this.modifiers.bonusMaxHp:0,o=$e.playerMaxHp+_l(this.level)+r;t.health.applyMaxHpUpdate(o,s)}this.events.emit("player:levelUp",{level:this.level,hpGain:s,damageBonusPct:Math.round((dr(this.level)-1)*100)})}}emitScore(){this.events.emit("score:updated",{score:this.score,combo:this.combo,comboTimerRatio:this.combo>1?this.comboTimer/$e.comboDecaySec:0})}}const Z={paperCream:16052194,paperWarmTint:15459280,inkBlue:2046860,inkBlueMid:3495853,inkBlueSoftCss:"rgba(104, 138, 206, 0.30)",marginRedCss:"rgba(214, 72, 84, 0.34)",inkRed:14692918,inkRedDark:9376793,inkCharcoal:2238004,pencilOrange:15903314,pencilWood:13212776,pencilPink:14252674,pickupGreen:3710041},bl={LOW:{maxPixelRatio:1,hatchDensity:.65,crossHatchEnabled:!1,overshootScale:.75,constructionLineRatio:0,maxParticles:110,maxDecals:30,doodleClouds:5},MEDIUM:{maxPixelRatio:1.5,hatchDensity:1,crossHatchEnabled:!0,overshootScale:1,constructionLineRatio:.35,maxParticles:240,maxDecals:70,doodleClouds:9},HIGH:{maxPixelRatio:2,hatchDensity:1.25,crossHatchEnabled:!0,overshootScale:1.15,constructionLineRatio:.75,maxParticles:380,maxDecals:110,doodleClouds:12}},ws={lineSpacingPx:26,marginLeftRatio:.068,marginLeftMinPx:44,marginLeftMaxPx:92};class rm{rings=[];group=new rt;particles;constructor(e,t){this.particles=t,e.add(this.group);const i=new Yn(.86,1,24),n=new dt({color:Z.inkRed,side:Tt,transparent:!0,opacity:.9,depthWrite:!1}),s=[];for(let l=0;l<24;l++){const c=l/24*Math.PI*2,u=.72+l%3*.14,d=1.18+l*2%3*.18;s.push(Math.cos(c)*u,Math.sin(c)*u,0,Math.cos(c)*d,Math.sin(c)*d,0)}const r=new Ve;r.setAttribute("position",new Ie(s,3));const o=new ct({color:Z.inkRedDark,transparent:!0,opacity:.95});for(let l=0;l<12;l++){const c=new rt;c.add(new Ge(i,n.clone())),c.add(new pt(r,o.clone())),c.visible=!1,this.group.add(c),this.rings.push({active:!1,mesh:c,age:0,life:.42,maxRadius:7.4})}}trigger(e,t){for(let i=0;i<this.rings.length;i++){const n=this.rings[i];if(!n.active){n.active=!0,n.age=0,n.life=.42,n.maxRadius=t,n.mesh.position.copy(e),n.mesh.scale.setScalar(.35),n.mesh.visible=!0;break}}this.particles.spawnSmokePuff(e,!0,6,2.2),this.particles.spawnSmokePuff(e,!1,4,1.8),this.particles.spawnInkBurst(e,new E(0,1,0),"red",24,13.5),this.particles.spawnInkBurst(e,new E(0,1,0),"orange",10,11),this.particles.spawnInkDecal(e,new E(0,1,0),"red",t*.65)}update(e,t){for(let i=0;i<this.rings.length;i++){const n=this.rings[i];if(!n.active)continue;if(n.age+=e,n.age>=n.life){n.active=!1,n.mesh.visible=!1;continue}const s=n.age/n.life,r=1-Math.pow(1-s,3);n.mesh.scale.setScalar(.4+r*n.maxRadius),n.mesh.quaternion.copy(t.quaternion),n.mesh.rotateZ(s*1.4);const o=1-s,l=n.mesh.children[0].material,c=n.mesh.children[1].material;l.opacity=o*.85,c.opacity=o*.95}}clear(){for(const e of this.rings)e.active=!1,e.mesh.visible=!1}}class om{projectiles=[];tracers=[];group=new rt;particles;constructor(e,t){this.particles=t,e.add(this.group);const i=new Ki(.14,.72,4);i.rotateX(Math.PI/2);const n=new Tn(i),s=new dt({color:Z.inkRed});new dt({color:Z.inkBlue});const r=new ct({color:Z.inkRedDark});for(let o=0;o<48;o++){const l=new rt,c=new Ge(i,s),u=new pt(n,r);l.add(c),l.add(u),l.visible=!1,this.group.add(l),this.projectiles.push({active:!1,fromPlayer:!1,isParried:!1,pos:new E,vel:new E,damage:12,age:0,life:3.5,mesh:l})}for(let o=0;o<40;o++){const l=new Ve;l.setAttribute("position",new Ie([0,0,0,0,0,-1],3));const c=new ct({color:Z.inkBlue,transparent:!0,opacity:.85}),u=new qn(l,c);u.visible=!1,u.frustumCulled=!1,this.group.add(u),this.tracers.push({active:!1,line:u,age:0,life:.12})}}spawnDart(e,t,i,n,s=!1,r=!1){for(let o=0;o<this.projectiles.length;o++){const l=this.projectiles[o];if(l.active)continue;l.active=!0,l.fromPlayer=s,l.isParried=r,l.pos.copy(e),l.vel.copy(t).normalize().multiplyScalar(i),l.damage=n,l.age=0,l.life=4,l.mesh.children[0].material.color.setHex(s?Z.inkBlue:Z.inkRed),l.mesh.position.copy(e),l.mesh.lookAt(e.x+t.x,e.y+t.y,e.z+t.z),l.mesh.scale.setScalar(r?1.5:1),l.mesh.visible=!0;return}}spawnTracer(e,t,i=Z.inkBlue,n=.11){for(let s=0;s<this.tracers.length;s++){const r=this.tracers[s];if(r.active)continue;r.active=!0,r.age=0,r.life=n;const o=r.line.geometry.getAttribute("position");o.setXYZ(0,e.x,e.y,e.z),o.setXYZ(1,t.x,t.y,t.z),o.needsUpdate=!0;const l=r.line.material;l.color.setHex(i),l.opacity=.9,r.line.visible=!0;return}}update(e,t){for(let i=0;i<this.projectiles.length;i++){const n=this.projectiles[i];if(!n.active)continue;if(n.age+=e,n.age>=n.life){n.active=!1,n.mesh.visible=!1;continue}const s=n.vel.length()*e,r=n.vel.clone().normalize(),o=t.raycastWorld(n.pos,r,s+.15);if(o){this.particles.spawnInkBurst(o.point,o.normal,n.fromPlayer?"blue":"red",6,6),n.active=!1,n.mesh.visible=!1;continue}n.pos.addScaledVector(n.vel,e),n.mesh.position.copy(n.pos)}for(let i=0;i<this.tracers.length;i++){const n=this.tracers[i];if(n.active)if(n.age+=e,n.age>=n.life)n.active=!1,n.line.visible=!1;else{const s=n.line.material;s.opacity=.9*(1-n.age/n.life)}}}clear(){for(const e of this.projectiles)e.active=!1,e.mesh.visible=!1;for(const e of this.tracers)e.active=!1,e.line.visible=!1}}const se={standingHeight:1.78,crouchHeight:.92,eyeOffsetStanding:1.56,eyeOffsetCrouch:.74,playerRadius:.42,stepHeight:.52,walkSpeed:5.4,sprintSpeed:10.2,crouchSpeed:4.2,groundAcceleration:14.5,groundFriction:9.5,groundStopSpeed:2,gravity:27.5,jumpVelocity:10.6,doubleJumpVelocity:10.2,coyoteTimeSec:.13,jumpBufferSec:.14,airAcceleration:34,maxAirWishSpeed:6.8,slideInitialBoost:4.8,slideMinEntrySpeed:7.8,slideFriction:1.65,slideSteerAccel:14,slideDownhillAccel:18,slideJumpHorizontalKeep:.98,slideJumpUpBoost:.8,slideMinSpeed:4.5,wallDetectDistance:.68,wallMinHeightAboveGround:.75,wallRunGravityScale:.28,wallRunMaxDuration:1.15,wallRunMinSpeed:5.5,wallGraceSec:.16,wallJumpUpVelocity:10.4,wallJumpOutVelocity:11.4,wallJumpForwardBoost:3.2,sameWallDamping:.74,airDashSpeed:20.5,airDashVerticalKeep:.35,airDashUpKick:2.4,airDashCooldown:.22,dashMaxCharges:3,dashRegenPerChargeSec:2.6,grappleMaxRange:35,grappleSnapRadius:1.65,grapplePullAccel:42,grappleMinPullAccel:22,grappleMaxSpeed:36,grappleCooldown:1.35,grappleMinReleaseBoost:1.03,grappleAutoDetachDist:2.2,baseFov:90,maxSpeedFovBonus:16,speedFovStart:7.4,speedFovMax:25,adsFovMultiplier:.76,sniperFov:32,walkBobFreq:8.6,sprintBobFreq:13.8,bobAmount:.044,sprintRollRad:.02,wallRunRollRad:.16,slideCameraRollRad:.045},Zi={rifle:{id:"rifle",slot:1,name:"RIFLE",nameZh:"突击步枪",description:"FULL-AUTO • PIERCE 1 ENEMY (50%) • RMB RED-DOT ADS",descriptionZh:"全自动步枪 • 穿1敌(50%伤) • 右键红点开镜",damage:24,critMultiplier:1.85,fireInterval:.095,automatic:!0,magSize:40,maxReserve:320,reloadTime:1.35,spreadRad:.014,adsSpreadMultiplier:.25,pellets:1,range:140,knockback:3.5,recoilPitch:.015,recoilYaw:.008,kickback:.065,penetrationCount:1,penetrationFalloff:.5},shotgun:{id:"shotgun",slot:2,name:"SHOTGUN",nameZh:"散弹枪",description:"8-PELLET BURST • PIERCE 1 ENEMY (50%) • HIGH KNOCKBACK",descriptionZh:"8发弹丸 • 穿1敌(50%伤) • 强力近战击退",damage:16,critMultiplier:1.5,fireInterval:.66,automatic:!1,magSize:8,maxReserve:64,reloadTime:1.55,spreadRad:.078,adsSpreadMultiplier:.65,pellets:8,range:46,knockback:12.5,recoilPitch:.055,recoilYaw:.018,kickback:.16,penetrationCount:1,penetrationFalloff:.5},katana:{id:"katana",slot:3,name:"KATANA",nameZh:"武士刀",description:"LMB SLASH • RMB PARRY (2s CD) • HOLD RMB+LMB SPACE SLASH",descriptionZh:"左键斩击 • 右键弹反(2秒冷却) • 按住右键蓄力+左键 空间斩",damage:78,critMultiplier:1.4,fireInterval:.32,automatic:!1,magSize:0,maxReserve:0,reloadTime:0,spreadRad:0,adsSpreadMultiplier:1,pellets:1,range:3.85,knockback:14,recoilPitch:.02,recoilYaw:.03,kickback:.12,penetrationCount:0,penetrationFalloff:1},grenade:{id:"grenade",slot:4,name:"INK BOMB",nameZh:"墨水手雷",description:"ARCING EXPLOSIVE • G QUICK THROW",descriptionZh:"抛物线爆破墨雷 • G 键快速投掷",damage:135,critMultiplier:1,fireInterval:.55,automatic:!1,magSize:3,maxReserve:12,reloadTime:1.1,spreadRad:0,adsSpreadMultiplier:1,pellets:1,range:80,knockback:18,recoilPitch:.025,recoilYaw:.008,kickback:.09,penetrationCount:0,penetrationFalloff:1},sniper:{id:"sniper",slot:5,name:"SNIPER",nameZh:"狙击枪",description:"INFINITE ENEMY PIERCE (100% DMG) • RMB PAPER SCOPE",descriptionZh:"无限直线穿敌(100%全伤) • 右键纸面圆环开镜",damage:115,critMultiplier:2.2,fireInterval:.92,automatic:!1,magSize:6,maxReserve:42,reloadTime:1.8,spreadRad:.042,adsSpreadMultiplier:.02,pellets:1,range:220,knockback:11,recoilPitch:.072,recoilYaw:.015,kickback:.2,penetrationCount:99,penetrationFalloff:1}},Pt=["rifle","shotgun","katana","grenade","sniper"],ei={throwSpeed:24.5,upBoost:4.8,gravity:22,fuseTime:1.55,explosionRadius:7.4,bounceDamping:.52,quickThrowCooldown:3.4,selfKnockbackScale:.65},ii={parryWindowSec:.24,parryCooldownSec:2,parryConeMinDot:.25,blockDamageFactor:.25,parryReflectSpeed:38,parryReflectDamage:110,parryStunSec:1.1},gt={chargeTimeSec:.85,minChargeTimeSec:.35,cooldownSec:10,minCooldownSec:5,damage:135,critMultiplier:1.25,speed:36,maxRange:145,halfWidth:3.4,halfHeight:2.8,knockback:20,hitstopSec:.048},Tr=[{id:"quick_mag",title:"QUICK-DRAW MAG",titleZh:"快手弹匣",desc:"+32% Reload Speed & +25% Magazine Capacity",descZh:"换弹速度 +32%，所有枪械弹匣上限 +25%",accent:"blue"},{id:"grapple_master",title:"INK SLINGSHOT",titleZh:"抓钩专家",desc:"-32% Grapple Cooldown & Stronger Release Sling",descZh:"抓钩冷却 -32%，松钩甩尾冲刺更迅猛",accent:"blue"},{id:"vampiric_ink",title:"CRIMSON SIPHON",titleZh:"暴击汲墨",desc:"+12% Crit Damage & Crit/Melee Kills Restore +3 HP",descZh:"暴击伤害 +12%，暴击或武士刀斩杀回复 3 点生命",accent:"red"},{id:"dimensional_rift",title:"RIFT BLADE",titleZh:"空间裂隙",desc:"-28% Space Slash CD (min 5s) & Charge Time (min 0.35s), +20% Width",descZh:"空间斩冷却 -28%(最低5s)、蓄力 -28%(最低0.35s)，剑气宽度 +20%",accent:"red"},{id:"acrobat_ammo",title:"PARKOUR ROUNDS",titleZh:"腾空压制",desc:"+25% Gun Damage While Airborne, Sliding, or Wall-Running",descZh:"滞空、滑铲、墙跑或抓钩期间枪械伤害 +25%",accent:"blue"},{id:"thin_plating",title:"THIN INK GUARD",titleZh:"薄墨护身",desc:"+15 Max HP (Heal +15) & +15% Damage Resistance (Max 55%)",descZh:"最大生命 +15（并回复 15 血），全伤害抗性 +15%（上限 55%）",accent:"blue"}];function wa(){return{reloadSpeedMult:1,magCapacityMult:1,grappleCooldownMult:1,grappleReleaseMult:1,critMeleeHeal:0,spaceCooldownMult:1,spaceChargeMult:1,spaceWidthMult:1,airborneDamageMult:1,critDamageMult:1,bonusMaxHp:0,damageResistance:0,appliedIds:[]}}function lm(a,e){switch(a.appliedIds.push(e),e){case"quick_mag":a.reloadSpeedMult*=1.32,a.magCapacityMult*=1.25;break;case"grapple_master":a.grappleCooldownMult*=.68,a.grappleReleaseMult*=1.09;break;case"vampiric_ink":a.critMeleeHeal+=3,a.critDamageMult+=.12;break;case"dimensional_rift":a.spaceCooldownMult*=.72,a.spaceChargeMult*=.72,a.spaceWidthMult*=1.2;break;case"acrobat_ammo":a.airborneDamageMult*=1.25;break;case"thin_plating":a.bonusMaxHp+=15,a.damageResistance+=.15;break}}function Es(a=3){const e=[...Tr];for(let t=e.length-1;t>0;t--){const i=Math.floor(Math.random()*(t+1)),n=e[t];e[t]=e[i],e[i]=n}return e.slice(0,Math.min(a,e.length))}function wl(a){return Math.max(gt.minCooldownSec,gt.cooldownSec*a.spaceCooldownMult)}function ur(a){return Math.max(gt.minChargeTimeSec,gt.chargeTimeSec*a.spaceChargeMult)}function cm(a){return gt.halfWidth*a.spaceWidthMult}function El(a,e){return a<=0?0:a/Math.max(.4,e.reloadSpeedMult)}function hm(a,e){return a<=0?0:Math.max(1,Math.round(a*e.magCapacityMult))}function dm(a){return Math.max(.2,se.grappleCooldown*a.grappleCooldownMult)}function No(a){return Math.max(0,Math.min(ai.maxDamageResistance,a.damageResistance))}function um(a,e){return $e.playerMaxHp+_l(a)+e.bonusMaxHp}class pm{hitFlash=0;hitAngle=0;hasDirection=!1;elapsed=0;triggerDamage(e,t,i){if(this.hitFlash=1,Math.abs(t)>.001||Math.abs(i)>.001){const n=Math.atan2(t,i);this.hitAngle=n-e,this.hasDirection=!0}else this.hasDirection=!1}update(e){this.elapsed+=e,this.hitFlash=Math.max(0,this.hitFlash-e*2.5)}render(e,t,i,n,s){const r=n<s*.32?1-n/(s*.32):0,o=r>0?r*(.45+.35*Math.sin(this.elapsed*6.5)):0,l=Math.max(this.hitFlash,o);if(l<=.01)return;e.save();const c=e.createRadialGradient(t*.5,i*.5,Math.min(t,i)*.3,t*.5,i*.5,Math.max(t,i)*.72);c.addColorStop(0,"rgba(214, 40, 40, 0)"),c.addColorStop(1,`rgba(214, 40, 40, ${l*.24})`),e.fillStyle=c,e.fillRect(0,0,t,i),e.strokeStyle=`rgba(214, 40, 40, ${l*.72})`,e.lineWidth=2.2,e.lineCap="round";const u=Math.floor(14*l)+4;for(let d=0;d<u;d++){const h=d%4,f=d*73%100/100;let v=0,g=0,m=0,p=0;h===0?(v=f*t,g=4,m=v+(d%2===0?28:-24),p=32):h===1?(v=f*t,g=i-4,m=v+(d%2===0?-26:24),p=i-34):h===2?(v=6,g=f*i,m=36,p=g+24):(v=t-6,g=f*i,m=t-36,p=g-24),e.beginPath(),e.moveTo(v,g),e.lineTo(m,p),e.stroke()}this.hitFlash>.05&&this.hasDirection&&(e.translate(t*.5,i*.5),e.rotate(-this.hitAngle),e.strokeStyle=`rgba(214, 40, 40, ${this.hitFlash*.92})`,e.lineWidth=4,e.beginPath(),e.moveTo(-18,-110),e.lineTo(0,-138),e.lineTo(18,-110),e.stroke()),e.restore()}}class fm{timer=0;duration=.14;isCrit=!1;killTimer=0;slashTimer=0;slashDir=1;spaceSlashTimer=0;spaceSlashDuration=.36;chargeRatio=0;chargeReady=!1;elapsed=0;popups=[];tmpProj=new E;tmpForward=new E;tmpToEnemy=new E;tmpHead=new E;triggerHitmarker(e,t=!1,i=0,n){this.isCrit=e,this.duration=e?.2:.13,this.timer=this.duration,t&&(this.killTimer=.24),i>0&&n&&(this.popups.length>=24&&this.popups.shift(),this.popups.push({worldPos:n.clone().add(new E(0,.35,0)),amount:Math.round(i),isCrit:e,age:0,life:e?.72:.56,driftX:(Math.random()-.5)*26}))}clearPopups(){this.popups.length=0,this.timer=0,this.killTimer=0}triggerKatanaSlash(e){this.slashTimer=.16,this.slashDir=e%2===0?1:-1}triggerSpaceSlash(){this.spaceSlashTimer=this.spaceSlashDuration}setSpaceChargeState(e,t){this.chargeRatio=e,this.chargeReady=t}update(e){this.elapsed+=e,this.timer=Math.max(0,this.timer-e),this.killTimer=Math.max(0,this.killTimer-e),this.slashTimer=Math.max(0,this.slashTimer-e),this.spaceSlashTimer=Math.max(0,this.spaceSlashTimer-e);for(let t=this.popups.length-1;t>=0;t--)this.popups[t].age+=e,this.popups[t].age>=this.popups[t].life&&this.popups.splice(t,1)}render(e,t,i,n,s,r=0,o=!1){const l=t*.5,c=i*.5;if(n){n.getWorldDirection(this.tmpForward);const u=n.position;for(let d=0;d<this.popups.length;d++){const h=this.popups[d];if(this.tmpToEnemy.subVectors(h.worldPos,u),this.tmpForward.dot(this.tmpToEnemy)<=0)continue;this.tmpProj.copy(h.worldPos).project(n);const f=(this.tmpProj.x*.5+.5)*t,v=(-this.tmpProj.y*.5+.5)*i,g=h.age/h.life,m=Math.max(0,1-g*g),p=g*28;e.save(),e.globalAlpha=m,e.font=h.isCrit?'900 20px "Trebuchet MS", sans-serif':'800 15px "Trebuchet MS", sans-serif',e.textAlign="center",e.lineWidth=3,e.strokeStyle="#f4efe2";const x=h.isCrit?`${h.amount}!`:`${h.amount}`,M=f+h.driftX*g,S=v-p;e.strokeText(x,M,S),e.fillStyle=h.isCrit?"#d62828":"#1f3b8c",e.fillText(x,M,S),e.restore()}if(!o&&s&&r>0&&r<=3)for(let d=0;d<s.length;d++){const h=s[d];if(!h.alive)continue;h.getHeadWorldPos(this.tmpHead),this.tmpToEnemy.subVectors(this.tmpHead,u).normalize();const f=this.tmpForward.dot(this.tmpToEnemy)>.05;this.tmpProj.copy(this.tmpHead).project(n);let v=(this.tmpProj.x*.5+.5)*t,g=(-this.tmpProj.y*.5+.5)*i;if(f&&v>=48&&v<=t-48&&g>=48&&g<=i-48)continue;f||(v=t-v,g=i-g);const m=Math.atan2(g-c,v-l),p=Math.max(26,Math.min(t-26,l+Math.cos(m)*(t*.45))),x=Math.max(26,Math.min(i-26,c+Math.sin(m)*(i*.43)));e.save(),e.translate(p,x),e.rotate(m),e.fillStyle="rgba(214, 40, 40, 0.72)",e.beginPath(),e.moveTo(8,0),e.lineTo(-5,-5),e.lineTo(-3,0),e.lineTo(-5,5),e.closePath(),e.fill(),e.restore()}}if(this.chargeRatio>.01){e.save(),e.translate(l,c);const u=this.chargeReady?24+Math.sin(this.elapsed*22)*2.5:22;e.strokeStyle=this.chargeReady?"rgba(214, 40, 40, 0.92)":"rgba(31, 59, 140, 0.85)",e.lineWidth=this.chargeReady?3.2:2.6,e.lineCap="round",e.beginPath(),e.arc(0,0,u,-Math.PI*.5,-Math.PI*.5+Math.PI*2*Math.min(1,this.chargeRatio)),e.stroke(),this.chargeReady&&(e.strokeStyle="rgba(31, 59, 140, 0.72)",e.lineWidth=1.6,e.setLineDash([6,4]),e.beginPath(),e.arc(0,0,u+5,this.elapsed*4,this.elapsed*4+Math.PI*2),e.stroke()),e.restore()}if(this.spaceSlashTimer>0){const u=1-this.spaceSlashTimer/this.spaceSlashDuration,d=Math.pow(1-u,1.35),h=Math.hypot(t,i)*.62;e.save(),e.translate(l,c),e.rotate(-.24),u<.25&&(e.fillStyle=`rgba(31, 59, 140, ${(.25-u)*.45})`,e.fillRect(-t,-i,t*2,i*2)),e.strokeStyle=`rgba(28, 32, 48, ${d*.94})`,e.lineWidth=Math.max(2,(1-u)*16),e.lineCap="round",e.beginPath();const f=14;for(let v=0;v<=f;v++){const m=(v/f-.5)*h*2,p=v===0||v===f?0:Math.sin(v*4.7)*18*(1-u*.5);v===0?e.moveTo(m,p):e.lineTo(m,p)}e.stroke(),e.strokeStyle=`rgba(31, 59, 140, ${d*.9})`,e.lineWidth=4*(1-u*.5),e.beginPath(),e.moveTo(-h,-12),e.lineTo(h,14),e.stroke(),e.strokeStyle=`rgba(214, 40, 40, ${d*.85})`,e.lineWidth=3*(1-u*.5),e.beginPath(),e.moveTo(-h*.92,13),e.lineTo(h*.92,-11),e.stroke(),e.restore()}if(this.slashTimer>0){const u=1-this.slashTimer/.16,d=Math.sin((1-u)*Math.PI*.5);e.save(),e.translate(l,c),e.rotate(this.slashDir*.42),e.strokeStyle=`rgba(31, 59, 140, ${d*.86})`,e.lineWidth=7*(1-u*.55),e.lineCap="round",e.beginPath();const h=Math.min(t,i)*.26;e.arc(0,h*.35,h,-Math.PI*.82,-Math.PI*.18),e.stroke(),e.strokeStyle=`rgba(214, 40, 40, ${d*.55})`,e.lineWidth=2.4,e.beginPath(),e.arc(4,h*.37,h*1.03,-Math.PI*.78,-Math.PI*.24),e.stroke(),e.restore()}if(this.killTimer>0){const u=this.killTimer/.24;e.save(),e.strokeStyle=`rgba(214, 40, 40, ${u*.9})`,e.lineWidth=2.6,e.beginPath(),e.arc(l,c,20+(1-u)*8,0,Math.PI*2),e.stroke(),e.restore()}if(this.timer>0){const u=this.timer/this.duration,d=this.isCrit?15:10,h=5;e.save(),e.strokeStyle=this.isCrit?`rgba(214, 40, 40, ${u})`:`rgba(31, 59, 140, ${u})`,e.lineWidth=this.isCrit?3.2:2.2,e.lineCap="round";const f=[[-1,-1],[1,-1],[-1,1],[1,1]];for(const[v,g]of f)e.beginPath(),e.moveTo(l+v*h,c+g*h),e.lineTo(l+v*(h+d),c+g*(h+d)),e.stroke();e.restore()}}}class mm{intensity=0;phase=0;update(e,t,i,n){const s=Math.max(0,Math.min(1,(e-10.8)/15+(t?.55:0)+(i?.2:0)));this.intensity+=(s-this.intensity)*Math.min(1,n*10),this.intensity>.02&&(this.phase+=n*14)}render(e,t,i){if(this.intensity<=.03)return;const n=t*.5,s=i*.5,r=Math.hypot(n,s),o=26;e.save(),e.strokeStyle=`rgba(31, 59, 140, ${this.intensity*.38})`,e.lineCap="round";for(let l=0;l<o;l++){const c=l/o*Math.PI*2+Math.sin(l*1.9+Math.floor(this.phase)*.35)*.05,u=.5+.5*Math.sin(this.phase*1.8+l*2.3),d=r*(.64-this.intensity*.14+u*.06),h=r*.99;e.lineWidth=1.2+u*1.4,e.beginPath(),e.moveTo(n+Math.cos(c)*d,s+Math.sin(c)*d),e.lineTo(n+Math.cos(c)*h,s+Math.sin(c)*h),e.stroke()}e.restore()}}class gm{maxBatterySec=5;fullRechargeSec=12;battery=5;active=!1;elapsed=0;tmpVec=new E;tmpForward=new E;tmpToEnemy=new E;reset(){this.battery=this.maxBatterySec,this.active=!1}getRatio(){return Math.max(0,Math.min(1,this.battery/this.maxBatterySec))}update(e,t,i){this.elapsed+=i;const n=this.active;if(e&&this.battery>(n?.02:.25))this.active=!0,this.battery=Math.max(0,this.battery-i),this.battery<=0&&(this.active=!1);else if(this.active=!1,!e&&this.battery<this.maxBatterySec){const s=this.maxBatterySec/this.fullRechargeSec;this.battery=Math.min(this.maxBatterySec,this.battery+s*i)}this.active!==n&&t.playVisorToggle(this.active)}renderOverlay(e,t,i,n,s){if(!this.active)return;e.save(),e.fillStyle="rgba(28, 92, 206, 0.11)",e.fillRect(0,0,t,i),e.strokeStyle="rgba(31, 59, 140, 0.08)",e.lineWidth=1;const r=this.elapsed*42%12;for(let g=r;g<i;g+=12)e.beginPath(),e.moveTo(0,g),e.lineTo(t,g),e.stroke();const o=Math.max(18,t*.028),l=Math.max(18,i*.036),c=Math.min(90,t*.08),u=t*.5-o-c*.5,d=i-l*2,h=24;e.strokeStyle="rgba(31, 59, 140, 0.72)",e.lineWidth=3.2,e.lineJoin="round",e.lineCap="round";const f=(g,m,p,x)=>{e.beginPath(),e.roundRect(g,m,p,x,h),e.stroke(),e.lineWidth=1.6,e.beginPath(),e.moveTo(g-10,m+h),e.lineTo(g+14,m+h),e.moveTo(g+p-14,m+h),e.lineTo(g+p+10,m+h),e.stroke(),e.lineWidth=3.2};f(o,l,u,d),f(t*.5+c*.5,l,u,d),e.beginPath(),e.moveTo(t*.5-c*.5,l+d*.24),e.quadraticCurveTo(t*.5,l+d*.14,t*.5+c*.5,l+d*.24),e.stroke(),n.getWorldDirection(this.tmpForward);const v=n.position;for(let g=0;g<s.length;g++){const m=s[g];if(!m.alive)continue;const p=m.getHeadWorldPos(),x=Math.round(p.distanceTo(v));this.tmpToEnemy.subVectors(p,v).normalize();const M=this.tmpForward.dot(this.tmpToEnemy)>.05;this.tmpVec.copy(p).project(n);let S=(this.tmpVec.x*.5+.5)*t,C=(-this.tmpVec.y*.5+.5)*i;if(M&&S>=28&&S<=t-28&&C>=28&&C<=i-28){const A=m.archetype.id==="boss"?18:11;e.strokeStyle="rgba(224, 34, 52, 0.94)",e.lineWidth=2.2,e.beginPath(),e.moveTo(S,C-A),e.lineTo(S+A,C),e.lineTo(S,C+A),e.lineTo(S-A,C),e.closePath(),e.stroke(),e.fillStyle="rgba(224, 34, 52, 0.95)",e.font="bold 11px monospace",e.textAlign="center",e.fillText(`${x}m`,S,C-A-5)}else{M||(S=t-S,C=i-C);const A=S-t*.5,T=C-i*.5,P=Math.atan2(T,A),b=Math.max(46,Math.min(t-46,t*.5+Math.cos(P)*(t*.44))),_=Math.max(46,Math.min(i-46,i*.5+Math.sin(P)*(i*.42)));e.save(),e.translate(b,_),e.rotate(P),e.fillStyle="rgba(224, 34, 52, 0.9)",e.beginPath(),e.moveTo(10,0),e.lineTo(-7,-6),e.lineTo(-4,0),e.lineTo(-7,6),e.closePath(),e.fill(),e.restore()}}e.restore()}}const Tl={grunt:{id:"grunt",label:"INK GRUNT",labelZh:"墨水步兵",maxHp:68,moveSpeed:4.6,radius:.52,height:1.85,scoreValue:100,attackRange:2.3,attackCooldown:1.05,windupTime:.36,damage:14,preferredMinDist:1.55,preferredMaxDist:2,dropHealChance:.28,hoverHeight:0,scale:1},shooter:{id:"shooter",label:"INK SHOOTER",labelZh:"墨水射手",maxHp:62,moveSpeed:3.8,radius:.52,height:1.92,scoreValue:140,attackRange:38,attackCooldown:2,windupTime:.55,damage:13,preferredMinDist:11,preferredMaxDist:23,dropHealChance:.34,hoverHeight:0,scale:1.04},rusher:{id:"rusher",label:"INK RUSHER",labelZh:"狂奔突袭者",maxHp:52,moveSpeed:8,radius:.48,height:1.72,scoreValue:160,attackRange:3.1,attackCooldown:1.25,windupTime:.42,damage:19,preferredMinDist:1.5,preferredMaxDist:2.1,dropHealChance:.38,hoverHeight:0,scale:.96},sniper:{id:"sniper",label:"INK SNIPER",labelZh:"红线狙击手",maxHp:55,moveSpeed:3.4,radius:.5,height:2,scoreValue:200,attackRange:75,attackCooldown:3.4,windupTime:1.35,damage:24,preferredMinDist:22,preferredMaxDist:46,dropHealChance:.42,hoverHeight:0,scale:1.05},flyer:{id:"flyer",label:"PAPER FLYER",labelZh:"纸翼无人机",maxHp:50,moveSpeed:6,radius:.56,height:1.4,scoreValue:175,attackRange:36,attackCooldown:2.2,windupTime:.5,damage:11,preferredMinDist:10,preferredMaxDist:24,dropHealChance:.35,hoverHeight:6.5,scale:.95},boss:{id:"boss",label:"THE DOODLER",labelZh:"涂鸦巨像 THE DOODLER",maxHp:850,moveSpeed:4.5,radius:1.25,height:3.9,scoreValue:1200,attackRange:32,attackCooldown:1.7,windupTime:.65,damage:24,preferredMinDist:5,preferredMaxDist:16,dropHealChance:1,hoverHeight:0,scale:2.15}},vm=`
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec3 vLocalPos;
  varying vec3 vLocalNormal;
  varying vec3 vViewPos;

  void main() {
    vLocalPos = position;
    vLocalNormal = normalize(normal);

    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPosition.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * normal);

    vec4 mvPosition = viewMatrix * worldPosition;
    vViewPos = -mvPosition.xyz;
    gl_Position = projectionMatrix * mvPosition;
  }
`,xm=`
  uniform vec3 uBaseColor;
  uniform vec3 uInkColor;
  uniform vec3 uSunDir;
  uniform float uHatchScale;
  uniform float uHatchStrength;
  uniform float uCrossHatch;
  uniform float uSunInfluence;
  uniform float uHitFlash;
  uniform float uWorldSpaceHatch;

  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec3 vLocalPos;
  varying vec3 vLocalNormal;
  varying vec3 vViewPos;

  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  float penStroke(vec2 uv, float angle, float density, float thickness) {
    float c = cos(angle);
    float s = sin(angle);
    vec2 ruv = vec2(c * uv.x - s * uv.y, s * uv.x + c * uv.y);

    // Subtle hand-drawn wobble along stroke axis so hatching is never sterile CAD stripes
    float wobble = sin(ruv.y * 2.1 + floor(ruv.x * density) * 1.7) * 0.14
                 + sin(ruv.y * 5.3) * 0.05;
    float coord = ruv.x * density + wobble;
    float f = abs(fract(coord) - 0.5);

    // Uneven pen pressure breakup along stroke
    float strokeId = floor(coord);
    float pressure = 0.72 + 0.28 * sin(ruv.y * 1.4 + strokeId * 3.1);
    float edgeWidth = fwidth(coord) * 1.1 + 0.025;
    float line = 1.0 - smoothstep(thickness * pressure, thickness * pressure + edgeWidth, f);

    // Slight dashed pen lift gaps on very long strokes
    float lift = smoothstep(0.08, 0.24, fract(ruv.y * 0.16 + strokeId * 0.37));
    return line * mix(0.45, 1.0, lift);
  }

  void main() {
    vec3 n = normalize(vWorldNormal);
    vec3 viewDir = normalize(vViewPos);

    // Directional lighting + ambient vertical face distinction
    float ndotl = dot(n, normalize(uSunDir));
    float lit = mix(1.0, clamp(ndotl * 0.55 + 0.58, 0.0, 1.0), uSunInfluence);

    // Pick stable triplanar coordinates (world space for architecture, local space for dynamic characters/weapons)
    vec3 pos = mix(vLocalPos, vWorldPos, uWorldSpaceHatch);
    vec3 norm = abs(mix(vLocalNormal, n, uWorldSpaceHatch));
    vec2 uv;
    if (norm.y >= norm.x && norm.y >= norm.z) {
      uv = pos.xz;
    } else if (norm.x >= norm.z) {
      uv = pos.zy;
    } else {
      uv = pos.xy;
    }

    // Fine paper fiber micro grain (subtle & crisp even under sniper zoom)
    float grain = (hash12(floor(uv * 165.0)) - 0.5) * 0.015;
    vec3 col = uBaseColor + grain;

    // Slight cream darkening on shadowed faces so volume reads cleanly even at distance
    float shadowAmt = 1.0 - lit;
    col = mix(col, col * 0.91, shadowAmt * 0.65);

    // Primary diagonal ballpoint hatching on mid-tones & shadow faces
    float hatch1 = 0.0;
    if (shadowAmt > 0.28) {
      float mask1 = smoothstep(0.26, 0.54, shadowAmt);
      hatch1 = penStroke(uv, 0.68, uHatchScale, 0.062) * mask1;
    }

    // Secondary crossing pen hatching on deep shadow / underside faces
    float hatch2 = 0.0;
    if (uCrossHatch > 0.5 && shadowAmt > 0.56) {
      float mask2 = smoothstep(0.54, 0.80, shadowAmt);
      hatch2 = penStroke(uv + vec2(0.37, 0.19), -0.62, uHatchScale * 0.92, 0.056) * mask2;
    }

    // Subtle edge/rim ink darkening
    float rim = pow(1.0 - clamp(abs(dot(n, viewDir)), 0.0, 1.0), 3.0) * 0.22;

    float inkFactor = clamp((hatch1 * 0.55 + hatch2 * 0.48) * uHatchStrength + rim * 0.35, 0.0, 0.85);
    col = mix(col, uInkColor, inkFactor);

    // Hit flash (crimson/white ink burst feedback on enemies)
    col = mix(col, vec3(1.0, 0.96, 0.92), uHitFlash);

    gl_FragColor = vec4(col, 1.0);
  }
`,Al=[];function ti(a={}){const e={uBaseColor:{value:new et(a.baseColor??Z.paperCream)},uInkColor:{value:new et(a.inkColor??Z.inkBlue)},uSunDir:{value:new E(.54,.82,.42).normalize()},uHatchScale:{value:a.hatchScale??2.35},uHatchStrength:{value:a.hatchStrength??1},uCrossHatch:{value:a.crossHatch===!1?0:1},uSunInfluence:{value:a.sunInfluence??1},uHitFlash:{value:0},uWorldSpaceHatch:{value:a.worldSpaceHatch===!1?0:1}},t=new Si({uniforms:e,vertexShader:vm,fragmentShader:xm,side:a.doubleSided?Tt:_i,extensions:{derivatives:!0}});return Al.push(t),t}function _m(a,e){for(const t of Al){const i=t.uniforms;i.uHatchStrength&&(i.uHatchStrength.value=a),i.uCrossHatch&&(i.uCrossHatch.value=e?1:0)}}function Ts(a,e,t){const i=Math.sin(a*12.9898+e*78.233+t*37.719)*43758.5453;return i-Math.floor(i)}function Rl(a,e,t={}){const i=t.thresholdAngle??18,n=t.overshootScale??1,s=t.jitterAmount??.018,r=t.constructionRatio??.45,o=t.subdivideStep??2.6,l=new Tn(a,i),c=l.getAttribute("position"),u=[],d=[],h=new E,f=new E,v=new E,g=new E,m=new E,p=new E(0,1,0);for(let x=0;x<c.count;x+=2){h.fromBufferAttribute(c,x).applyMatrix4(e),f.fromBufferAttribute(c,x+1).applyMatrix4(e);const M=h.distanceTo(f);if(M<.02)continue;v.subVectors(f,h).divideScalar(M),Math.abs(v.y)>.92?g.set(1,0,0).cross(v).normalize():g.copy(p).cross(v).normalize(),m.crossVectors(v,g).normalize();const S=Ts(h.x+f.x,h.y+f.y,h.z+f.z),C=Ts(h.z*1.7,f.x*2.3,h.y*3.1),A=Math.min(M*.16,.045+S*.11)*n,T=Math.min(M*.16,.045+C*.11)*n,P=h.clone().addScaledVector(v,-A),b=f.clone().addScaledVector(v,T),_=Math.max(1,Math.min(5,Math.ceil(M/o)));let D=P.x,U=P.y,N=P.z;for(let B=1;B<=_;B++){const G=B/_;let z=qe.lerp(P.x,b.x,G),X=qe.lerp(P.y,b.y,G),O=qe.lerp(P.z,b.z,G);if(B<_&&s>0){const oe=(Ts(z,X,O)-.5)*2*s,pe=(Ts(O+4.1,z-2.3,X+1.7)-.5)*2*s;z+=g.x*oe+m.x*pe,X+=g.y*oe+m.y*pe,O+=g.z*oe+m.z*pe}u.push(D,U,N,z,X,O),D=z,U=X,N=O}if(S<r&&M>.35){const B=(C-.5)*.055,G=(S-.5)*.045,z=h.x+g.x*B+m.x*G-v.x*A*1.4,X=h.y+g.y*B+m.y*G-v.y*A*1.4,O=h.z+g.z*B+m.z*G-v.z*A*1.4,oe=f.x+g.x*(B-G)+v.x*T*1.3,pe=f.y+g.y*(B-G)+v.y*T*1.3,we=f.z+g.z*(B-G)+v.z*T*1.3;d.push(z,X,O,oe,pe,we)}}return l.dispose(),{primary:u,secondary:d}}class Mm{buckets=new Map;addMesh(e,t=Z.inkBlue,i={}){e.updateMatrixWorld(!0);let n=this.buckets.get(t);n||(n={primary:[],secondary:[]},this.buckets.set(t,n));const{primary:s,secondary:r}=Rl(e.geometry,e.matrixWorld,i);for(let o=0;o<s.length;o++)n.primary.push(s[o]);for(let o=0;o<r.length;o++)n.secondary.push(r[o])}buildGroup(){const e=new rt;for(const[t,i]of this.buckets.entries()){if(i.primary.length>0){const n=new Ve;n.setAttribute("position",new Ie(i.primary,3));const s=new ct({color:t,transparent:!0,opacity:.92});e.add(new pt(n,s))}if(i.secondary.length>0){const n=new Ve;n.setAttribute("position",new Ie(i.secondary,3));const s=new ct({color:t,transparent:!0,opacity:.34});e.add(new pt(n,s))}}return e}}function Ws(a,e=Z.inkBlue,t={}){const i=new rt,n=new vt,{primary:s,secondary:r}=Rl(a,n,{overshootScale:t.overshootScale??.65,jitterAmount:t.jitterAmount??.008,constructionRatio:t.constructionRatio??.35,subdivideStep:t.subdivideStep??1.2,thresholdAngle:t.thresholdAngle??20});if(s.length>0){const o=new Ve;o.setAttribute("position",new Ie(s,3)),i.add(new pt(o,new ct({color:e,transparent:!0,opacity:.94})))}if(r.length>0){const o=new Ve;o.setAttribute("position",new Ie(r,3)),i.add(new pt(o,new ct({color:e,transparent:!0,opacity:.32})))}return i}const An=new Map;function Ar(a){const e=document.createElement("canvas");e.width=a,e.height=a;const t=e.getContext("2d");return[e,t]}function Cl(){const a="scribble_shadow",e=An.get(a);if(e)return e;const t=256,[i,n]=Ar(t),s=t/2,r=t/2,o=n.createRadialGradient(s,r,8,s,r,114);o.addColorStop(0,"rgba(30, 35, 48, 0.36)"),o.addColorStop(.65,"rgba(30, 35, 48, 0.16)"),o.addColorStop(1,"rgba(30, 35, 48, 0)"),n.fillStyle=o,n.fillRect(0,0,t,t),n.strokeStyle="rgba(28, 34, 52, 0.58)",n.lineWidth=2.2,n.lineCap="round";for(let c=0;c<24;c++){const u=c/24*Math.PI*2+c%3*.2,d=18+c%5*16;n.beginPath();const h=s+Math.cos(u)*d-18,f=r+Math.sin(u)*(d*.72)-8,v=s-Math.cos(u+.7)*(d*.85)+14,g=r-Math.sin(u+.5)*(d*.65)+10;n.moveTo(h,f),n.quadraticCurveTo(s+(c%4-2)*14,r+(c*3%5-2)*10,v,g),n.stroke()}const l=new yr(i);return l.needsUpdate=!0,An.set(a,l),l}function Fo(a,e=0){const t=`splatter_${a}_${e}`,i=An.get(t);if(i)return i;const n=256,[s,r]=Ar(n),o=n/2,l=n/2;r.fillStyle=a,r.strokeStyle=a;let c=1337+e*97;const u=()=>(c=c*16807%2147483647,(c-1)/2147483646);r.beginPath();const d=20;for(let f=0;f<=d;f++){const v=f/d*Math.PI*2,g=42+u()*36+Math.sin(v*3+e)*14,m=o+Math.cos(v)*g,p=l+Math.sin(v)*g;f===0?r.moveTo(m,p):r.lineTo(m,p)}r.closePath(),r.globalAlpha=.78,r.fill(),r.lineWidth=3;for(let f=0;f<18;f++){const v=u()*Math.PI*2,g=46+u()*34,m=g+12+u()*34;r.globalAlpha=.45+u()*.45,r.beginPath(),r.moveTo(o+Math.cos(v)*g,l+Math.sin(v)*g),r.lineTo(o+Math.cos(v)*m,l+Math.sin(v)*m),r.stroke(),r.beginPath(),r.arc(o+Math.cos(v+.08)*(m+8),l+Math.sin(v+.08)*(m+8),2+u()*5.5,0,Math.PI*2),r.fill()}r.globalAlpha=.45,r.lineWidth=2;for(let f=0;f<10;f++){const v=u()*Math.PI*2;r.beginPath(),r.moveTo(o+Math.cos(v)*18,l+Math.sin(v)*18),r.lineTo(o-Math.cos(v+.5)*44,l-Math.sin(v+.5)*44),r.stroke()}const h=new yr(s);return h.needsUpdate=!0,An.set(t,h),h}function Bo(a){const e=`smoke_${a}`,t=An.get(e);if(t)return t;const i=128,[n,s]=Ar(i),r=i/2,o=i/2;s.fillStyle="rgba(244, 239, 226, 0.88)",s.beginPath(),s.arc(r,o,48,0,Math.PI*2),s.fill(),s.save(),s.beginPath(),s.arc(r,o,48,0,Math.PI*2),s.clip(),s.strokeStyle=a,s.lineWidth=2.4,s.globalAlpha=.72;for(let c=-90;c<=90;c+=8)s.beginPath(),s.moveTo(r+c-50,o+50),s.lineTo(r+c+50,o-50),s.stroke();s.restore(),s.strokeStyle=a,s.lineWidth=3,s.beginPath();for(let c=0;c<=18;c++){const u=c/18*Math.PI*2,d=46+Math.sin(u*5)*3.5,h=r+Math.cos(u)*d,f=o+Math.sin(u)*d;c===0?s.moveTo(h,f):s.lineTo(h,f)}s.closePath(),s.stroke();const l=new yr(n);return l.needsUpdate=!0,An.set(e,l),l}class Sm{archetype;hp;maxHp;attackDamage;damageScale;cooldownScale;alive=!0;position=new E;velocity=new E;grounded=!1;yaw=0;state="chase";stateTimer=0;attackCooldown=.6;animPhase=Math.random()*10;stuckTimer=0;strafeSign=Math.random()<.5?1:-1;strafeTimer=1.2+Math.random()*1.4;wallBlocked=!1;root=new rt;bodyGroup=new rt;leftArm=new rt;rightArm=new rt;leftLeg=new rt;rightLeg=new rt;shadowMesh;telegraphMesh;sniperLaser=null;xrayGroup=new rt;doodleMaterials=[];hitFlashTimer=0;aimLockPoint=new E;attackCounter=0;lockWarningPlayed=!1;pendingBossSlam=!1;bossSlamTelegraph=!1;constructor(e,t=1,i=1,n=1){this.archetype=Tl[e],this.maxHp=Math.round(this.archetype.maxHp*t),this.hp=this.maxHp,this.damageScale=i,this.cooldownScale=n,this.attackDamage=Math.max(1,Math.round(this.archetype.damage*i)),this.shadowMesh=new Ge(new yi(this.archetype.radius*2.8,this.archetype.radius*2.8),new dt({map:Cl(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1})),this.shadowMesh.rotation.x=-Math.PI/2,this.root.add(this.shadowMesh),this.telegraphMesh=new Ge(new Yn(.28,.42,16),new dt({color:Z.inkRed,side:Tt,transparent:!0,opacity:.9})),this.telegraphMesh.visible=!1,this.buildStickmanMesh(e),this.buildXraySilhouette(),this.root.add(this.bodyGroup),this.root.add(this.xrayGroup)}buildXraySilhouette(){const e=this.archetype.scale,t=new ct({color:16719426,depthTest:!1,depthWrite:!1,transparent:!0,opacity:.95}),i=(n,s,r,o)=>{const l=new pt(new Tn(n,22),t);l.position.set(s,r,o),l.renderOrder=999,this.xrayGroup.add(l),n.dispose()};i(new wt(.25*e,.21*e,.88*e,6),0,1.02*e,0),i(new Pn(.34*e,0),0,1.66*e,0),this.xrayGroup.visible=!1}setXrayVisible(e){this.xrayGroup.visible=e&&this.alive}createPart(e,t,i,n=.5){const s=ti({baseColor:t,inkColor:i,hatchScale:3.4,worldSpaceHatch:!1});this.doodleMaterials.push(s);const r=new Ge(e,s);return n>0&&r.add(Ws(e,i,{overshootScale:n,jitterAmount:.01,constructionRatio:.35})),r}buildStickmanMesh(e){const t=this.archetype.scale,i=Z.inkRed,n=Z.inkRedDark,s=new wt(.24*t,.2*t,.86*t,8),r=this.createPart(s,i,n,.35);r.position.y=1.02*t,this.bodyGroup.add(r);const o=new Gs(.32*t,10,8),l=this.createPart(o,i,n,0);l.position.y=1.66*t,this.bodyGroup.add(l);const c=new Float32Array([-.18*t,1.78*t,.27*t,-.04*t,1.71*t,.3*t,.18*t,1.78*t,.27*t,.04*t,1.71*t,.3*t,-.12*t,1.56*t,.3*t,0,1.6*t,.31*t,0,1.6*t,.31*t,.12*t,1.56*t,.3*t]),u=new Ve;u.setAttribute("position",new Lt(c,3)),this.bodyGroup.add(new pt(u,new ct({color:Z.inkCharcoal})));const d=new wt(.065*t,.055*t,.68*t,6),h=new wt(.075*t,.06*t,.68*t,6),f=this.createPart(d,i,n,.3);f.position.y=-.3*t,this.leftArm.add(f),this.leftArm.position.set(-.32*t,1.38*t,0),this.bodyGroup.add(this.leftArm);const v=this.createPart(d,i,n,.3);v.position.y=-.3*t,this.rightArm.add(v),this.rightArm.position.set(.32*t,1.38*t,0),this.bodyGroup.add(this.rightArm);const g=this.createPart(h,i,n,.3);g.position.y=-.32*t,this.leftLeg.add(g),this.leftLeg.position.set(-.14*t,.64*t,0),this.bodyGroup.add(this.leftLeg);const m=this.createPart(h,i,n,.3);if(m.position.y=-.32*t,this.rightLeg.add(m),this.rightLeg.position.set(.14*t,.64*t,0),this.bodyGroup.add(this.rightLeg),this.telegraphMesh.position.set(0,1.35*t,.48*t),this.telegraphMesh.scale.setScalar(t),this.bodyGroup.add(this.telegraphMesh),e==="shooter"){const p=this.createPart(new ot(.14,.14,.62),Z.inkCharcoal,n,.4);p.position.set(0,-.52,.25),this.rightArm.add(p)}else if(e==="rusher"){const p=new Ki(.12,.45,5),x=this.createPart(p,n,Z.inkCharcoal,.3);x.position.set(-.28,1.55,0),x.rotation.z=.55;const M=this.createPart(p,n,Z.inkCharcoal,.3);M.position.set(.28,1.55,0),M.rotation.z=-.55,this.bodyGroup.add(x,M)}else if(e==="sniper"){const p=this.createPart(new ot(.1,.12,1.25),Z.inkCharcoal,n,.4);p.position.set(0,-.46,.45),this.rightArm.add(p);const x=new Ve;x.setAttribute("position",new Ie([0,0,0,0,0,1],3)),this.sniperLaser=new qn(x,new ct({color:Z.inkRed,transparent:!0,opacity:.85})),this.sniperLaser.visible=!1,this.sniperLaser.frustumCulled=!1}else if(e==="flyer"){const p=new ot(1.15,.04,.55),x=this.createPart(p,Z.paperCream,n,.5);x.position.set(-.7,1.25,-.15),x.rotation.z=.28;const M=this.createPart(p,Z.paperCream,n,.5);M.position.set(.7,1.25,-.15),M.rotation.z=-.28,this.bodyGroup.add(x,M)}else if(e==="boss")for(let p=-2;p<=2;p++){const x=this.createPart(new Ki(.16,.65,5),n,Z.inkCharcoal,.4);x.position.set(p*.24,2.02*t,0),x.rotation.z=-p*.25,this.bodyGroup.add(x)}}attachSniperLaserToScene(e){this.sniperLaser&&e.add(this.sniperLaser)}detachSniperLaser(e){this.sniperLaser&&e.remove(this.sniperLaser)}getHeadWorldPos(e=new E){const t=this.archetype.scale;return e.set(this.position.x,this.position.y+1.66*t,this.position.z)}getBodyCenterWorldPos(e=new E){return e.set(this.position.x,this.position.y+this.archetype.height*.55,this.position.z)}takeDamage(e,t,i){if(!this.alive)return!1;this.hp=Math.max(0,this.hp-e),this.hitFlashTimer=.11;const n=this.archetype.id==="boss"?.18:1;return this.velocity.addScaledVector(t,i*n),this.archetype.hoverHeight===0&&this.grounded&&i>8&&(this.velocity.y+=Math.min(4.5,i*.25*n)),this.hp<=0?(this.alive=!1,this.sniperLaser&&(this.sniperLaser.visible=!1),!0):!1}updateVisuals(e,t){this.animPhase+=e*(this.state==="chase"?8.5:4.5),this.hitFlashTimer>0&&(this.hitFlashTimer=Math.max(0,this.hitFlashTimer-e));const i=this.hitFlashTimer>0?.78:0;for(const r of this.doodleMaterials)r.uniforms.uHitFlash.value=i;this.root.position.copy(this.position),this.bodyGroup.rotation.y=this.yaw,this.shadowMesh.position.y=Math.max(-14,t-this.position.y+.03);const n=Math.hypot(this.velocity.x,this.velocity.z),s=this.state==="chase"&&n>.6?Math.sin(this.animPhase)*.65:0;if(this.leftLeg.rotation.x=s,this.rightLeg.rotation.x=-s,this.state==="windup"){const r=this.bossSlamTelegraph?9:5,o=(this.bossSlamTelegraph?1.55:1)+Math.sin(this.animPhase*r)*.28;this.telegraphMesh.visible=!0,this.telegraphMesh.scale.setScalar(this.archetype.scale*o),this.telegraphMesh.rotation.z+=e*(this.bossSlamTelegraph?13:7),this.archetype.id==="grunt"||this.archetype.id==="rusher"?(this.leftArm.rotation.x=-2.4,this.rightArm.rotation.x=-2.4):this.rightArm.rotation.x=-1.45}else this.state==="stunned"?(this.telegraphMesh.visible=!1,this.bodyGroup.rotation.x=-.35,this.leftArm.rotation.x=.6,this.rightArm.rotation.x=.6):(this.telegraphMesh.visible=!1,this.bodyGroup.rotation.x=this.archetype.id==="rusher"?.28:0,this.leftArm.rotation.x=-s*.8,this.rightArm.rotation.x=this.archetype.id==="shooter"||this.archetype.id==="sniper"?-1.35:s*.8);if(this.archetype.id==="flyer"&&(this.bodyGroup.position.y=Math.sin(this.animPhase*.6)*.35),this.sniperLaser)if(this.state==="windup"){const r=this.getHeadWorldPos(),o=this.sniperLaser.geometry.getAttribute("position");o.setXYZ(0,r.x,r.y-.12,r.z),o.setXYZ(1,this.aimLockPoint.x,this.aimLockPoint.y,this.aimLockPoint.z),o.needsUpdate=!0;const l=this.sniperLaser.material;l.opacity=this.stateTimer<=.28?.98:.58,this.sniperLaser.visible=!0}else this.sniperLaser.visible=!1}}class ym{tmpToPlayer=new E;tmpPlayerTarget=new E;tmpMyCenter=new E;tmpDirToPlayer=new E;tmpMoveDir=new E;tmpEye=new E;tmpMuzzle=new E;tmpLockedDir=new E;tmpSpreadDir=new E;tmpUpAxis=new E(0,1,0);tmpRayHit={distance:0,point:new E,normal:new E};updateEnemy(e,t,i,n,s,r,o,l,c,u,d){const h=e.archetype,f=h.id==="boss"&&e.hp<=e.maxHp*.5;e.attackCooldown=Math.max(0,e.attackCooldown-d),this.tmpPlayerTarget.set(i.position.x,i.position.y+1.02,i.position.z);const v=e.getBodyCenterWorldPos(this.tmpMyCenter);this.tmpToPlayer.subVectors(this.tmpPlayerTarget,v);const g=this.tmpToPlayer.length(),m=Math.hypot(this.tmpToPlayer.x,this.tmpToPlayer.z);e.yaw=Math.atan2(this.tmpToPlayer.x,this.tmpToPlayer.z);const p=h.hoverHeight>0?1.15*h.scale:1.38*h.scale;this.tmpEye.set(e.position.x,e.position.y+p,e.position.z),this.tmpDirToPlayer.subVectors(this.tmpPlayerTarget,this.tmpEye);const x=this.tmpDirToPlayer.length();this.tmpDirToPlayer.divideScalar(Math.max(.01,x));const M=n.raycastWorld(this.tmpEye,this.tmpDirToPlayer,x,!1,this.tmpRayHit),S=!M||M.distance>=x-.8;if(e.state==="stunned"){e.stuckTimer=0,e.bossSlamTelegraph=!1,e.pendingBossSlam=!1,e.stateTimer-=d,e.velocity.x*=Math.max(0,1-d*6),e.velocity.z*=Math.max(0,1-d*6),e.stateTimer<=0&&(e.state="chase"),this.integrateEnemyPhysics(e,n,i.position,u,d);return}if(e.state==="windup"){e.stuckTimer=0,e.stateTimer-=d,h.id==="sniper"&&(e.stateTimer>.28?e.aimLockPoint.copy(this.tmpPlayerTarget):e.lockWarningPlayed||(e.lockWarningPlayed=!0,l.playSniperLockWarning())),e.velocity.x*=Math.max(0,1-d*7),e.velocity.z*=Math.max(0,1-d*7),e.stateTimer<=0&&(this.executeAttack(e,this.tmpPlayerTarget,v,f,r,o,c),e.bossSlamTelegraph=!1,e.state="recover",e.stateTimer=f?.16:.22,e.attackCooldown=h.attackCooldown*e.cooldownScale*(f?.78:1)),this.integrateEnemyPhysics(e,n,i.position,u,d);return}if(e.state==="recover"){e.stuckTimer=0,e.stateTimer-=d,e.stateTimer<=0&&(e.state="chase"),this.integrateEnemyPhysics(e,n,i.position,u,d);return}if(e.attackCooldown<=0&&g<=h.attackRange&&(S||h.id==="grunt"||h.id==="rusher")&&(h.id!=="grunt"&&h.id!=="rusher"?S:g<=h.attackRange)){e.state="windup",e.lockWarningPlayed=!1;const U=f&&e.attackCounter%3===2&&m>3.6;e.bossSlamTelegraph=U,e.stateTimer=U?.72:h.windupTime*(f?.85:1),e.aimLockPoint.copy(this.tmpPlayerTarget),this.integrateEnemyPhysics(e,n,i.position,u,d);return}let A=i.position;if(!S&&h.hoverHeight===0){const U=s.findNextWaypoint(e.position,i.position,n);U&&(A=U)}this.tmpMoveDir.set(A.x-e.position.x,0,A.z-e.position.z);const T=this.tmpMoveDir.length();T>.05&&this.tmpMoveDir.divideScalar(T);let P=f?1.24:1;if(m<Math.max(1.55,h.radius+.95)&&Math.abs(i.position.y-e.position.y)<2.2)this.tmpMoveDir.negate(),P*=.55;else if(h.preferredMinDist>0&&S){if(m<h.preferredMinDist)this.tmpMoveDir.negate();else if(m<=h.preferredMaxDist){e.strafeTimer-=d,(e.strafeTimer<=0||e.wallBlocked&&h.hoverHeight===0)&&(e.strafeSign*=-1,e.strafeTimer=1.6+Math.random()*1.4);const U=-this.tmpMoveDir.z*e.strafeSign,N=this.tmpMoveDir.x*e.strafeSign;this.tmpMoveDir.set(U,0,N),P*=.72}}for(let U=0;U<t.length;U++){const N=t[U];if(N===e||!N.alive)continue;const B=e.position.x-N.position.x,G=e.position.z-N.position.z,z=B*B+G*G,X=(h.radius+N.archetype.radius)*1.35;if(z>.001&&z<X*X){const O=Math.sqrt(z);this.tmpMoveDir.x+=B/O*.9,this.tmpMoveDir.z+=G/O*.9}}this.tmpMoveDir.lengthSq()>.001&&this.tmpMoveDir.normalize();const b=this.tmpMoveDir.x*h.moveSpeed*P,_=this.tmpMoveDir.z*h.moveSpeed*P,D=Math.min(1,d*8);if(e.velocity.x=qe.lerp(e.velocity.x,b,D),e.velocity.z=qe.lerp(e.velocity.z,_,D),h.hoverHeight>0){const U=n.getGroundHeightUnder(e.position.x,e.position.z,30),B=Math.max(U+h.hoverHeight,i.position.y+3.8)-e.position.y;e.velocity.y=qe.clamp(B*2.5,-6,6)}else if(e.grounded){const U=!S||m>h.preferredMaxDist||h.preferredMinDist<=2.2,N=Math.hypot(e.velocity.x,e.velocity.z);U&&e.wallBlocked&&N<h.moveSpeed*.35&&T>2.5?(e.stuckTimer+=d,e.stuckTimer>.55&&(e.velocity.y=9.5,e.stuckTimer=0)):e.stuckTimer=0}this.integrateEnemyPhysics(e,n,i.position,u,d)}executeAttack(e,t,i,n,s,r,o){const l=e.archetype;if(e.attackCounter++,this.tmpDirToPlayer.subVectors(t,i).normalize(),l.id==="grunt"||l.id==="rusher"){l.id==="rusher"&&e.velocity.addScaledVector(this.tmpDirToPlayer,14),i.distanceTo(t)<=l.attackRange+1.1&&o(e,e.attackDamage,this.tmpDirToPlayer.clone());return}if(l.id==="shooter"||l.id==="flyer"){const c=l.id==="shooter"?1.35*l.scale:1.15*l.scale;this.tmpMuzzle.set(e.position.x,e.position.y+c,e.position.z),this.tmpLockedDir.subVectors(t,this.tmpMuzzle).normalize(),this.tmpMuzzle.addScaledVector(this.tmpLockedDir,.45),s.spawnDart(this.tmpMuzzle,this.tmpLockedDir,24.5,e.attackDamage,!1,!1),r.spawnInkBurst(this.tmpMuzzle,this.tmpLockedDir,"red",4,4);return}if(l.id==="sniper"){e.getHeadWorldPos(this.tmpMuzzle),this.tmpMuzzle.y-=.2*l.scale,this.tmpLockedDir.subVectors(e.aimLockPoint,this.tmpMuzzle).normalize(),this.tmpMuzzle.addScaledVector(this.tmpLockedDir,.55),s.spawnDart(this.tmpMuzzle,this.tmpLockedDir,62,e.attackDamage,!1,!1),r.spawnInkBurst(this.tmpMuzzle,this.tmpLockedDir,"red",7,7);return}if(l.id==="boss"){if(e.bossSlamTelegraph){const u=Math.hypot(this.tmpDirToPlayer.x,this.tmpDirToPlayer.z),d=u>.01?1/u:0;e.velocity.x=this.tmpDirToPlayer.x*d*16.5,e.velocity.z=this.tmpDirToPlayer.z*d*16.5,e.velocity.y=11.4,e.grounded=!1,e.pendingBossSlam=!0,r.spawnInkBurst(e.position,this.tmpUpAxis,"red",14,9);return}this.tmpMuzzle.copy(i).addScaledVector(this.tmpUpAxis,.8),this.tmpLockedDir.subVectors(t,this.tmpMuzzle).normalize();const c=n?[-.22,-.11,0,.11,.22]:[-.14,0,.14];for(const u of c)this.tmpSpreadDir.copy(this.tmpLockedDir).applyAxisAngle(this.tmpUpAxis,u),s.spawnDart(this.tmpMuzzle,this.tmpSpreadDir,n?30:27,e.attackDamage,!1,!1);i.distanceTo(t)<=4.5&&o(e,e.attackDamage,this.tmpDirToPlayer.clone())}}integrateEnemyPhysics(e,t,i,n,s){const r=e.grounded;e.archetype.hoverHeight===0&&!e.grounded&&(e.velocity.y-=26*s);const o=t.movePlayer(e.position,e.velocity,e.archetype.radius,e.archetype.height,.55,s);if(e.grounded=o.grounded,e.wallBlocked=o.wallNormal!==null,!r&&e.grounded&&e.pendingBossSlam&&(e.pendingBossSlam=!1,n(e)),Math.abs(e.position.y-i.y)<1.9){const c=e.position.x-i.x,u=e.position.z-i.z,d=Math.hypot(c,u),h=e.archetype.radius+1;if(d>.001&&d<h){const f=h-d;e.position.x+=c/d*f,e.position.z+=u/d*f}}e.archetype.hoverHeight===0&&t.pushOutOfSolids(e.position,e.archetype.radius,e.archetype.height);const l=t.getGroundHeightUnder(e.position.x,e.position.z,e.position.y+.3);e.updateVisuals(s,l)}}class bm{enemies=[];healthDrops=[];ai=new ym;scene;particles;projectiles;explosions;damageSystem;audio;tmpPlayerCenter=new E;tmpBodyCenter=new E;tmpHitDir=new E;tmpAimDir=new E;tmpPrevPos=new E;tmpSeg=new E;tmpClosest=new E;tmpUp=new E(0,1,0);dropGeo=new ot(.55,.55,.55);dropMat=ti({baseColor:Z.pickupGreen,inkColor:Z.inkBlue,worldSpaceHatch:!1});constructor(e,t,i,n,s,r){this.scene=e,this.particles=t,this.projectiles=i,this.explosions=n,this.damageSystem=s,this.audio=r}spawnEnemy(e,t,i=1,n=1,s=1){const r=new Sm(e,i,n,s);return r.position.copy(t),r.archetype.hoverHeight>0&&(r.position.y+=r.archetype.hoverHeight),r.attachSniperLaserToScene(this.scene),this.scene.add(r.root),this.enemies.push(r),this.particles.spawnSmokePuff(r.position,!0,3,1.3),r}getActiveCount(){return this.enemies.length}getBossStatus(){for(const e of this.enemies)if(e.alive&&e.archetype.id==="boss")return{name:Tl.boss.label,hp:e.hp,maxHp:e.maxHp};return null}setXrayActive(e){for(let t=0;t<this.enemies.length;t++)this.enemies[t].setXrayVisible(e)}clear(){for(const e of this.enemies)e.detachSniperLaser(this.scene),this.scene.remove(e.root);this.enemies.length=0;for(const e of this.healthDrops)this.scene.remove(e.mesh);this.healthDrops.length=0}update(e,t,i,n,s,r){for(let l=this.enemies.length-1;l>=0;l--){const c=this.enemies[l];if(!c.alive){this.handleEnemyDeathVisuals(c,i),c.detachSniperLaser(this.scene),this.scene.remove(c.root),this.enemies.splice(l,1);continue}this.ai.updateEnemy(c,this.enemies,e,i,n,this.projectiles,this.particles,this.audio,(u,d,h)=>{this.handleIncomingPlayerHit(u,d,h,e,t,r)},u=>{this.handleBossSlam(u,e,t,r)},s)}const o=this.tmpPlayerCenter.set(e.position.x,e.position.y+1,e.position.z);for(const l of this.projectiles.projectiles)if(l.active)if(l.fromPlayer){for(const c of this.enemies)if(c.alive&&c.getBodyCenterWorldPos(this.tmpBodyCenter).distanceTo(l.pos)<=c.archetype.radius+.65){this.damageSystem.applyDamageToEnemy(c,e,{damage:l.damage,isCrit:!0,isMelee:!1,isParryReflect:l.isParried,knockbackDir:l.vel.clone().normalize(),knockbackForce:14,hitPoint:l.pos.clone(),hitNormal:l.vel.clone().normalize().negate()}),l.active=!1,l.mesh.visible=!1;break}}else{this.tmpPrevPos.copy(l.pos).addScaledVector(l.vel,-s),this.tmpSeg.subVectors(l.pos,this.tmpPrevPos);const c=this.tmpSeg.lengthSq();let u=0;c>1e-6&&(u=this.tmpClosest.subVectors(o,this.tmpPrevPos).dot(this.tmpSeg)/c,u=Math.max(0,Math.min(1,u))),this.tmpClosest.copy(this.tmpPrevPos).addScaledVector(this.tmpSeg,u),this.tmpClosest.distanceToSquared(o)<=.74*.74&&(this.tmpHitDir.copy(l.vel).normalize(),l.active=!1,l.mesh.visible=!1,this.handleIncomingPlayerHit(null,l.damage,this.tmpHitDir,e,t,r))}for(const l of n.pickupPads)if(l.active&&l.position.distanceTo(o)<=2.15){const c=e.health.heal($e.healPadAmount);t.refillAllAmmo($e.ammoPickupRefillRatio),l.active=!1,l.cooldown=16,l.mesh&&(l.mesh.visible=!1),this.audio.playPickup(),this.particles.spawnInkBurst(l.position,this.tmpUp,c>0?"green":"blue",10,6)}for(let l=this.healthDrops.length-1;l>=0;l--){const c=this.healthDrops[l];if(c.age+=s,c.mesh.rotation.y+=s*2.4,c.mesh.position.y=c.pos.y+.5+Math.sin(c.age*4)*.14,c.pos.distanceTo(e.position)<=2.35){e.health.heal($e.healPickupAmount),t.refillAllAmmo(.2),this.audio.playPickup(),this.particles.spawnInkBurst(c.mesh.position,new E(0,1,0),"green",9,5.5),this.scene.remove(c.mesh),this.healthDrops.splice(l,1);continue}c.age>16&&(this.scene.remove(c.mesh),this.healthDrops.splice(l,1))}}handleBossSlam(e,t,i,n){this.explosions.trigger(e.position,6.5),this.audio.playBossSlam(),t.cameraController.shake.addTrauma(.36);const r=t.position.x-e.position.x,o=t.position.z-e.position.z,l=Math.hypot(r,o),c=t.position.y-e.position.y;if(l<=6.5&&c<1.35&&c>-1.5){const u=Math.max(.01,l);this.tmpHitDir.set(r/u,0,o/u);const d=Math.max(1,Math.round(22*e.damageScale));this.handleIncomingPlayerHit(e,d,this.tmpHitDir,t,i,n),t.velocity.y=Math.max(t.velocity.y,7.5)}}handleIncomingPlayerHit(e,t,i,n,s,r){const o=s.katanaWeapon;if(s.activeId==="katana"&&o.isBlocking&&(n.cameraController.getAimDirection(this.tmpAimDir),-i.dot(this.tmpAimDir)>=ii.parryConeMinDot)){if(o.isInParryWindow(r)){o.triggerParryReward(),e&&(e.state="stunned",e.stateTimer=ii.parryStunSec,e.velocity.addScaledVector(i,-10));return}const c=Math.max(1,Math.round(t*ii.blockDamageFactor));n.health.takeDamage(c,-i.x,-i.z),this.audio.playKatanaHit();return}n.health.takeDamage(t,-i.x,-i.z),n.cameraController.shake.addTrauma(.32),this.audio.playPlayerHurt()}handleEnemyDeathVisuals(e,t){this.audio.playEnemyDeath();const i=e.getBodyCenterWorldPos(),n=e.archetype.scale;this.particles.spawnInkBurst(i,new E(0,1,0),"red",Math.round(18*n),10),this.particles.spawnInkBurst(i,new E(0,1,0),"blue",6,7),this.particles.spawnSmokePuff(i,!0,3,1.5*n);const s=t.getGroundHeightUnder(e.position.x,e.position.z,e.position.y+.5);if(this.particles.spawnInkDecal(new E(e.position.x,s,e.position.z),new E(0,1,0),"red",1.6*n),Math.random()<e.archetype.dropHealChance){const r=new rt,o=new Ge(this.dropGeo,this.dropMat);r.add(o),r.add(Ws(this.dropGeo,Z.inkBlue));const l=new E(e.position.x,s,e.position.z);r.position.set(l.x,l.y+.5,l.z),this.scene.add(r),this.healthDrops.push({pos:l,age:0,mesh:r})}}}class wm{trauma=0;pitchOffset=0;yawOffset=0;rollOffset=0;addTrauma(e){this.trauma=Math.min(1,this.trauma+e)}update(e,t,i){if(this.trauma=Math.max(0,this.trauma-e*2.6),!t||this.trauma<=.001){this.pitchOffset=0,this.yawOffset=0,this.rollOffset=0;return}const n=this.trauma*this.trauma;this.pitchOffset=Math.sin(i*47)*.022*n,this.yawOffset=Math.cos(i*53)*.018*n,this.rollOffset=Math.sin(i*39)*.032*n}reset(){this.trauma=0,this.pitchOffset=0,this.yawOffset=0,this.rollOffset=0}}class Em{camera;yaw=0;pitch=0;shake=new wm;settings;currentEyeHeight=se.eyeOffsetStanding;bobPhase=0;currentRoll=0;currentFov=se.baseFov;recoilPitch=0;recoilYaw=0;landDip=0;tmpEuler=new li(0,0,0,"YXZ");constructor(e){this.settings=e,this.camera=new qt(e.data.fov,window.innerWidth/window.innerHeight,.08,260),this.currentFov=e.data.fov}reset(e=0,t=0){this.yaw=e,this.pitch=t,this.currentEyeHeight=se.eyeOffsetStanding,this.bobPhase=0,this.currentRoll=0,this.recoilPitch=0,this.recoilYaw=0,this.landDip=0,this.currentFov=this.settings.data.fov,this.shake.reset()}applyLook(e,t,i){const n=.0021*this.settings.data.mouseSensitivity*(i?.38:1);this.yaw-=e*n,this.pitch-=t*n;const s=Math.PI*.49;this.pitch=Math.max(-s,Math.min(s,this.pitch))}addRecoil(e,t){this.recoilPitch+=e,this.recoilYaw+=t*(Math.random()-.5)*2}addLandingImpulse(e){const t=Math.min(.24,e*.014);this.landDip=Math.max(this.landDip,t),e>13&&this.shake.addTrauma(Math.min(.32,(e-12)*.025))}update(e,t,i,n,s,r,o,l,c,u,d,h,f,v){this.shake.update(f,this.settings.data.cameraShake,v);const g=Math.min(1,f*14);this.recoilPitch=qe.lerp(this.recoilPitch,0,g),this.recoilYaw=qe.lerp(this.recoilYaw,0,g),this.landDip=Math.max(0,this.landDip-f*1.15);const m=n||s?se.eyeOffsetCrouch:se.eyeOffsetStanding;this.currentEyeHeight=qe.lerp(this.currentEyeHeight,m,Math.min(1,f*15));const p=Math.hypot(t.x,t.z);let x=0,M=0;if(i&&!n&&p>1.2){const U=r?se.sprintBobFreq:se.walkBobFreq;this.bobPhase+=f*U;const N=se.bobAmount*Math.min(1,p/se.sprintSpeed);x=Math.sin(this.bobPhase*2)*N,M=Math.cos(this.bobPhase)*N*.55}let S=-h*(r?se.sprintRollRad:se.sprintRollRad*.5);if(n&&(S+=se.slideCameraRollRad),l&&o){const U=Math.cos(this.yaw),N=-Math.sin(this.yaw),B=o.x*U+o.z*N;S=-Math.sign(B)*se.wallRunRollRad}this.currentRoll=qe.lerp(this.currentRoll,S,Math.min(1,f*11));const C=this.settings.data.fov;let A=C;if(d)A=se.sniperFov;else if(u)A=C*se.adsFovMultiplier;else{const U=Math.max(0,Math.min(1,(p-se.speedFovStart)/(se.speedFovMax-se.speedFovStart)));A=C+U*se.maxSpeedFovBonus+(c?3.5:0)}this.currentFov=qe.lerp(this.currentFov,A,Math.min(1,f*(d?18:10))),Math.abs(this.camera.fov-this.currentFov)>.05&&(this.camera.fov=this.currentFov,this.camera.updateProjectionMatrix());const T=Math.cos(this.yaw),P=-Math.sin(this.yaw);this.camera.position.set(e.x+T*M,e.y+this.currentEyeHeight+x-this.landDip,e.z+P*M);const b=Math.max(-Math.PI*.495,Math.min(Math.PI*.495,this.pitch+this.recoilPitch+this.shake.pitchOffset)),_=this.yaw+this.recoilYaw+this.shake.yawOffset,D=this.currentRoll+this.shake.rollOffset;this.tmpEuler.set(b,_,D,"YXZ"),this.camera.quaternion.setFromEuler(this.tmpEuler)}getForwardXZ(e){return e.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw)).normalize()}getRightXZ(e){return e.set(Math.cos(this.yaw),0,-Math.sin(this.yaw)).normalize()}getAimDirection(e){return e.set(0,0,-1).applyQuaternion(this.camera.quaternion).normalize()}resize(){this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix()}}class Tm{hp=$e.playerStartingHp;maxHp=$e.playerMaxHp;damageResistance=0;dead=!1;godMode=!1;totalDamageTaken=0;totalHealed=0;events;constructor(e){this.events=e}reset(){this.maxHp=$e.playerMaxHp,this.hp=$e.playerStartingHp,this.damageResistance=0,this.dead=!1,this.totalDamageTaken=0,this.totalHealed=0}applyMaxHpUpdate(e,t=0){if(this.maxHp=Math.max(1,Math.round(e)),t>0&&!this.dead){const i=this.hp;this.hp=Math.min(this.maxHp,this.hp+t);const n=this.hp-i;n>0&&(this.totalHealed+=n,this.events.emit("player:healed",{amount:n}))}else this.hp>this.maxHp&&(this.hp=this.maxHp)}takeDamage(e,t,i){if(this.dead||this.godMode||e<=0)return!1;const n=Math.max(0,Math.min(ai.maxDamageResistance,this.damageResistance)),s=Math.max(1,Math.round(e*(1-n)));return this.hp=Math.max(0,this.hp-s),this.totalDamageTaken+=s,this.events.emit("player:damaged",{amount:s,sourceDirX:t,sourceDirZ:i}),this.hp<=0?(this.dead=!0,this.events.emit("player:died",{}),!0):!1}heal(e){if(this.dead||e<=0)return 0;const t=this.hp;this.hp=Math.min(this.maxHp,this.hp+Math.round(e));const i=this.hp-t;return i>0&&(this.totalHealed+=i,this.events.emit("player:healed",{amount:i})),i}}class Am{coyoteTimer=0;jumpBufferTimer=0;doubleJumpAvailable=!0;reset(){this.coyoteTimer=0,this.jumpBufferTimer=0,this.doubleJumpAvailable=!0}updateTimers(e,t,i){e?(this.coyoteTimer=se.coyoteTimeSec,this.doubleJumpAvailable=!0):this.coyoteTimer=Math.max(0,this.coyoteTimer-i),t?this.jumpBufferTimer=se.jumpBufferSec:this.jumpBufferTimer=Math.max(0,this.jumpBufferTimer-i)}applyAirControl(e,t,i){if(t.lengthSq()<1e-4)return;const n=se.maxAirWishSpeed,s=e.x*t.x+e.z*t.z,r=n-s;if(r<=0)return;const o=Math.min(se.airAcceleration*n*i,r);e.x+=o*t.x,e.z+=o*t.z}tryConsumeGroundJump(e,t){return this.jumpBufferTimer<=0||this.coyoteTimer<=0?!1:(this.jumpBufferTimer=0,this.coyoteTimer=0,e.y=se.jumpVelocity+(t?se.slideJumpUpBoost:0),t&&(e.x*=se.slideJumpHorizontalKeep,e.z*=se.slideJumpHorizontalKeep),!0)}tryConsumeDoubleJump(e,t){if(this.jumpBufferTimer<=0||!this.doubleJumpAvailable)return!1;if(this.jumpBufferTimer=0,this.doubleJumpAvailable=!1,e.y=Math.max(e.y*.25,0)+se.doubleJumpVelocity,t.lengthSq()>.001){const i=Math.hypot(e.x,e.z),n=Math.max(i,se.walkSpeed*.92);e.x=qe.lerp(e.x,t.x*n,.55),e.z=qe.lerp(e.z,t.z*n,.55)}return!0}}class Rm{maxStamina=se.dashMaxCharges;stamina=se.dashMaxCharges;cooldownTimer=0;get available(){return this.stamina>=1&&this.cooldownTimer<=0}reset(){this.stamina=this.maxStamina,this.cooldownTimer=0}update(e){this.cooldownTimer=Math.max(0,this.cooldownTimer-e),this.stamina<this.maxStamina&&(this.stamina=Math.min(this.maxStamina,this.stamina+e/se.dashRegenPerChargeSec))}tryAirDash(e,t,i,n){if(n||this.stamina<1||this.cooldownTimer>0)return!1;const s=t.lengthSq()>.01?t:i,r=Math.hypot(e.x,e.z),o=Math.max(se.airDashSpeed,r*.96);return e.x=s.x*o,e.z=s.z*o,e.y=Math.max(e.y*se.airDashVerticalKeep,0)+se.airDashUpKick,this.stamina=Math.max(0,this.stamina-1),this.cooldownTimer=se.airDashCooldown,!0}}class Cm{active=!1;cooldownTimer=0;hasCandidate=!1;candidateIsAirborne=!1;anchorPoint=new E;cooldownMultiplier=1;releaseMultiplier=1;ropeLength=0;dynamicTarget=null;dynamicOffset=new E;waveTimer=0;ropeLine;ropePositions;ropeSegments=14;anchorMarker;tmpToAnchor=new E;tmpOrigin=new E;tmpRight=new E;constructor(e){this.ropePositions=new Float32Array((this.ropeSegments+1)*3);const t=new Ve;t.setAttribute("position",new Lt(this.ropePositions,3)),this.ropeLine=new qn(t,new ct({color:Z.inkBlue,linewidth:2})),this.ropeLine.frustumCulled=!1,this.ropeLine.visible=!1,e.add(this.ropeLine),this.anchorMarker=new Ge(new Pn(.24,0),new dt({color:Z.inkRed,wireframe:!0})),this.anchorMarker.visible=!1,e.add(this.anchorMarker)}reset(){this.active=!1,this.cooldownTimer=0,this.hasCandidate=!1,this.dynamicTarget=null,this.ropeLine.visible=!1,this.anchorMarker.visible=!1}getChargeRatio(){if(this.cooldownTimer<=0)return 1;const e=Math.max(.2,se.grappleCooldown*this.cooldownMultiplier);return 1-Math.min(1,this.cooldownTimer/e)}updateCandidate(e,t,i){if(this.active){this.hasCandidate=!1;return}const n=i.raycastGrapple(e,t,se.grappleMaxRange,se.grappleSnapRadius);this.hasCandidate=n!==null,this.candidateIsAirborne=!!n?.dynamicTarget}tryAttach(e,t,i){if(this.active||this.cooldownTimer>0)return{attached:!1,isAirborneTarget:!1};const n=i.raycastGrapple(e,t,se.grappleMaxRange,se.grappleSnapRadius);return n?(this.active=!0,this.waveTimer=.45,this.anchorPoint.copy(n.point),this.dynamicTarget=n.dynamicTarget??null,this.dynamicTarget&&this.dynamicOffset.subVectors(n.point,this.dynamicTarget.position),this.ropeLength=Math.max(3.5,e.distanceTo(this.anchorPoint)*.94),this.ropeLine.visible=!0,this.anchorMarker.visible=!0,{attached:!0,isAirborneTarget:!!this.dynamicTarget}):{attached:!1,isAirborneTarget:!1}}release(e){this.active&&(this.active=!1,this.dynamicTarget=null,this.cooldownTimer=se.grappleCooldown*this.cooldownMultiplier,this.ropeLine.visible=!1,this.anchorMarker.visible=!1,e.multiplyScalar(se.grappleMinReleaseBoost*this.releaseMultiplier))}update(e,t,i,n,s){if(this.cooldownTimer=Math.max(0,this.cooldownTimer-s),!this.active)return{released:!1};if(!n)return this.release(t),{released:!0};this.dynamicTarget&&this.anchorPoint.copy(this.dynamicTarget.position).add(this.dynamicOffset),this.tmpToAnchor.subVectors(this.anchorPoint,e);const r=this.tmpToAnchor.length();if(r<se.grappleAutoDetachDist)return this.release(t),{released:!0};const o=this.tmpToAnchor.divideScalar(r),l=qe.lerp(se.grappleMinPullAccel,se.grapplePullAccel,Math.min(1,r/28));if(t.addScaledVector(o,l*s),t.y+=5.5*s,this.ropeLength=Math.max(3,this.ropeLength-4.2*s),r>this.ropeLength){const u=t.dot(o);u<0&&t.addScaledVector(o,-u)}const c=t.length();return c>se.grappleMaxSpeed&&t.multiplyScalar(se.grappleMaxSpeed/c),this.waveTimer=Math.max(0,this.waveTimer-s),this.updateRopeVisual(i),{released:!1}}updateRopeVisual(e){this.tmpRight.set(1,0,0).applyQuaternion(e.quaternion);const t=new E(0,1,0).applyQuaternion(e.quaternion),i=new E(0,0,-1).applyQuaternion(e.quaternion);this.tmpOrigin.copy(e.position).addScaledVector(this.tmpRight,-.34).addScaledVector(t,-.24).addScaledVector(i,.35);const n=this.waveTimer/.45*.35+.035,s=performance.now()*.018;for(let r=0;r<=this.ropeSegments;r++){const o=r/this.ropeSegments,l=qe.lerp(this.tmpOrigin.x,this.anchorPoint.x,o),c=qe.lerp(this.tmpOrigin.y,this.anchorPoint.y,o),u=qe.lerp(this.tmpOrigin.z,this.anchorPoint.z,o),d=Math.sin(o*Math.PI),h=Math.sin(o*14-s)*n*d,f=-d*.14,v=r*3;this.ropePositions[v]=l+this.tmpRight.x*h,this.ropePositions[v+1]=c+f+t.y*h*.5,this.ropePositions[v+2]=u+this.tmpRight.z*h}this.ropeLine.geometry.attributes.position.needsUpdate=!0,this.anchorMarker.position.copy(this.anchorPoint),this.anchorMarker.rotation.y+=.12}}function Pm(a,e,t,i){const n=Math.hypot(a.x,a.z);if(n>1e-4){const r=Math.max(n,se.groundStopSpeed)*se.groundFriction*i,l=Math.max(0,n-r)/n;a.x*=l,a.z*=l}if(e.lengthSq()>1e-4&&t>0){const s=a.x*e.x+a.z*e.z,r=t-s;if(r>0){const o=Math.min(se.groundAcceleration*t*i,r);a.x+=o*e.x,a.z+=o*e.z}}}class Dm{isSliding=!1;isCrouching=!1;boostCooldown=0;slideQueued=!1;reset(){this.isSliding=!1,this.isCrouching=!1,this.boostCooldown=0,this.slideQueued=!1}update(e,t,i,n,s,r,o,l,c){this.boostCooldown=Math.max(0,this.boostCooldown-c);let u=!1;!r&&s&&(this.slideQueued=!0),n||(this.slideQueued=!1);const d=Math.hypot(t.x,t.z);if(r&&(n||this.slideQueued))if(this.slideQueued=!1,!this.isSliding&&d>=se.slideMinEntrySpeed){if(this.isSliding=!0,this.isCrouching=!0,u=!0,this.boostCooldown<=0){const h=d>.1?t.x/d:i.x,f=d>.1?t.z/d:i.z;t.x+=h*se.slideInitialBoost,t.z+=f*se.slideInitialBoost,this.boostCooldown=.65}}else this.isSliding||(this.isCrouching=!0);else n?!r&&this.isSliding&&(this.isSliding=!1):(this.isSliding||this.isCrouching)&&l.canStandUp(e,se.playerRadius,se.standingHeight)&&(this.isSliding=!1,this.isCrouching=!1);if(this.isSliding&&r){const h=Math.hypot(t.x,t.z);if(h>.01){const f=h*se.slideFriction*c,g=Math.max(0,h-f)/h;t.x*=g,t.z*=g}i.lengthSq()>.001&&(t.x+=i.x*se.slideSteerAccel*c,t.z+=i.z*se.slideSteerAccel*c),o.slopeSteepness>.05&&t.x*o.slopeDir.x+t.z*o.slopeDir.z>0&&(t.x+=o.slopeDir.x*se.slideDownhillAccel*o.slopeSteepness*c,t.z+=o.slopeDir.z*se.slideDownhillAccel*o.slopeSteepness*c),Math.hypot(t.x,t.z)<se.slideMinSpeed&&(this.isSliding=!1,this.isCrouching=!0)}return{startedSlide:u}}cancelForJump(){this.isSliding=!1,this.isCrouching=!1,this.slideQueued=!1}}class Lm{isWallRunning=!1;currentWallNormal=null;graceTimer=0;graceNormal=new E;lastJumpedNormal=new E;sameWallCount=0;wallRunTimer=0;reset(){this.isWallRunning=!1,this.currentWallNormal=null,this.graceTimer=0,this.lastJumpedNormal.set(0,0,0),this.sameWallCount=0,this.wallRunTimer=0}update(e,t,i,n,s,r){if(n){this.isWallRunning=!1,this.currentWallNormal=null,this.graceTimer=0,this.lastJumpedNormal.set(0,0,0),this.sameWallCount=0,this.wallRunTimer=0;return}const o=s.getGroundHeightUnder(e.x,e.z,e.y+.2),c=e.y-o>=se.wallMinHeightAboveGround?s.detectWall(e,se.standingHeight,se.wallDetectDistance):null;if(c){this.currentWallNormal=c,this.graceNormal.copy(c),this.graceTimer=se.wallGraceSec;const u=Math.hypot(t.x,t.z),d=i.lengthSq()>.01;u>=se.wallRunMinSpeed&&d&&this.wallRunTimer<se.wallRunMaxDuration&&t.y>-7.5?(this.isWallRunning=!0,this.wallRunTimer+=r,t.y<-1.8&&(t.y=qe.lerp(t.y,-1.2,Math.min(1,r*10)))):this.isWallRunning=!1}else this.isWallRunning=!1,this.currentWallNormal=null,this.graceTimer=Math.max(0,this.graceTimer-r)}tryWallJump(e,t){if(this.graceTimer<=0)return!1;const i=this.graceNormal;i.dot(this.lastJumpedNormal)>.85?this.sameWallCount+=1:this.sameWallCount=0,this.lastJumpedNormal.copy(i);const s=Math.pow(se.sameWallDamping,this.sameWallCount);return e.y=se.wallJumpUpVelocity*s,e.x+=i.x*se.wallJumpOutVelocity*s,e.z+=i.z*se.wallJumpOutVelocity*s,t.lengthSq()>.01&&(e.x+=t.x*se.wallJumpForwardBoost,e.z+=t.z*se.wallJumpForwardBoost),this.graceTimer=0,this.isWallRunning=!1,this.wallRunTimer=0,!0}}class Im{air=new Am;slide=new Dm;wall=new Lm;dash=new Rm;grapple;grounded=!0;stateLabel="IDLE";events;particles;tmpForward=new E;tmpRight=new E;tmpWish=new E;tmpEye=new E;tmpAim=new E;tmpCenter=new E;constructor(e,t,i){this.events=t,this.particles=i,this.grapple=new Cm(e)}reset(){this.air.reset(),this.slide.reset(),this.wall.reset(),this.dash.reset(),this.grapple.reset(),this.grounded=!0,this.stateLabel="IDLE"}update(e,t,i,n,s,r,o){const l=n.getMoveAxes();i.getForwardXZ(this.tmpForward),i.getRightXZ(this.tmpRight),this.tmpWish.set(0,0,0).addScaledVector(this.tmpForward,l.forward).addScaledVector(this.tmpRight,l.right),this.tmpWish.lengthSq()>1e-4&&this.tmpWish.normalize();const c=n.isSprintHeld()&&l.forward>-.2&&!r,u=n.wasJumpPressed(),d=n.isSlideHeld(),h=n.wasSlidePressed(),f=n.wasDashPressed(),v=n.wasGrapplePressed(),g=n.isGrappleHeld(),m=this.slide.isSliding||this.slide.isCrouching?se.eyeOffsetCrouch:se.eyeOffsetStanding;if(this.tmpEye.set(e.x,e.y+m,e.z),i.getAimDirection(this.tmpAim),this.grapple.updateCandidate(this.tmpEye,this.tmpAim,s),v){const P=this.grapple.tryAttach(this.tmpEye,this.tmpAim,s);P.attached&&(this.slide.cancelForJump(),this.events.emit("player:grappleAttach",{isAirborneTarget:P.isAirborneTarget}),this.particles.spawnInkBurst(this.grapple.anchorPoint,null,"blue",10,8.5))}const p=this.grounded,x=t.y;if(this.tmpCenter.set(e.x,e.y+1,e.z),this.grapple.update(this.tmpCenter,t,i.camera,g,o).released&&this.events.emit("player:grappleRelease",{}),this.grapple.active&&(u&&(this.grapple.release(t),t.y=Math.max(t.y+4,se.jumpVelocity*.92),this.events.emit("player:grappleRelease",{}),this.events.emit("player:jump",{isDouble:!1})),this.air.applyAirControl(t,this.tmpWish,o*.65)),!this.grounded){const P=this.wall.isWallRunning?se.wallRunGravityScale:this.grapple.active?.55:1;t.y-=se.gravity*P*o}const S=this.slide.isSliding||this.slide.isCrouching?se.crouchHeight:se.standingHeight,C=s.movePlayer(e,t,se.playerRadius,S,se.stepHeight,o);if(this.grounded=C.grounded,!p&&this.grounded&&x<-4){const P=-x;i.addLandingImpulse(P),this.events.emit("player:landed",{impactSpeed:P})}if(this.air.updateTimers(this.grounded,u,o),this.wall.update(e,t,this.tmpWish,this.grounded,s,o),this.dash.update(o),this.slide.update(e,t,this.tmpWish,d,h,this.grounded,C,s,o).startedSlide&&this.events.emit("player:slideStart",{}),this.grounded&&!this.slide.isSliding){const P=this.slide.isCrouching?se.crouchSpeed:c?se.sprintSpeed:se.walkSpeed;Pm(t,this.tmpWish,P,o)}else!this.grounded&&!this.grapple.active&&this.air.applyAirControl(t,this.tmpWish,o);this.grapple.active||(this.air.tryConsumeGroundJump(t,this.slide.isSliding)?(this.grounded=!1,this.slide.cancelForJump(),this.events.emit("player:jump",{isDouble:!1})):!this.grounded&&this.air.jumpBufferTimer>0&&this.wall.tryWallJump(t,this.tmpWish)?(this.air.jumpBufferTimer=0,this.air.doubleJumpAvailable=!0,this.events.emit("player:wallJump",{}),this.particles.spawnInkBurst(new E(e.x,e.y+.9,e.z),this.wall.currentWallNormal,"blue",9,6.5)):!this.grounded&&this.air.tryConsumeDoubleJump(t,this.tmpWish)&&(this.events.emit("player:jump",{isDouble:!0}),this.particles.spawnInkBurst(new E(e.x,e.y+.15,e.z),new E(0,1,0),"blue",12,6.8))),f&&this.dash.tryAirDash(t,this.tmpWish,this.tmpForward,this.grounded)&&(this.grapple.active&&this.grapple.release(t),this.events.emit("player:dash",{}),this.particles.spawnInkBurst(new E(e.x,e.y+.9,e.z),null,"blue",12,9));const T=Math.hypot(t.x,t.z);return this.grapple.active?this.stateLabel="GRAPPLE":this.wall.isWallRunning?this.stateLabel="WALLRUN":this.slide.isSliding?this.stateLabel="SLIDE":this.grounded?c&&T>se.walkSpeed*1.15?this.stateLabel="SPRINT":T>.6?this.stateLabel="WALK":this.stateLabel="IDLE":this.stateLabel="AIR",{moveRightInput:l.right,isSprinting:c}}}class Um{position=new E(0,.2,26);velocity=new E;cameraController;movement;health;isAds=!1;isSniperAds=!1;constructor(e,t,i,n){this.cameraController=new Em(t),this.movement=new Im(e,i,n),this.health=new Tm(i)}reset(e){this.position.copy(e),this.velocity.set(0,0,0),this.cameraController.reset(0,0),this.movement.reset(),this.health.reset(),this.isAds=!1,this.isSniperAds=!1}getSpeed(){return this.velocity.length()}getHorizontalSpeed(){return Math.hypot(this.velocity.x,this.velocity.z)}isAirborne(){return!this.movement.grounded}update(e,t,i,n,s,r){this.isAds=s,this.isSniperAds=r;const o=e.consumeLookDelta(i);this.cameraController.applyLook(o.dx,o.dy,r);const{moveRightInput:l,isSprinting:c}=this.movement.update(this.position,this.velocity,this.cameraController,e,t,s||r,i);this.cameraController.update(this.position,this.velocity,this.movement.grounded,this.movement.slide.isSliding,this.movement.slide.isCrouching,c,this.movement.wall.currentWallNormal,this.movement.wall.isWallRunning,this.movement.grapple.active,s,r,l,i,n)}}class km{player;weapons;settings;adsToggled=!1;prevWeaponId="rifle";constructor(e,t,i){this.player=e,this.weapons=t,this.settings=i}reset(){this.adsToggled=!1,this.prevWeaponId=this.weapons.getActiveWeaponId()}update(e,t,i,n){const s=e.consumeWeaponSlotRequest();s!==null&&this.weapons.handleSlotInput(s),e.wasReloadPressed()&&this.weapons.tryReload();const r=this.weapons.getActiveWeaponId();r!==this.prevWeaponId&&(this.prevWeaponId=r,this.adsToggled=!1);const o=e.isSecondaryHeld(),l=e.wasSecondaryPressed(),c=r==="rifle"||r==="shotgun"||r==="sniper",u=this.weapons.isReloading();c?this.settings.data.adsMode==="toggle"&&l&&(this.adsToggled=!this.adsToggled):this.adsToggled=!1;const d=c&&!u&&(this.settings.data.adsMode==="toggle"?this.adsToggled:o),h=d&&(r==="rifle"||r==="shotgun"),f=d&&r==="sniper";this.player.update(e,t,i,n,h,f),this.weapons.update(e.isPrimaryFireHeld(),e.wasPrimaryFirePressed(),r==="katana"?o:d,l,e.wasGrenadePressed(),i,n)}}class Nm{particles=[];decals=[];group=new rt;maxParticles=240;maxDecals=70;nextDecalIdx=0;streakGeo;smokeGeo;decalGeo;blueMat;redMat;orangeMat;greenMat;smokeMat;redSmokeMat;redDecalMats;blueDecalMat;constructor(e){e.add(this.group),this.streakGeo=new Pn(.08,0),this.smokeGeo=new yi(1,1),this.decalGeo=new yi(1,1),this.blueMat=new dt({color:Z.inkBlue}),this.redMat=new dt({color:Z.inkRed}),this.orangeMat=new dt({color:Z.pencilOrange}),this.greenMat=new dt({color:Z.pickupGreen}),this.smokeMat=new dt({map:Bo("#4c6599"),transparent:!0,depthWrite:!1,side:Tt}),this.redSmokeMat=new dt({map:Bo("#c8282c"),transparent:!0,depthWrite:!1,side:Tt}),this.redDecalMats=[0,1,2].map(t=>new dt({map:Fo("#c81d25",t),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),this.blueDecalMat=new dt({map:Fo("#1f3b8c",3),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),this.initPools()}initPools(){for(let e=0;e<380;e++){const t=new Ge(this.streakGeo,this.blueMat);t.visible=!1,this.group.add(t),this.particles.push({active:!1,mesh:t,vel:new E,age:0,life:.4,gravity:12,scaleStart:1,scaleEnd:.1,isSmoke:!1})}for(let e=0;e<110;e++){const t=new Ge(this.decalGeo,this.redDecalMats[e%this.redDecalMats.length]);t.visible=!1,this.group.add(t),this.decals.push({active:!1,mesh:t,age:0,life:14})}}setQualityLimits(e,t){this.maxParticles=e,this.maxDecals=t}spawnInkBurst(e,t,i,n=10,s=7.5){const r=i==="red"?this.redMat:i==="orange"?this.orangeMat:i==="green"?this.greenMat:this.blueMat;let o=0;for(let l=0;l<this.maxParticles&&o<n;l++){const c=this.particles[l];if(c.active)continue;c.active=!0,c.isSmoke=!1,c.age=0,c.life=.24+Math.random()*.28,c.gravity=16,c.scaleStart=.75+Math.random()*.85,c.scaleEnd=.08,c.mesh.geometry=this.streakGeo,c.mesh.material=r,c.mesh.position.copy(e),c.mesh.visible=!0;const u=(Math.random()-.5)*2,d=(Math.random()-.2)*2,h=(Math.random()-.5)*2;c.vel.set(u,d,h).normalize().multiplyScalar(s*(.45+Math.random()*.8)),t&&c.vel.addScaledVector(t,s*.55),o++}}spawnSmokePuff(e,t,i=4,n=1.6){const s=t?this.redSmokeMat:this.smokeMat;let r=0;for(let o=0;o<this.maxParticles&&r<i;o++){const l=this.particles[o];l.active||(l.active=!0,l.isSmoke=!0,l.age=0,l.life=.36+Math.random()*.24,l.gravity=-1.6,l.scaleStart=n*(.6+Math.random()*.4),l.scaleEnd=n*1.45,l.mesh.geometry=this.smokeGeo,l.mesh.material=s,l.mesh.position.set(e.x+(Math.random()-.5)*.7,e.y+(Math.random()-.5)*.5,e.z+(Math.random()-.5)*.7),l.mesh.rotation.z=Math.random()*Math.PI*2,l.mesh.visible=!0,l.vel.set((Math.random()-.5)*3.2,1.4+Math.random()*2.4,(Math.random()-.5)*3.2),r++)}}spawnInkDecal(e,t,i,n=1.4){if(this.maxDecals<=0)return;const s=this.nextDecalIdx%this.maxDecals;this.nextDecalIdx++;const r=this.decals[s];r.active=!0,r.age=0,r.life=13,r.mesh.material=i==="red"?this.redDecalMats[s%this.redDecalMats.length]:this.blueDecalMat,r.mesh.position.copy(e).addScaledVector(t,.025),r.mesh.lookAt(e.x+t.x,e.y+t.y,e.z+t.z),r.mesh.rotateZ(Math.random()*Math.PI*2),r.mesh.scale.setScalar(n*(.85+Math.random()*.45)),r.mesh.visible=!0}update(e,t){for(let i=0;i<this.particles.length;i++){const n=this.particles[i];if(!n.active)continue;if(n.age+=e,n.age>=n.life){n.active=!1,n.mesh.visible=!1;continue}const s=n.age/n.life;n.vel.y-=n.gravity*e,n.mesh.position.addScaledVector(n.vel,e);const r=qe.lerp(n.scaleStart,n.scaleEnd,s);if(n.isSmoke)n.mesh.quaternion.copy(t.quaternion),n.mesh.scale.setScalar(r);else{const o=n.vel.length();n.mesh.scale.set(r*.42,r*.42,Math.max(r,o*.045)),o>.05&&n.mesh.lookAt(n.mesh.position.x+n.vel.x,n.mesh.position.y+n.vel.y,n.mesh.position.z+n.vel.z)}}for(let i=0;i<this.decals.length;i++){const n=this.decals[i];n.active&&(n.age+=e,n.age>=n.life&&(n.active=!1,n.mesh.visible=!1))}}clear(){for(const e of this.particles)e.active=!1,e.mesh.visible=!1;for(const e of this.decals)e.active=!1,e.mesh.visible=!1}}class Fm{sheetCache;cacheCtx;width=0;height=0;constructor(){this.sheetCache=document.createElement("canvas"),this.cacheCtx=this.sheetCache.getContext("2d"),this.resize()}resize(){const e=Math.min(window.devicePixelRatio||1,2);this.width=window.innerWidth,this.height=window.innerHeight,this.sheetCache.width=Math.max(1,Math.floor(this.width*e)),this.sheetCache.height=Math.max(1,Math.floor(this.height*e)),this.cacheCtx.setTransform(e,0,0,e,0,0),this.drawSheetToCache()}drawSheetToCache(){const e=this.cacheCtx,t=this.width,i=this.height;e.clearRect(0,0,t,i);const n=e.createLinearGradient(0,0,34,0);n.addColorStop(0,"rgba(128, 118, 98, 0.20)"),n.addColorStop(1,"rgba(128, 118, 98, 0)"),e.fillStyle=n,e.fillRect(0,0,34,i);const s=ws.lineSpacingPx;e.strokeStyle=Z.inkBlueSoftCss,e.lineWidth=1;for(let l=s*2;l<i;l+=s)e.beginPath(),e.moveTo(0,l+.5),e.lineTo(t,l+.5),e.stroke();const r=Math.max(ws.marginLeftMinPx,Math.min(ws.marginLeftMaxPx,t*ws.marginLeftRatio));e.strokeStyle=Z.marginRedCss,e.lineWidth=1.6,e.beginPath(),e.moveTo(r,0),e.lineTo(r,i),e.stroke(),e.lineWidth=.7,e.beginPath(),e.moveTo(r+3.5,0),e.lineTo(r+3.5,i),e.stroke(),e.fillStyle="rgba(196, 186, 168, 0.38)",e.strokeStyle="rgba(105, 118, 145, 0.28)",e.lineWidth=1;const o=[i*.18,i*.5,i*.82];for(const l of o)e.beginPath(),e.arc(16,l,8.5,0,Math.PI*2),e.fill(),e.stroke()}renderSheet(e,t,i){e.drawImage(this.sheetCache,0,0,t,i)}renderMenuDoodles(e,t,i,n){e.save(),e.strokeStyle="rgba(31, 59, 140, 0.42)",e.lineWidth=1.8,e.lineCap="round",e.lineJoin="round";const s=t-95,r=92,o=Math.sin(n*1.1)*.14;e.save(),e.translate(s,r),e.rotate(o),e.beginPath();for(let h=0;h<=10;h++){const f=h/10*Math.PI*2-Math.PI/2,v=h%2===0?22:9,g=Math.cos(f)*v,m=Math.sin(f)*v;h===0?e.moveTo(g,m):e.lineTo(g,m)}e.stroke(),e.restore();const l=120+Math.sin(n*.7)*26,c=i-105+Math.cos(n*.9)*14;e.save(),e.setLineDash([6,6]),e.beginPath(),e.moveTo(48,i-42),e.quadraticCurveTo(95,i-85,l-12,c+6),e.stroke(),e.setLineDash([]),e.translate(l,c),e.rotate(-.32+Math.cos(n*.9)*.12),e.beginPath(),e.moveTo(22,0),e.lineTo(-14,-10),e.lineTo(-8,0),e.lineTo(-14,11),e.closePath(),e.moveTo(22,0),e.lineTo(-8,0),e.stroke(),e.restore(),e.strokeStyle="rgba(214, 40, 40, 0.36)";const u=t-110,d=i-98;e.beginPath(),e.arc(u,d,18+Math.sin(n*2.2)*2,0,Math.PI*2),e.moveTo(u-26,d),e.lineTo(u+26,d),e.moveTo(u,d-26),e.lineTo(u,d+26),e.stroke(),e.restore()}}const Bm={title:"DOODLE DISTRICT",subtitle:"DON'T STOP MOVING.",play:"PLAY",resume:"RESUME",restart:"RESTART",howToPlay:"HOW TO PLAY",settings:"SETTINGS",mainMenu:"MAIN MENU",back:"BACK",resetDefaults:"RESET DEFAULTS",paused:"PAUSED",gameOver:"SKETCH ERASED",retry:"RETRY",bestScore:"BEST SCORE",highestWave:"HIGHEST WAVE",totalKills:"TOTAL KILLS",desktopHint:"Desktop keyboard + mouse recommended for fast movement.",wave:"WAVE",enemiesLeft:"ENEMIES LEFT",waveCleared:"WAVE CLEARED!",incomingWave:"DRAWING NEXT WAVE...",bossIncoming:"BOSS: THE DOODLER",score:"SCORE",kills:"KILLS",combo:"COMBO",reloading:"RELOADING...",grapple:"GRAPPLE",dash:"DASH",inkBomb:"INK BOMB",xraySpecs:"X-RAY SPECS",spaceSlash:"SPACE SLASH",spaceSlashReady:"READY",parried:"PARRY!",grappleTarget:"GRAPPLE",perkTitle:"PICK A NOTEBOOK PERK",perkHint:"Click a sticky note or press [1] [2] [3] to apply • [Tab] Keep & Resume",perkBtn:"PERKS",perkReadyBanner:"PERK READY! PRESS [TAB]",perkSkipKeep:"KEEP & RESUME [TAB]",perkDiscard:"PASS THIS PERK",perkClose:"BACK [TAB]",perkNoPoints:"NO PENDING POINTS YET — EARN +1 EVERY 2 WAVES & BOSS WAVES",perkPointsLeft:"PENDING PERKS",perkActiveList:"ACTIVE PERKS",parryLabel:"PARRY",tabPerksBtn:"PERKS",tabStatsBtn:"STATS",statsBtn:"STATS",tabSwitchHint:"Main Tab: Click or [← / →] • [Tab] Resume",subTabWeapons:"[1] WEAPONS",subTabCharacter:"[2] CHARACTER & LEVEL",subTabCombat:"[3] RUN TELEMETRY",statsSubHint:"Sub-panels: Click or press [1] [2] [3]",levelLabel:"LV.",levelUpBanner:"LEVEL UP!",statsTitle:"CHARACTER & COMBAT STATS",statsCatWeapons:"EFFECTIVE WEAPON & SPACE SLASH STATS",statsCatMobility:"LEVEL, SURVIVAL & MOBILITY",statsCatCombat:"RUN COMBAT & WAVE TELEMETRY",statsCapTag:"MAX CAP",statsEquippedTag:"EQUIPPED",statsLabels:{damage:"Effective / Mobile DMG",critMult:"Crit Multiplier",magAmmo:"Mag / Reserve",reloadTime:"Reload Time",pierce:"Pierce",slashDmg:"Slash / Range",parryStats:"Parry DMG / CD",spaceTiming:"Space Slash CD / Charge",spaceRange:"Space Range / Speed",spaceArea:"Slash Size (W × H)",levelProgress:"Level & XP Progress",levelDamageBonus:"Level Base DMG Bonus",damageResistance:"Damage Resistance (Max 55%)",critDamageBonus:"Crit DMG Bonus",hp:"HP / Max HP",moveSpeed:"Walk / Sprint",grappleRange:"Grapple Range",grappleCd:"Grapple CD / Sling",dashCharges:"Air Dash",visorBattery:"X-Ray Visor",airborneBonus:"Mobile DMG Bonus",critHeal:"Crit / Melee Heal",reloadBonus:"Reload Speed Mult",magBonus:"Mag Capacity Mult",wave:"Current Wave",waveEnemyScaling:"Enemy Wave ATK / HP / CD",score:"Run Score",combo:"Combo / Peak",totalDamage:"Total Damage Dealt",kills:"Enemies Defeated",crits:"Crit Hits (Rate)",parries:"Katana Parries",spaceSlashes:"Space Slashes (Hits)",dmgTaken:"Damage Taken",healed:"HP Restored"},controlsTitle:"NOTEBOOK FIELD MANUAL",movementTip:"Default Sprint + Slide -> Slide Jump -> Double Jump -> Wall Jump -> Grapple (buildings & paper planes!) -> 3-Charge Air Dash (Q). Hold Shift for quiet walk.",combatTip:"Hold F (up to 5s) for X-RAY SPECS! Press [Tab] anytime when Perks are ready without breaking flow! Katana: Charged RMB+LMB fires SPACE SLASH.",settingsLabels:{sensitivity:"Mouse Sensitivity",fov:"Field of View",masterVolume:"Master Volume",musicVolume:"Music Volume",sfxVolume:"Effects Volume",cameraShake:"Camera Shake",showFps:"Show FPS",quality:"Graphics Quality",controlPreset:"Grapple / ADS Preset",presetStandard:"Standard (E Grapple / RMB ADS)",presetRmbGrapple:"RMB Grapple (E ADS / Block)",shiftMode:"Sprint / Walk Order",shiftDefaultSprint:"Default Sprint (Hold Shift Walk)",shiftHoldSprint:"Default Walk (Hold Shift Sprint)",adsMode:"Gun ADS Mode",adsHold:"Hold RMB",adsToggle:"Toggle on Click",language:"Language"},controlsList:[["WASD","Move (Default Sprint)"],["Mouse","Look"],["Space","Jump / Double Jump / Wall Jump"],["Shift","Quiet Slow Walk (swappable in Settings)"],["Ctrl / C","Slide (while moving)"],["E","Grappling Hook (buildings & paper planes)"],["Q","Air Dash (3 Stamina Charges)"],["F (Hold)","X-Ray Specs (see through walls, up to 5s)"],["LMB","Fire / Katana Slash"],["RMB","ADS / Scope / Katana Block & Parry"],["Hold RMB + LMB","Katana Full-Map Space Slash (10s CD, min 5s)"],["Tab","Open Perks & Character Stats Panel"],["G","Quick Throw Ink Bomb"],["1 - 5 / Wheel","Switch Weapons"],["R","Reload"],["Esc / F3","Pause / Debug Info"]],controlsListRmb:[["WASD","Move (Default Sprint)"],["Mouse","Look"],["Space","Jump / Double Jump / Wall Jump"],["Shift","Quiet Slow Walk (swappable in Settings)"],["Ctrl / C","Slide (while moving)"],["RMB","Grappling Hook (buildings & paper planes)"],["Q","Air Dash (3 Stamina Charges)"],["F (Hold)","X-Ray Specs (see through walls, up to 5s)"],["LMB","Fire / Katana Slash"],["E","ADS / Scope / Katana Block & Parry"],["Hold E + LMB","Katana Full-Map Space Slash (10s CD, min 5s)"],["Tab","Open Perks & Character Stats Panel"],["G","Quick Throw Ink Bomb"],["1 - 5 / Wheel","Switch Weapons"],["R","Reload"],["Esc / F3","Pause / Debug Info"]]},Om={title:"DOODLE DISTRICT",subtitle:"别停下你的脚步。",play:"开始游戏",resume:"继续战斗",restart:"重新开始",howToPlay:"玩法说明",settings:"游戏设置",mainMenu:"返回主菜单",back:"返回",resetDefaults:"恢复默认",paused:"已暂停",gameOver:"画页被擦除了",retry:"立即重开",bestScore:"最高分数",highestWave:"最高波次",totalKills:"累计击败",desktopHint:"建议使用桌面端键盘与鼠标以获得完整跑酷与射击体验。",wave:"波次",enemiesLeft:"剩余涂鸦",waveCleared:"波次清空！",incomingWave:"正在绘制下一波...",bossIncoming:"首领登场: THE DOODLER",score:"分数",kills:"击杀",combo:"连击",reloading:"换弹中...",grapple:"抓钩",dash:"冲刺",inkBomb:"墨水雷",xraySpecs:"透视墨镜",spaceSlash:"空间斩",spaceSlashReady:"已就绪",parried:"精准弹反！",grappleTarget:"可抓钩",perkTitle:"笔记本强化面板",perkHint:"点击便利贴或按 [1] [2] [3] 立即强化 • 按 [Tab] 可随时关闭继续战斗",perkBtn:"强化选择",perkReadyBanner:"强化就绪！按 [Tab] 打开",perkSkipKeep:"暂不强化 · 继续战斗 [Tab]",perkDiscard:"放弃本次强化",perkClose:"返回战斗 [Tab]",perkNoPoints:"当前暂无可用强化次数（每 2 波及首领波获 +1 次）",perkPointsLeft:"可用强化次数",perkActiveList:"当前已获强化",parryLabel:"弹反",tabPerksBtn:"强化选择",tabStatsBtn:"属性数值",statsBtn:"属性数值",tabSwitchHint:"切换主面板：点击或按 [← / →] • 按 [Tab] 返回战斗",subTabWeapons:"[1] 武器数值",subTabCharacter:"[2] 角色与等级",subTabCombat:"[3] 本局战绩",statsSubHint:"子面板切换：点击或按 [1] [2] [3]",levelLabel:"LV.",levelUpBanner:"等级提升！",statsTitle:"角色属性与战绩数值",statsCatWeapons:"武器实际生效数值与空间斩范围",statsCatMobility:"角色等级、生存抗性与机动加成",statsCatCombat:"本局战斗战绩与波次敌军强度",statsCapTag:"已达上限",statsEquippedTag:"当前手持",statsLabels:{damage:"当前有效 / 腾空伤害",critMult:"暴击倍率",magAmmo:"弹匣 / 备弹",reloadTime:"实际换弹时间",pierce:"穿透数量",slashDmg:"挥砍伤害 / 距离",parryStats:"弹反伤害 / 冷却",spaceTiming:"空间斩冷却 / 蓄力",spaceRange:"空间斩射程 / 弹速",spaceArea:"剑气范围 (宽 × 高)",levelProgress:"当前等级与经验值",levelDamageBonus:"等级基础伤害加成",damageResistance:"全伤害抗性 (上限55%)",critDamageBonus:"暴击伤害倍率",hp:"当前生命 / 上限",moveSpeed:"静步 / 疾跑速度",grappleRange:"抓钩最大射程",grappleCd:"抓钩冷却 / 甩尾",dashCharges:"空中冲刺",visorBattery:"透视墨镜电量",airborneBonus:"腾空/滑铲/墙跑增伤",critHeal:"暴击/近战击杀回血",reloadBonus:"换弹速度倍率",magBonus:"弹匣容量倍率",wave:"当前波次",waveEnemyScaling:"当前波次敌军 攻 / 血 / 射速",score:"本局分数",combo:"当前 / 最高连击",totalDamage:"累计造成伤害",kills:"累计击败敌数",crits:"暴击命中（暴击率）",parries:"精准弹反次数",spaceSlashes:"空间斩次数（命中人次）",dmgTaken:"累计承受伤害",healed:"累计回复生命"},controlsTitle:"笔记本战斗手册",movementTip:"默认高速疾跑，按住 Shift 静步慢走（可在设置对调）。空中按 Q 冲刺最多连冲 3 次，体力随时间自动恢复！",combatTip:"清波攒好强化次数后不会打断战斗，想选随时按 [Tab] 即可；长按 F 戴【透视墨镜】隔墙看人；武士刀右键蓄满+左键释放穿透全图【空间斩】！",settingsLabels:{sensitivity:"鼠标灵敏度",fov:"视野范围 (FOV)",masterVolume:"主音量",musicVolume:"背景节奏音量",sfxVolume:"音效音量",cameraShake:"镜头震动",showFps:"显示 FPS",quality:"画质与排线密度",controlPreset:"抓钩 / 开镜按键方案",presetStandard:"标准方案 (E 抓钩 / 右键开镜格挡)",presetRmbGrapple:"右键抓钩流 (右键抓钩 / E 开镜格挡)",shiftMode:"疾跑 / 静步顺序",shiftDefaultSprint:"默认疾跑 (按Shift静步)",shiftHoldSprint:"默认慢走 (按Shift疾跑)",adsMode:"枪械开镜方式",adsHold:"按住右键开镜",adsToggle:"单击右键切换开镜",language:"界面语言"},controlsList:[["WASD","移动（默认疾跑）"],["鼠标","视角瞄准"],["Space","跳跃 / 二段跳 / 蹬墙跳"],["Shift","静步慢走（可在设置切换）"],["Ctrl / C","滑铲（移动中触发）"],["E","抓钩（可钩建筑或空中纸飞机）"],["Q","空中冲刺（3格体力，最多连冲3次）"],["长按 F","透视墨镜（最长5秒，隔墙透视敌军）"],["左键","开火 / 武士刀斩击"],["右键","红点瞄准 / 狙击镜 / 武士刀格挡弹反"],["按住右键蓄满+左键","武士刀「全图空间斩」（10s冷却，最低5s）"],["Tab","打开强化选择与角色数值面板"],["G","快速投掷墨水手雷"],["1 - 5 / 滚轮","切换武器"],["R","换弹"],["Esc / F3","暂停 / 调试面板"]],controlsListRmb:[["WASD","移动（默认疾跑）"],["鼠标","视角瞄准"],["Space","跳跃 / 二段跳 / 蹬墙跳"],["Shift","静步慢走（可在设置切换）"],["Ctrl / C","滑铲（移动中触发）"],["右键","抓钩（可钩建筑或空中纸飞机）"],["Q","空中冲刺（3格体力，最多连冲3次）"],["长按 F","透视墨镜（最长5秒，隔墙透视敌军）"],["左键","开火 / 武士刀斩击"],["E","红点瞄准 / 狙击镜 / 武士刀格挡弹反"],["按住E键蓄满+左键","武士刀「全图空间斩」（10s冷却，最低5s）"],["Tab","打开强化选择与角色数值面板"],["G","快速投掷墨水手雷"],["1 - 5 / 滚轮","切换武器"],["R","换弹"],["Esc / F3","暂停 / 调试面板"]]};function Dt(a){return a==="zh"?Om:Bm}class zm{element;styleFeedEl;grapplePromptEl;scopeOverlay;topTick;botTick;leftTick;rightTick;grappleLeft;grappleRight;constructor(e){this.element=document.createElement("div"),this.element.className="hud-center-crosshair",this.topTick=this.makeTick(2,9,-1,-14),this.botTick=this.makeTick(2,9,-1,5),this.leftTick=this.makeTick(9,2,-14,-1),this.rightTick=this.makeTick(9,2,5,-1);const t=document.createElement("div");t.style.cssText="position:absolute;left:-1.5px;top:-1.5px;width:3px;height:3px;background:#1f3b8c;border-radius:50%;",this.grappleLeft=document.createElement("div"),this.grappleLeft.style.cssText="position:absolute;left:-24px;top:-10px;width:6px;height:20px;border-left:2px solid #1f3b8c;border-top:2px solid #1f3b8c;border-bottom:2px solid #1f3b8c;display:none;",this.grappleRight=document.createElement("div"),this.grappleRight.style.cssText="position:absolute;left:18px;top:-10px;width:6px;height:20px;border-right:2px solid #1f3b8c;border-top:2px solid #1f3b8c;border-bottom:2px solid #1f3b8c;display:none;",this.element.append(this.topTick,this.botTick,this.leftTick,this.rightTick,t,this.grappleLeft,this.grappleRight),e.appendChild(this.element),this.grapplePromptEl=document.createElement("div"),this.grapplePromptEl.className="hud-grapple-prompt hidden",e.appendChild(this.grapplePromptEl),this.styleFeedEl=document.createElement("div"),this.styleFeedEl.className="hud-style-feed",e.appendChild(this.styleFeedEl),this.scopeOverlay=document.getElementById("sniper-scope-overlay")}makeTick(e,t,i,n){const s=document.createElement("div");return s.style.cssText=`position:absolute;width:${e}px;height:${t}px;left:${i}px;top:${n}px;background:#1f3b8c;`,s}update(e,t,i,n,s,r,o){this.scopeOverlay&&(this.scopeOverlay.classList.toggle("hidden",!n),this.scopeOverlay.setAttribute("aria-hidden",String(!n))),this.element.style.display=n?"none":"block";const l=e==="shotgun"?11:e==="katana"||i?4:6+Math.min(10,t*.35);if(this.topTick.style.top=`${-l-8}px`,this.botTick.style.top=`${l}px`,this.leftTick.style.left=`${-l-8}px`,this.rightTick.style.left=`${l}px`,this.grappleLeft.style.display=s?"block":"none",this.grappleRight.style.display=s?"block":"none",s&&!n){const c=Dt(o);this.grapplePromptEl.textContent=`[${r}] ${c.grappleTarget}`,this.grapplePromptEl.classList.remove("hidden")}else this.grapplePromptEl.classList.add("hidden")}pushStylePopup(e,t,i=!1){const n=document.createElement("div");for(n.className=`style-popup${i?" blue":""}`,n.textContent=`${e} +${t}`,this.styleFeedEl.appendChild(n);this.styleFeedEl.children.length>4;)this.styleFeedEl.firstElementChild?.remove();setTimeout(()=>n.remove(),1150)}showParryBanner(e){const t=document.createElement("div");t.className="hud-parry-banner",t.textContent=e,document.body.appendChild(t),setTimeout(()=>t.remove(),650)}clearPopups(){this.styleFeedEl.innerHTML="",this.scopeOverlay?.classList.add("hidden")}}class Hm{container;labelEl;scoreEl;comboEl;comboTextEl;comboFillEl;constructor(e){this.container=document.createElement("div"),this.container.className="hud-top-left",this.labelEl=document.createElement("div"),this.labelEl.className="hud-score-label",this.scoreEl=document.createElement("div"),this.scoreEl.className="hud-score-val",this.scoreEl.textContent="0",this.comboEl=document.createElement("div"),this.comboEl.className="hud-combo",this.comboEl.style.visibility="hidden",this.comboTextEl=document.createElement("span");const t=document.createElement("div");t.className="hud-combo-bar-wrap",this.comboFillEl=document.createElement("div"),this.comboFillEl.className="hud-combo-bar-fill",t.appendChild(this.comboFillEl),this.comboEl.append(this.comboTextEl,t),this.container.append(this.labelEl,this.scoreEl,this.comboEl),e.appendChild(this.container)}update(e,t,i,n){const s=Dt(n);this.labelEl.textContent=s.score,this.scoreEl.textContent=e.toLocaleString(),t>1?(this.comboEl.style.visibility="visible",this.comboTextEl.textContent=`${s.combo} x${t}`,this.comboFillEl.style.width=`${Math.max(0,Math.min(100,i*100))}%`):this.comboEl.style.visibility="hidden"}}class Gm{topCenter;bannerEl;bossWrap;bossNameEl;bossFillEl;topRight;waveTitleEl;enemiesLeftEl;fpsEl;grenadeBadgeEl;visorBadgeEl;visorTextEl;spaceBadgeEl;parryBadgeEl;perkBadgeEl;bannerTimer=0;lastWaveText="";lastRemText="";lastBossVisible=!1;lastBossPct="";lastGrenadeText="";lastVisorText="";lastSpaceText="";lastSpaceClass="";lastParryText="";lastParryClass="";lastPerkText="";lastPerkVisible=!1;lastFpsText="";constructor(e){this.topCenter=document.createElement("div"),this.topCenter.className="hud-top-center",this.bannerEl=document.createElement("div"),this.bannerEl.className="hud-wave-banner",this.bannerEl.style.opacity="0",this.bossWrap=document.createElement("div"),this.bossWrap.className="hud-boss-wrap hidden",this.bossNameEl=document.createElement("div"),this.bossNameEl.className="hud-boss-name";const t=document.createElement("div");t.className="hud-boss-bar",this.bossFillEl=document.createElement("div"),this.bossFillEl.className="hud-boss-fill",t.appendChild(this.bossFillEl),this.bossWrap.append(this.bossNameEl,t),this.perkBadgeEl=document.createElement("div"),this.perkBadgeEl.className="hud-perk-ready-badge hidden",this.topCenter.append(this.bannerEl,this.bossWrap,this.perkBadgeEl),e.appendChild(this.topCenter),this.topRight=document.createElement("div"),this.topRight.className="hud-top-right",this.waveTitleEl=document.createElement("div"),this.waveTitleEl.className="hud-wave-title",this.enemiesLeftEl=document.createElement("div"),this.enemiesLeftEl.className="hud-enemies-left",this.fpsEl=document.createElement("div"),this.fpsEl.className="hud-fps hidden",this.grenadeBadgeEl=document.createElement("div"),this.grenadeBadgeEl.className="hud-grenade-badge",this.visorBadgeEl=document.createElement("div"),this.visorBadgeEl.className="hud-visor-badge",this.visorBadgeEl.innerHTML=`
      <svg width="20" height="10" viewBox="0 0 24 12" aria-hidden="true">
        <rect x="1" y="2" width="9" height="8" rx="2" fill="none" stroke="currentColor" stroke-width="2"/>
        <rect x="14" y="2" width="9" height="8" rx="2" fill="none" stroke="currentColor" stroke-width="2"/>
        <line x1="10" y1="5" x2="14" y2="5" stroke="currentColor" stroke-width="2"/>
      </svg>
    `,this.visorTextEl=document.createElement("span"),this.visorBadgeEl.appendChild(this.visorTextEl),this.spaceBadgeEl=document.createElement("div"),this.spaceBadgeEl.className="hud-space-badge hidden",this.parryBadgeEl=document.createElement("div"),this.parryBadgeEl.className="hud-parry-badge hidden",this.topRight.append(this.waveTitleEl,this.enemiesLeftEl,this.grenadeBadgeEl,this.visorBadgeEl,this.spaceBadgeEl,this.parryBadgeEl,this.fpsEl),e.appendChild(this.topRight)}showBanner(e,t=2.4){this.bannerEl.textContent=e,this.bannerEl.style.opacity="1",this.bannerTimer=t}update(e,t,i,n,s,r,o,l,c,u,d,h,f,v,g,m,p,x){const M=Dt(p),S=`${M.wave} ${Math.max(1,e)}`;S!==this.lastWaveText&&(this.lastWaveText=S,this.waveTitleEl.textContent=S);const C=`${t} ${M.enemiesLeft}`;C!==this.lastRemText&&(this.lastRemText=C,this.enemiesLeftEl.textContent=C),this.bannerTimer>0&&(this.bannerTimer-=x,this.bannerTimer<=0&&(this.bannerEl.style.opacity="0"));const A=!!i;if(A!==this.lastBossVisible&&(this.lastBossVisible=A,this.bossWrap.classList.toggle("hidden",!A)),i){this.bossNameEl.textContent!==i.name&&(this.bossNameEl.textContent=i.name);const _=`${Math.max(0,i.hp/i.maxHp*100).toFixed(1)}%`;_!==this.lastBossPct&&(this.lastBossPct=_,this.bossFillEl.style.width=_)}const T=n>.05?`[G] ${M.inkBomb} ${n.toFixed(1)}s`:`[G] ${M.inkBomb} ×${s}`;T!==this.lastGrenadeText&&(this.lastGrenadeText=T,this.grenadeBadgeEl.classList.toggle("cooldown",n>.05),this.grenadeBadgeEl.textContent=T),this.visorBadgeEl.classList.toggle("active",l),this.visorBadgeEl.classList.toggle("recharging",!l&&r<o-.05);const P=`[F] ${M.xraySpecs} ${r.toFixed(1)}s`;if(P!==this.lastVisorText&&(this.lastVisorText=P,this.visorTextEl.textContent=P),c||u>.05){let _="ready",D=`${M.spaceSlash}: ${M.spaceSlashReady}`;u>.05?(_="cooldown",D=`${M.spaceSlash} ${u.toFixed(1)}s`):h?_="ready":d>.02&&(_="charging",D=`${M.spaceSlash} ${Math.round(d*100)}%`),_!==this.lastSpaceClass&&(this.lastSpaceClass=_,this.spaceBadgeEl.classList.remove("hidden","ready","charging","cooldown"),this.spaceBadgeEl.classList.add(_)),D!==this.lastSpaceText&&(this.lastSpaceText=D,this.spaceBadgeEl.textContent=D)}else this.lastSpaceClass!=="hidden"&&(this.lastSpaceClass="hidden",this.spaceBadgeEl.classList.add("hidden"));if(c||f>.05){const _=f>.05?"cooldown":"ready",D=f>.05?`[RMB] ${M.parryLabel} ${f.toFixed(1)}s`:`[RMB] ${M.parryLabel}: ${M.spaceSlashReady}`;_!==this.lastParryClass&&(this.lastParryClass=_,this.parryBadgeEl.classList.remove("hidden","ready","cooldown"),this.parryBadgeEl.classList.add(_)),D!==this.lastParryText&&(this.lastParryText=D,this.parryBadgeEl.textContent=D)}else this.lastParryClass!=="hidden"&&(this.lastParryClass="hidden",this.parryBadgeEl.classList.add("hidden"));const b=v>0;if(b!==this.lastPerkVisible&&(this.lastPerkVisible=b,this.perkBadgeEl.classList.toggle("hidden",!b)),b){const _=`✦ ${M.perkReadyBanner} (×${v})`;_!==this.lastPerkText&&(this.lastPerkText=_,this.perkBadgeEl.textContent=_)}if(this.fpsEl.classList.toggle("hidden",!g),g){const _=`${m} FPS`;_!==this.lastFpsText&&(this.lastFpsText=_,this.fpsEl.textContent=_)}}}class Vm{root;crosshair;scoreUI;waveUI;settings;grappleFillEl;grappleLabelEl;dashCellFills=[];dashCells=[];levelTagEl;xpFillEl;xpTextEl;hpFillEl;hpNumEl;hpMaxEl;ammoMainEl;ammoReserveEl;ammoReloadEl;bulletIconsEl;perksStripEl;weaponSlotEls=new Map;weaponHintEl;lastGrapplePct=-1;lastGrappleLabel="";lastLevelStr="";lastXpPct="";lastXpStr="";lastHpStr="";lastHpMaxStr="";lastHpPct="";lastHpLow=!1;lastAmmoMain="";lastAmmoReserve="";lastReloading=!1;lastActiveId="";lastHintStr="";lastSlotLang="";lastPerkSig="";constructor(e,t,i){this.root=e,this.settings=t,this.crosshair=new zm(e),this.scoreUI=new Hm(e),this.waveUI=new Gm(e);const n=document.createElement("div");n.className="hud-left-meters";const s=document.createElement("div");s.className="grapple-bar-outer",this.grappleFillEl=document.createElement("div"),this.grappleFillEl.className="grapple-bar-fill",s.appendChild(this.grappleFillEl),this.grappleLabelEl=document.createElement("div"),this.grappleLabelEl.className="meter-vertical-label";const r=document.createElement("div");r.className="dash-stamina-wrap";for(let m=0;m<3;m++){const p=document.createElement("div");p.className="dash-cell";const x=document.createElement("div");x.className="dash-cell-fill",p.appendChild(x),r.appendChild(p),this.dashCells.push(p),this.dashCellFills.push(x)}const o=document.createElement("div");o.className="dash-key-tag",o.textContent="Q",n.append(s,this.grappleLabelEl,r,o),e.appendChild(n);const l=document.createElement("div");l.className="hud-bottom-left";const c=document.createElement("div");c.className="hud-level-row",this.levelTagEl=document.createElement("div"),this.levelTagEl.className="hud-level-tag";const u=document.createElement("div");u.className="hud-xp-bar",this.xpFillEl=document.createElement("div"),this.xpFillEl.className="hud-xp-fill",u.appendChild(this.xpFillEl),this.xpTextEl=document.createElement("div"),this.xpTextEl.className="hud-xp-text",c.append(this.levelTagEl,u,this.xpTextEl);const d=document.createElement("div");d.className="hud-hp-row";const h=document.createElement("div");h.className="hud-hp-tag",h.textContent="HP";const f=document.createElement("div");f.className="hud-hp-bar",this.hpFillEl=document.createElement("div"),this.hpFillEl.className="hud-hp-fill",f.appendChild(this.hpFillEl),this.hpNumEl=document.createElement("div"),this.hpNumEl.className="hud-hp-num",this.hpMaxEl=document.createElement("div"),this.hpMaxEl.className="hud-hp-max",d.append(h,f,this.hpNumEl,this.hpMaxEl);const v=document.createElement("div");v.className="hud-ammo-row",this.ammoMainEl=document.createElement("div"),this.ammoMainEl.className="hud-ammo-main",this.ammoReserveEl=document.createElement("div"),this.ammoReserveEl.className="hud-ammo-reserve",this.ammoReloadEl=document.createElement("div"),this.ammoReloadEl.className="hud-ammo-reload hidden",v.append(this.ammoMainEl,this.ammoReserveEl,this.ammoReloadEl),this.bulletIconsEl=document.createElement("div"),this.bulletIconsEl.className="hud-bullet-icons",this.perksStripEl=document.createElement("div"),this.perksStripEl.className="hud-perks-strip",l.append(c,d,v,this.bulletIconsEl,this.perksStripEl),e.appendChild(l);const g=document.createElement("div");g.className="hud-bottom-right";for(const m of Pt){const p=document.createElement("div");p.className="weapon-slot",g.appendChild(p),this.weaponSlotEls.set(m,p)}this.weaponHintEl=document.createElement("div"),this.weaponHintEl.className="weapon-hint",g.appendChild(this.weaponHintEl),e.appendChild(g),i.on("wave:started",({wave:m,isBossWave:p})=>{const x=Dt(this.settings.data.language);this.waveUI.showBanner(p?`${x.wave} ${m} — ${x.bossIncoming}`:`${x.wave} ${m}`,2.7)}),i.on("wave:cleared",({wave:m})=>{const p=Dt(this.settings.data.language),x=m%2===0||m%5===0;this.waveUI.showBanner(x?`${p.waveCleared} · ${p.perkReadyBanner}`:p.waveCleared,x?2.8:2)}),i.on("score:style",({label:m,labelZh:p,points:x,isBlue:M})=>{const S=this.settings.data.language==="zh"?p:m;this.crosshair.pushStylePopup(S,x,M)}),i.on("weapon:parry",()=>{const m=Dt(this.settings.data.language);this.crosshair.showParryBanner(m.parried)}),i.on("score:updated",({score:m,combo:p,comboTimerRatio:x})=>{this.scoreUI.update(m,p,x,this.settings.data.language)}),i.on("player:levelUp",({level:m,hpGain:p,damageBonusPct:x})=>{const M=Dt(this.settings.data.language),S=p>0?` · +${p} HP`:"";this.waveUI.showBanner(`${M.levelUpBanner} LV.${m}${S} · +${x}% DMG`,2.6)})}setVisible(e){this.root.classList.toggle("hidden",!e),e||this.crosshair.clearPopups()}update(e,t,i,n,s,r,o,l,c,u){const d=this.settings.data.language,h=Dt(d),f=Math.round(e.movement.grapple.getChargeRatio()*100);f!==this.lastGrapplePct&&(this.lastGrapplePct=f,this.grappleFillEl.style.height=`${f}%`),h.grapple!==this.lastGrappleLabel&&(this.lastGrappleLabel=h.grapple,this.grappleLabelEl.textContent=h.grapple);const v=e.movement.dash.stamina;for(let B=0;B<this.dashCells.length;B++){const G=Math.max(0,Math.min(1,v-B));this.dashCellFills[B].style.height=`${Math.round(G*100)}%`,this.dashCells[B].classList.toggle("empty",G<1)}const g=`${h.levelLabel}${o.level}`;g!==this.lastLevelStr&&(this.lastLevelStr=g,this.levelTagEl.textContent=g);const m=`${Math.min(100,o.xp/Math.max(1,o.xpToNext)*100).toFixed(1)}%`;m!==this.lastXpPct&&(this.lastXpPct=m,this.xpFillEl.style.width=m);const p=`${o.xp}/${o.xpToNext}`;p!==this.lastXpStr&&(this.lastXpStr=p,this.xpTextEl.textContent=p);const x=Math.ceil(e.health.hp),M=`${x}`,S=`/${e.health.maxHp}`,C=`${Math.max(0,e.health.hp/e.health.maxHp*100).toFixed(1)}%`,A=x<=$e.lowHpThreshold;C!==this.lastHpPct&&(this.lastHpPct=C,this.hpFillEl.style.width=C),A!==this.lastHpLow&&(this.lastHpLow=A,this.hpFillEl.classList.toggle("low",A),this.hpNumEl.classList.toggle("low",A)),M!==this.lastHpStr&&(this.lastHpStr=M,this.hpNumEl.textContent=M),S!==this.lastHpMaxStr&&(this.lastHpMaxStr=S,this.hpMaxEl.textContent=S);const T=t.getActiveWeapon(),P=T.getEffectiveMagSize(),b=P===0?"∞":`${T.mag}`,_=P===0?"":`/ ${T.reserve}`;if(b!==this.lastAmmoMain&&(this.lastAmmoMain=b,this.ammoMainEl.textContent=b),_!==this.lastAmmoReserve&&(this.lastAmmoReserve=_,this.ammoReserveEl.textContent=_),P===0)this.bulletIconsEl.children.length>0&&(this.bulletIconsEl.innerHTML="");else{const B=Math.min(18,P),G=Math.min(B,Math.ceil(T.mag/P*B));if(this.bulletIconsEl.children.length!==B){this.bulletIconsEl.innerHTML="";for(let z=0;z<B;z++){const X=document.createElement("div");X.className="bullet-pip",this.bulletIconsEl.appendChild(X)}}for(let z=0;z<B;z++)this.bulletIconsEl.children[z].classList.toggle("empty",z>=G)}(T.isReloading!==this.lastReloading||d!==this.lastSlotLang)&&(this.lastReloading=T.isReloading,this.ammoReloadEl.textContent=h.reloading,this.ammoReloadEl.classList.toggle("hidden",!T.isReloading));const D=`${d}:${r.appliedIds.join(",")}`;if(D!==this.lastPerkSig)if(this.lastPerkSig=D,r.appliedIds.length===0)this.perksStripEl.innerHTML="";else{const B=new Map;for(const G of r.appliedIds)B.set(G,(B.get(G)??0)+1);this.perksStripEl.innerHTML=Array.from(B.entries()).map(([G,z])=>{const X=Tr.find(oe=>oe.id===G);if(!X)return"";const O=d==="zh"?X.titleZh:X.title;return`<span class="hud-perk-pill ${X.accent}">${O}${z>1?` ×${z}`:""}</span>`}).join("")}if(T.id!==this.lastActiveId||d!==this.lastSlotLang){this.lastActiveId=T.id,this.lastSlotLang=d;for(const B of Pt){const G=Zi[B],z=this.weaponSlotEls.get(B);z.textContent=`${G.slot} ${d==="zh"?G.nameZh:G.name}`,z.classList.toggle("active",B===T.id)}}let U=d==="zh"?T.def.descriptionZh:T.def.description;this.settings.data.controlPreset==="rmb_grapple"&&(U=U.replace(/RMB/g,"E").replace(/右键/g,"E键")),U!==this.lastHintStr&&(this.lastHintStr=U,this.weaponHintEl.textContent=U);const N=this.settings.data.controlPreset==="rmb_grapple"?"RMB":"E";this.crosshair.update(T.id,e.getHorizontalSpeed(),e.isAds,e.isSniperAds,e.movement.grapple.hasCandidate,N,d),this.waveUI.update(n.currentWave,n.getRemainingCount(),i.getBossStatus(),t.grenadeWeapon.quickCooldown,t.grenadeWeapon.mag+t.grenadeWeapon.reserve,s.battery,s.maxBatterySec,s.active,T.id==="katana",t.katanaWeapon.spaceSlashCooldown,t.katanaWeapon.getChargeRatio(),t.katanaWeapon.spaceSlashReady,t.katanaWeapon.parryCooldown,l,this.settings.data.showFps,c,d,u)}}class Wm{root;settings;callbacks;gameState="menu";subView="none";pendingPerkPoints=0;lastResult={wave:1,score:0,kills:0};constructor(e,t,i){this.root=e,this.settings=t,this.callbacks=i,this.render()}setPendingPerkPoints(e){this.pendingPerkPoints=Math.max(0,e),this.gameState==="paused"&&this.subView==="none"&&this.render()}setState(e,t){this.gameState=e,this.subView="none",t&&(this.lastResult=t),this.render()}isTouchDevice(){return window.matchMedia("(pointer: coarse)").matches&&window.innerWidth<900}render(){if(this.gameState==="playing"||this.gameState==="perk"){this.root.classList.add("hidden"),this.root.innerHTML="";return}this.root.classList.remove("hidden");const e=this.settings.data.language,t=Dt(e);if(this.subView==="howto"){this.renderHowToPlay(t);return}if(this.subView==="settings"){this.renderSettings(t);return}if(this.gameState==="menu"){this.root.innerHTML=`
        <div class="doodle-box menu-backdrop">
          <div class="menu-title-wrap">
            <h1 class="menu-title">${t.title}</h1>
            <svg class="menu-title-underline" viewBox="0 0 420 14" preserveAspectRatio="none">
              <path d="M4,9 Q110,2 215,8 T416,6" fill="none" stroke="#1f3b8c" stroke-width="3.5" stroke-linecap="round"/>
              <path d="M18,12 Q140,7 260,11 T402,10" fill="none" stroke="#d62828" stroke-width="1.8" stroke-linecap="round" opacity="0.72"/>
            </svg>
            <p class="menu-subtitle">${t.subtitle}</p>
          </div>
          ${this.isTouchDevice()?`<div class="mobile-notice">${t.desktopHint}</div>`:""}
          <div class="menu-actions">
            <button id="btn-play" class="sketch-btn primary">${t.play}</button>
            <button id="btn-howto" class="sketch-btn">${t.howToPlay}</button>
            <button id="btn-settings" class="sketch-btn">${t.settings}</button>
          </div>
          <div class="menu-records">
            <span>${t.bestScore}: <b>${this.settings.records.bestScore.toLocaleString()}</b></span>
            <span>${t.highestWave}: <b>${this.settings.records.highestWave}</b></span>
            <span>${t.totalKills}: <b>${this.settings.records.totalKills}</b></span>
          </div>
          <div class="menu-footer-row">
            <button id="btn-lang" class="sketch-btn" style="padding:6px 14px;font-size:13px;">
              ${e==="en"?"语言: English / 切换中文":"Language: 简体中文 / English"}
            </button>
          </div>
        </div>
      `,this.root.querySelector("#btn-play")?.addEventListener("click",()=>this.callbacks.onPlay()),this.root.querySelector("#btn-howto")?.addEventListener("click",()=>{this.subView="howto",this.render()}),this.root.querySelector("#btn-settings")?.addEventListener("click",()=>{this.subView="settings",this.render()}),this.root.querySelector("#btn-lang")?.addEventListener("click",()=>{this.settings.update({language:e==="en"?"zh":"en"}),this.render()});return}if(this.gameState==="paused"){const i=this.pendingPerkPoints>0?` (${this.pendingPerkPoints})`:"";this.root.innerHTML=`
        <div class="doodle-box menu-backdrop">
          <h2 class="menu-title" style="font-size:clamp(34px,4.5vw,52px);">${t.paused}</h2>
          <div class="menu-actions">
            <button id="btn-resume" class="sketch-btn primary">${t.resume}</button>
            <button id="btn-perks" class="sketch-btn">${t.perkBtn}${i}</button>
            <button id="btn-stats" class="sketch-btn">${t.statsBtn}</button>
            <button id="btn-howto" class="sketch-btn">${t.howToPlay}</button>
            <button id="btn-settings" class="sketch-btn">${t.settings}</button>
            <button id="btn-restart" class="sketch-btn">${t.restart}</button>
            <button id="btn-mainmenu" class="sketch-btn danger">${t.mainMenu}</button>
          </div>
        </div>
      `,this.root.querySelector("#btn-resume")?.addEventListener("click",()=>this.callbacks.onResume()),this.root.querySelector("#btn-perks")?.addEventListener("click",()=>this.callbacks.onOpenPerks()),this.root.querySelector("#btn-stats")?.addEventListener("click",()=>this.callbacks.onOpenStats()),this.root.querySelector("#btn-howto")?.addEventListener("click",()=>{this.subView="howto",this.render()}),this.root.querySelector("#btn-settings")?.addEventListener("click",()=>{this.subView="settings",this.render()}),this.root.querySelector("#btn-restart")?.addEventListener("click",()=>this.callbacks.onRestart()),this.root.querySelector("#btn-mainmenu")?.addEventListener("click",()=>this.callbacks.onMainMenu());return}this.root.innerHTML=`
      <div class="doodle-box menu-backdrop">
        <h2 class="menu-title" style="color:var(--ink-red);font-size:clamp(34px,4.5vw,54px);">${t.gameOver}</h2>
        <div class="menu-records" style="border-top:none;font-size:18px;">
          <span>${t.wave}: <b>${this.lastResult.wave}</b></span>
          <span>${t.score}: <b>${this.lastResult.score.toLocaleString()}</b></span>
          <span>${t.kills}: <b>${this.lastResult.kills}</b></span>
        </div>
        <div class="menu-records">
          <span>${t.bestScore}: <b>${this.settings.records.bestScore.toLocaleString()}</b></span>
          <span>${t.highestWave}: <b>${this.settings.records.highestWave}</b></span>
        </div>
        <div class="menu-actions">
          <button id="btn-retry" class="sketch-btn primary">${t.retry}</button>
          <button id="btn-mainmenu" class="sketch-btn">${t.mainMenu}</button>
        </div>
      </div>
    `,this.root.querySelector("#btn-retry")?.addEventListener("click",()=>this.callbacks.onRestart()),this.root.querySelector("#btn-mainmenu")?.addEventListener("click",()=>this.callbacks.onMainMenu())}renderHowToPlay(e){const i=(this.settings.data.controlPreset==="rmb_grapple"?e.controlsListRmb:e.controlsList).map(([n,s])=>{let r=s;return n==="Shift"&&(r=this.settings.data.defaultSprint?e.settingsLabels.shiftDefaultSprint:e.settingsLabels.shiftHoldSprint),`<div class="control-item"><span class="control-key">${n}</span><span>${r}</span></div>`}).join("");this.root.innerHTML=`
      <div class="doodle-box menu-backdrop">
        <h2 class="menu-title" style="font-size:clamp(26px,3.2vw,40px);">${e.controlsTitle}</h2>
        <p style="margin:0;font-family:var(--font-ui);font-size:14px;line-height:1.45;text-align:center;">
          <b>${e.movementTip}</b><br/>
          <span style="color:var(--ink-red);font-weight:700;">${e.combatTip}</span>
        </p>
        <div class="menu-scroll-inner">
          <div class="controls-list">${i}</div>
        </div>
        <button id="btn-back" class="sketch-btn">${e.back}</button>
      </div>
    `,this.root.querySelector("#btn-back")?.addEventListener("click",()=>{this.subView="none",this.render()})}renderSettings(e){const t=this.settings.data,i=e.settingsLabels;this.root.innerHTML=`
      <div class="doodle-box menu-backdrop">
        <h2 class="menu-title" style="font-size:clamp(26px,3.2vw,40px);">${e.settings}</h2>
        <div class="menu-scroll-inner">
          <div class="panel-grid">
          <div>
            <div class="setting-row">
              <label>${i.sensitivity} (${t.mouseSensitivity.toFixed(2)})</label>
              <input id="set-sens" type="range" min="0.2" max="3.0" step="0.05" value="${t.mouseSensitivity}" />
            </div>
            <div class="setting-row">
              <label>${i.fov} (${t.fov}°)</label>
              <input id="set-fov" type="range" min="75" max="110" step="1" value="${t.fov}" />
            </div>
            <div class="setting-row">
              <label>${i.masterVolume} (${Math.round(t.masterVolume*100)}%)</label>
              <input id="set-master" type="range" min="0" max="1" step="0.05" value="${t.masterVolume}" />
            </div>
            <div class="setting-row">
              <label>${i.musicVolume} (${Math.round(t.musicVolume*100)}%)</label>
              <input id="set-music" type="range" min="0" max="1" step="0.05" value="${t.musicVolume}" />
            </div>
            <div class="setting-row">
              <label>${i.sfxVolume} (${Math.round(t.sfxVolume*100)}%)</label>
              <input id="set-sfx" type="range" min="0" max="1" step="0.05" value="${t.sfxVolume}" />
            </div>
          </div>
          <div>
            <div class="setting-row">
              <label>${i.quality}</label>
              <select id="set-quality">
                <option value="LOW" ${t.quality==="LOW"?"selected":""}>LOW</option>
                <option value="MEDIUM" ${t.quality==="MEDIUM"?"selected":""}>MEDIUM</option>
                <option value="HIGH" ${t.quality==="HIGH"?"selected":""}>HIGH</option>
              </select>
            </div>
            <div class="setting-row">
              <label>${i.controlPreset}</label>
              <select id="set-preset">
                <option value="standard" ${t.controlPreset==="standard"?"selected":""}>${i.presetStandard}</option>
                <option value="rmb_grapple" ${t.controlPreset==="rmb_grapple"?"selected":""}>${i.presetRmbGrapple}</option>
              </select>
            </div>
            <div class="setting-row">
              <label>${i.cameraShake}</label>
              <button id="set-shake" class="mini-btn">${t.cameraShake?"ON":"OFF"}</button>
            </div>
            <div class="setting-row">
              <label>${i.shiftMode}</label>
              <select id="set-shiftmode">
                <option value="default_sprint" ${t.defaultSprint?"selected":""}>${i.shiftDefaultSprint}</option>
                <option value="hold_sprint" ${t.defaultSprint?"":"selected"}>${i.shiftHoldSprint}</option>
              </select>
            </div>
            <div class="setting-row">
              <label>${i.adsMode}</label>
              <select id="set-adsmode">
                <option value="hold" ${t.adsMode==="hold"?"selected":""}>${i.adsHold}</option>
                <option value="toggle" ${t.adsMode==="toggle"?"selected":""}>${i.adsToggle}</option>
              </select>
            </div>
            <div class="setting-row">
              <label>${i.showFps}</label>
              <button id="set-fps" class="mini-btn">${t.showFps?"ON":"OFF"}</button>
            </div>
            <div class="setting-row">
              <label>${i.language}</label>
              <select id="set-lang">
                <option value="en" ${t.language==="en"?"selected":""}>English</option>
                <option value="zh" ${t.language==="zh"?"selected":""}>简体中文</option>
              </select>
            </div>
          </div>
          </div>
        </div>
        <div class="menu-footer-row">
          <button id="btn-reset" class="sketch-btn danger">${e.resetDefaults}</button>
          <button id="btn-back" class="sketch-btn primary">${e.back}</button>
        </div>
      </div>
    `;const n=(s,r)=>{const o=this.root.querySelector(s);o?.addEventListener("input",()=>{this.settings.update({[r]:Number(o.value)})}),o?.addEventListener("change",()=>this.render())};n("#set-sens","mouseSensitivity"),n("#set-fov","fov"),n("#set-master","masterVolume"),n("#set-music","musicVolume"),n("#set-sfx","sfxVolume"),this.root.querySelector("#set-quality")?.addEventListener("change",s=>{this.settings.update({quality:s.target.value})}),this.root.querySelector("#set-preset")?.addEventListener("change",s=>{this.settings.update({controlPreset:s.target.value})}),this.root.querySelector("#set-lang")?.addEventListener("change",s=>{this.settings.update({language:s.target.value}),this.render()}),this.root.querySelector("#set-shake")?.addEventListener("click",()=>{this.settings.update({cameraShake:!this.settings.data.cameraShake}),this.render()}),this.root.querySelector("#set-shiftmode")?.addEventListener("change",s=>{this.settings.update({defaultSprint:s.target.value==="default_sprint"})}),this.root.querySelector("#set-adsmode")?.addEventListener("change",s=>{this.settings.update({adsMode:s.target.value})}),this.root.querySelector("#set-fps")?.addEventListener("click",()=>{this.settings.update({showFps:!this.settings.data.showFps}),this.render()}),this.root.querySelector("#btn-reset")?.addEventListener("click",()=>{this.settings.resetDefaults(),this.render()}),this.root.querySelector("#btn-back")?.addEventListener("click",()=>{this.subView="none",this.render()})}}class Xm{root;choices=[];pendingPoints=0;visible=!1;activeTab="perks";statsSubTab="weapons";lastData=null;callbacks;constructor(e,t){this.callbacks=t,this.root=document.createElement("div"),this.root.className="perk-overlay hidden",e.appendChild(this.root)}isVisible(){return this.visible}getActiveTab(){return this.activeTab}getStatsSubTab(){return this.statsSubTab}setActiveTab(e){!this.visible||!this.lastData||this.activeTab===e||(this.activeTab=e,this.renderPanel())}setStatsSubTab(e){!this.visible||!this.lastData||this.activeTab!=="stats"||this.statsSubTab===e||(this.statsSubTab=e,this.renderPanel())}toggleTab(){this.visible&&this.setActiveTab(this.activeTab==="perks"?"stats":"perks")}show(e){this.lastData=e,this.pendingPoints=Math.max(0,e.pendingPoints),this.choices=this.pendingPoints>0?e.choices:[],this.activeTab=e.initialTab,e.initialStatsSubTab&&(this.statsSubTab=e.initialStatsSubTab),this.visible=!0,this.renderPanel()}pickIndex(e){if(!this.visible||this.activeTab!=="perks"||this.pendingPoints<=0||e<0||e>=this.choices.length)return!1;const t=this.choices[e];return this.callbacks.onPick(t.id),!0}hide(){this.visible=!1,this.choices=[],this.pendingPoints=0,this.lastData=null,this.root.classList.add("hidden"),this.root.innerHTML=""}renderActivePillsHtml(e,t){if(e.length===0)return"";const i=Dt(t),n=new Map;for(const r of e)n.set(r,(n.get(r)??0)+1);const s=Array.from(n.entries()).map(([r,o])=>{const l=Tr.find(u=>u.id===r);if(!l)return"";const c=t==="zh"?l.titleZh:l.title;return`<span class="hud-perk-pill ${l.accent}">${c}${o>1?` ×${o}`:""}</span>`}).join("");return`
      <div class="perk-active-section">
        <div class="perk-active-label">${i.perkActiveList}</div>
        <div class="perk-active-pills">${s}</div>
      </div>
    `}renderPerksTab(e){const{pendingPoints:t,lastWave:i,appliedIds:n,lang:s}=e,r=Dt(s),o=t>0&&this.choices.length>0,l=t>0?`<div class="perk-points-pill">${r.perkPointsLeft}: ×${t}</div>`:"",c=o?`
        <div class="perk-cards">
          ${this.choices.map((d,h)=>{const f=s==="zh"?d.titleZh:d.title,v=s==="zh"?d.descZh:d.desc;return`
                <button class="sticky-note ${d.accent}" data-perk-idx="${h}">
                  <span class="sticky-tape" aria-hidden="true"></span>
                  <span class="sticky-key">[${h+1}]</span>
                  <span class="sticky-title">${f}</span>
                  <span class="sticky-desc">${v}</span>
                </button>
              `}).join("")}
        </div>
        <div class="perk-hint">${r.perkHint}</div>
        <div class="perk-actions">
          <button id="btn-perk-keep" class="sketch-btn primary">${r.perkSkipKeep}</button>
          <button id="btn-perk-discard" class="sketch-btn danger">${r.perkDiscard}</button>
        </div>
      `:`
        <div class="perk-empty">${r.perkNoPoints}</div>
        <div class="perk-actions">
          <button id="btn-perk-keep" class="sketch-btn primary">${r.perkClose}</button>
        </div>
      `;return`
      <div class="perk-top-bar">
        <div class="perk-header">${i>0?`${r.wave} ${i} — `:""}${r.perkTitle}</div>
        ${l}
      </div>
      ${c}
      ${this.renderActivePillsHtml(n,s)}
    `}renderWeaponsSubPanel(e){const{stats:t,lang:i}=e,n=Dt(i),s=n.statsLabels,r=t.modifiers,o=t.levelDamageMult,l=wl(r),c=ur(r),u=cm(r),d=u*2,h=gt.halfHeight*2,f=l<=gt.minCooldownSec+1e-4&&r.spaceCooldownMult<1,v=c<=gt.minChargeTimeSec+1e-4&&r.spaceChargeMult<1,g=`<span class="stat-cap-badge">${n.statsCapTag}</span>`,m=Pt.map(p=>{const x=Zi[p],M=t.weapons[p],S=i==="zh"?x.nameZh:x.name,C=t.activeWeaponId===p,A=C?`<span class="stat-equip-badge">${n.statsEquippedTag}</span>`:"";if(p==="katana"){const z=Math.max(1,Math.round(x.damage*o)),X=Math.max(1,Math.round(ii.parryReflectDamage*o)),O=Math.max(1,Math.round(gt.damage*o)),oe=x.critMultiplier*r.critDamageMult,pe=t.katanaParryCooldownRemain>.05?` (${t.katanaParryCooldownRemain.toFixed(1)}s)`:"",we=t.katanaSpaceCooldownRemain>.05?` (${t.katanaSpaceCooldownRemain.toFixed(1)}s)`:"",Fe=r.spaceWidthMult>1.01?` <span class="stat-boost">+${Math.round((r.spaceWidthMult-1)*100)}%</span>`:"";return`
          <div class="weapon-stat-card katana-wide ${C?"equipped":""}">
            <div class="weapon-stat-head">
              <span>${x.slot}. ${S}</span>
              ${A}
            </div>
            <div class="stat-rows">
              <div class="stat-row">
                <span>${s.slashDmg}</span>
                <b>${z} (×${oe.toFixed(2)}) / ${x.range}m</b>
              </div>
              <div class="stat-row">
                <span>${s.parryStats}</span>
                <b>${X} / ${ii.parryCooldownSec.toFixed(1)}s${pe}</b>
              </div>
              <div class="stat-row">
                <span>${s.spaceTiming}</span>
                <b>
                  ${O} DMG · ${l.toFixed(1)}s${we} ${f?g:""} /
                  ${c.toFixed(2)}s ${v?g:""}
                </b>
              </div>
              <div class="stat-row">
                <span>${s.spaceRange}</span>
                <b>${gt.maxRange}m / ${gt.speed}m/s</b>
              </div>
              <div class="stat-row stat-row-highlight">
                <span>${s.spaceArea}</span>
                <b>
                  ${d.toFixed(1)}m (±${u.toFixed(1)}m) × ${h.toFixed(1)}m${Fe}
                </b>
              </div>
            </div>
          </div>
        `}const T=Math.max(1,Math.round(x.damage*o)),P=x.pellets>1?`${T}×${x.pellets}`:`${T}`,b=p!=="grenade"&&r.airborneDamageMult>1.01?x.pellets>1?` <span class="stat-boost">→ ${Math.round(x.damage*r.airborneDamageMult*o)}×${x.pellets}</span>`:` <span class="stat-boost">→ ${Math.round(x.damage*r.airborneDamageMult*o)}</span>`:"",_=M.effMagCap>x.magSize?` <span class="stat-boost">(${x.magSize}→${M.effMagCap})</span>`:"",U=M.effReloadSec<x.reloadTime-.01?`${x.reloadTime.toFixed(2)}s <span class="stat-boost">→ ${M.effReloadSec.toFixed(2)}s</span>`:`${M.effReloadSec.toFixed(2)}s`,N=x.penetrationCount>=99?i==="zh"?"无限穿透":"Infinite":`${x.penetrationCount}`,B=x.critMultiplier*r.critDamageMult,G=r.critDamageMult>1.01?`×${x.critMultiplier.toFixed(2)} <span class="stat-boost">→ ×${B.toFixed(2)}</span>`:`×${x.critMultiplier.toFixed(2)}`;return`
        <div class="weapon-stat-card ${C?"equipped":""}">
          <div class="weapon-stat-head">
            <span>${x.slot}. ${S}</span>
            ${A}
          </div>
          <div class="stat-rows">
            <div class="stat-row"><span>${s.damage}</span><b>${P}${b}</b></div>
            <div class="stat-row"><span>${s.critMult}</span><b>${G}</b></div>
            <div class="stat-row"><span>${s.magAmmo}</span><b>${M.mag}/${M.effMagCap} (+${M.reserve})${_}</b></div>
            <div class="stat-row"><span>${s.reloadTime}</span><b>${U}</b></div>
            <div class="stat-row"><span>${s.pierce}</span><b>${N}</b></div>
          </div>
        </div>
      `}).join("");return`
      <section class="stats-category">
        <div class="stats-cat-title">${n.statsCatWeapons}</div>
        <div class="stats-weapon-grid">${m}</div>
      </section>
    `}renderCharacterSubPanel(e){const{stats:t,appliedIds:i,lang:n}=e,s=Dt(n),r=s.statsLabels,o=t.modifiers,l=dm(o),c=Math.round(t.damageResistance*100),d=t.damageResistance>=ai.maxDamageResistance-1e-4?` <span class="stat-cap-badge">${s.statsCapTag}</span>`:"",h=Math.round((t.levelDamageMult-1)*100),f=Math.min(100,Math.round(t.xp/Math.max(1,t.xpToNext)*100));return`
      <section class="stats-category">
        <div class="stats-cat-title">${s.statsCatMobility}</div>
        <div class="stats-two-col">
          <div class="stat-subcard">
            <div class="stat-rows">
              <div class="stat-row stat-row-highlight">
                <span>${r.levelProgress}</span>
                <b>LV.${t.level} (${t.xp}/${t.xpToNext} XP · ${f}%)</b>
              </div>
              <div class="stat-row"><span>${r.hp}</span><b>${Math.ceil(t.hp)} / ${t.maxHp}</b></div>
              <div class="stat-row"><span>${r.damageResistance}</span><b>${c}%${d}</b></div>
              <div class="stat-row"><span>${r.critDamageBonus}</span><b>×${o.critDamageMult.toFixed(2)}</b></div>
              <div class="stat-row"><span>${r.levelDamageBonus}</span><b>+${h}%</b></div>
              <div class="stat-row"><span>${r.critHeal}</span><b>+${o.critMeleeHeal} HP</b></div>
            </div>
          </div>
          <div class="stat-subcard">
            <div class="stat-rows">
              <div class="stat-row"><span>${r.moveSpeed}</span><b>${se.walkSpeed} / ${se.sprintSpeed} m/s</b></div>
              <div class="stat-row"><span>${r.grappleRange}</span><b>${se.grappleMaxRange.toFixed(1)}m</b></div>
              <div class="stat-row"><span>${r.grappleCd}</span><b>${l.toFixed(2)}s / ×${o.grappleReleaseMult.toFixed(2)}</b></div>
              <div class="stat-row"><span>${r.dashCharges}</span><b>×${se.dashMaxCharges} (${se.dashRegenPerChargeSec.toFixed(1)}s)</b></div>
              <div class="stat-row"><span>${r.visorBattery}</span><b>${t.visorBattery.toFixed(1)}s / ${t.visorMaxBattery.toFixed(1)}s</b></div>
              <div class="stat-row"><span>${r.reloadBonus} / ${r.magBonus}</span><b>×${o.reloadSpeedMult.toFixed(2)} / ×${o.magCapacityMult.toFixed(2)}</b></div>
              <div class="stat-row"><span>${r.airborneBonus}</span><b>+${Math.round((o.airborneDamageMult-1)*100)}%</b></div>
            </div>
          </div>
        </div>
      </section>
      ${this.renderActivePillsHtml(i,n)}
    `}renderCombatSubPanel(e){const{stats:t,lang:i}=e,n=Dt(i),s=n.statsLabels,r=t.hitCount>0?Math.round(t.critHits/t.hitCount*100):0;return`
      <section class="stats-category">
        <div class="stats-cat-title">${n.statsCatCombat}</div>
        <div class="stats-two-col">
          <div class="stat-subcard">
            <div class="stat-rows">
              <div class="stat-row"><span>${s.wave}</span><b>${Math.max(1,t.wave)}</b></div>
              <div class="stat-row stat-row-highlight">
                <span>${s.waveEnemyScaling}</span>
                <b>×${t.waveEnemyDamageMult.toFixed(2)} ATK / ×${t.waveEnemyHpMult.toFixed(2)} HP / ×${t.waveEnemyCooldownMult.toFixed(2)} CD</b>
              </div>
              <div class="stat-row"><span>${s.score}</span><b>${t.score}</b></div>
              <div class="stat-row"><span>${s.combo}</span><b>×${t.combo} / ×${t.maxCombo}</b></div>
              <div class="stat-row"><span>${s.dmgTaken}</span><b>${t.totalDamageTaken}</b></div>
            </div>
          </div>
          <div class="stat-subcard">
            <div class="stat-rows">
              <div class="stat-row"><span>${s.totalDamage}</span><b>${t.totalDamage}</b></div>
              <div class="stat-row"><span>${s.kills}</span><b>${t.kills}</b></div>
              <div class="stat-row"><span>${s.crits}</span><b>${t.critHits} (${r}%)</b></div>
              <div class="stat-row"><span>${s.parries}</span><b>${t.parryCount}</b></div>
              <div class="stat-row"><span>${s.spaceSlashes}</span><b>${t.spaceSlashCount} (${t.spaceSlashHits})</b></div>
              <div class="stat-row"><span>${s.healed}</span><b>${t.totalHealed}</b></div>
            </div>
          </div>
        </div>
      </section>
    `}renderStatsTab(e){const t=Dt(e.lang);let i="";return this.statsSubTab==="weapons"?i=this.renderWeaponsSubPanel(e):this.statsSubTab==="character"?i=this.renderCharacterSubPanel(e):i=this.renderCombatSubPanel(e),`
      <div class="perk-top-bar">
        <div class="perk-header">${t.statsTitle}</div>
      </div>
      <div class="stats-subtab-strip">
        <div class="stats-subtab-bar" role="tablist">
          <button
            id="subtab-weapons"
            role="tab"
            aria-selected="${this.statsSubTab==="weapons"}"
            class="stats-subtab-btn ${this.statsSubTab==="weapons"?"active":""}"
          >${t.subTabWeapons}</button>
          <button
            id="subtab-character"
            role="tab"
            aria-selected="${this.statsSubTab==="character"}"
            class="stats-subtab-btn ${this.statsSubTab==="character"?"active":""}"
          >${t.subTabCharacter}</button>
          <button
            id="subtab-combat"
            role="tab"
            aria-selected="${this.statsSubTab==="combat"}"
            class="stats-subtab-btn ${this.statsSubTab==="combat"?"active":""}"
          >${t.subTabCombat}</button>
        </div>
        <div class="stats-subtab-hint">${t.statsSubHint}</div>
      </div>
      <div class="stats-panel-body">${i}</div>
      <div class="perk-actions">
        <button id="btn-stats-close" class="sketch-btn primary">${t.perkClose}</button>
      </div>
    `}renderPanel(){const e=this.lastData;if(!e)return;const t=Dt(e.lang),i=this.pendingPoints>0?` <span class="tab-badge">×${this.pendingPoints}</span>`:"",n=this.activeTab==="perks"?this.renderPerksTab(e):this.renderStatsTab(e);this.root.innerHTML=`
      <div class="doodle-box perk-board">
        <div class="perk-board-scroll">
          <div class="perk-tab-strip">
            <div class="perk-tab-bar" role="tablist">
              <button
                id="tab-btn-perks"
                role="tab"
                aria-selected="${this.activeTab==="perks"}"
                class="perk-tab-btn ${this.activeTab==="perks"?"active":""}"
              >${t.tabPerksBtn}${i}</button>
              <button
                id="tab-btn-stats"
                role="tab"
                aria-selected="${this.activeTab==="stats"}"
                class="perk-tab-btn ${this.activeTab==="stats"?"active":""}"
              >${t.tabStatsBtn}</button>
            </div>
            <div class="perk-tab-hint">${t.tabSwitchHint}</div>
          </div>
          ${n}
        </div>
      </div>
    `,this.root.classList.remove("hidden"),this.root.querySelector("#tab-btn-perks")?.addEventListener("click",()=>{this.setActiveTab("perks")}),this.root.querySelector("#tab-btn-stats")?.addEventListener("click",()=>{this.setActiveTab("stats")}),this.root.querySelector("#subtab-weapons")?.addEventListener("click",()=>{this.setStatsSubTab("weapons")}),this.root.querySelector("#subtab-character")?.addEventListener("click",()=>{this.setStatsSubTab("character")}),this.root.querySelector("#subtab-combat")?.addEventListener("click",()=>{this.setStatsSubTab("combat")}),this.root.querySelectorAll(".sticky-note").forEach(s=>{s.addEventListener("click",()=>{const r=Number(s.dataset.perkIdx);this.pickIndex(r)})}),this.root.querySelector("#btn-perk-keep")?.addEventListener("click",()=>{this.callbacks.onKeepResume()}),this.root.querySelector("#btn-stats-close")?.addEventListener("click",()=>{this.callbacks.onKeepResume()}),this.root.querySelector("#btn-perk-discard")?.addEventListener("click",()=>{this.callbacks.onDiscard()})}}class $m{pickSpawnPoint(e,t,i,n){const s=e==="sniper"||e==="shooter"&&Math.random()<.45,r=$e.minSpawnDistanceFromPlayer**2,o=i.spawnPoints.filter(v=>e==="boss"&&v.isElevated||s&&!v.isElevated?!1:v.position.distanceToSquared(t)>=r),l=o.length>0?o:i.spawnPoints,c=l[Math.floor(Math.random()*l.length)],u=e==="boss"?1.25:.55,d=e==="boss"?3.9:1.9,h=c.position.clone(),f=h.clone().add(new E((Math.random()-.5)*1.8,0,(Math.random()-.5)*1.8));return n.isVolumeBlocked(f,u,d)?(n.pushOutOfSolids(h,u,d),h):f}}class qm{currentWave=0;intermissionTimer=0;waveActive=!1;spawnQueue=[];spawnTickTimer=0;spawnDirector=new $m;events;enemyManager;constructor(e,t){this.events=e,this.enemyManager=t}reset(){this.currentWave=0,this.intermissionTimer=.6,this.waveActive=!1,this.spawnQueue.length=0,this.spawnTickTimer=0}getRemainingCount(){return this.spawnQueue.length+this.enemyManager.getActiveCount()}triggerNextWave(){this.currentWave+=1,this.waveActive=!0,this.spawnQueue=this.buildWaveComposition(this.currentWave),this.spawnTickTimer=.1;const e=this.currentWave%5===0;this.events.emit("wave:started",{wave:this.currentWave,isBossWave:e})}buildWaveComposition(e){const t=[];if(e===1){for(let s=0;s<6;s++)t.push("grunt");return t}if(e===2){for(let s=0;s<6;s++)t.push("grunt");for(let s=0;s<3;s++)t.push("shooter");return this.shuffle(t)}if(e===3){for(let s=0;s<6;s++)t.push("grunt");for(let s=0;s<3;s++)t.push("shooter");for(let s=0;s<3;s++)t.push("rusher");return this.shuffle(t)}if(e===4){for(let s=0;s<5;s++)t.push("grunt");for(let s=0;s<4;s++)t.push("shooter");for(let s=0;s<3;s++)t.push("rusher");return t.push("sniper","flyer","flyer"),this.shuffle(t)}const i=e%5===0,n=Math.min(20,8+Math.floor(e*1.5));i&&t.push("boss");for(let s=0;s<n;s++){const r=Math.random();r<.3?t.push("grunt"):r<.52?t.push("shooter"):r<.72?t.push("rusher"):r<.88?t.push("flyer"):t.push("sniper")}return t}shuffle(e){for(let t=e.length-1;t>0;t--){const i=Math.floor(Math.random()*(t+1)),n=e[t];e[t]=e[i],e[i]=n}return e}completeActiveWave(e){return this.waveActive?(this.spawnQueue.length=0,this.finishWave(e),!0):!1}finishWave(e){this.waveActive=!1,this.intermissionTimer=$e.waveIntermissionSec,e.health.heal($e.waveClearHeal),this.events.emit("wave:cleared",{wave:this.currentWave})}update(e,t,i,n){if(!this.waveActive){this.intermissionTimer-=n,this.intermissionTimer<=0&&this.triggerNextWave();return}if(this.spawnQueue.length>0&&this.enemyManager.getActiveCount()<$e.maxConcurrentEnemies&&(this.spawnTickTimer-=n,this.spawnTickTimer<=0)){const s=this.spawnQueue.shift(),r=Ml(this.currentWave),o=Sl(this.currentWave),l=yl(this.currentWave),c=this.spawnDirector.pickSpawnPoint(s,e.position,t,i);this.enemyManager.spawnEnemy(s,c,r,o,l),this.spawnTickTimer=Math.max(.16,.45-this.currentWave*.025)}this.spawnQueue.length===0&&this.enemyManager.getActiveCount()===0&&this.finishWave(e)}}function Ym(a,e,t,i,n,s){const r=i.raycastWorld(a,e,t),o=r?r.distance:t,l=[],c=new E;for(let u=0;u<n.length;u++){const d=n[u];if(!d.alive)continue;const h=d.getHeadWorldPos(),f=d.archetype.radius*.85,v=Oo(a,e,h,f,o,c);if(v!==null&&v<=o){const A=a.clone().addScaledVector(e,v),T=A.clone().sub(h).normalize();l.push({enemy:d,point:A,normal:T,distance:v,isCrit:!0});continue}const g=d.position,m=d.position.y+d.archetype.height*.85,p=d.archetype.radius*1.18,x=(g.y+m)*.5,M=new E(g.x,x,g.z),S=Math.hypot(p,(m-g.y)*.5+.15),C=Oo(a,e,M,S,o,c);if(C!==null&&C<=o){const A=a.clone().addScaledVector(e,C);if(A.y>=g.y-.15&&A.y<=d.position.y+d.archetype.height+.25){const T=A.clone().sub(M).normalize();l.push({enemy:d,point:A,normal:T,distance:C,isCrit:!1})}}}return l.sort((u,d)=>u.distance-d.distance),{worldHit:r,enemyHits:l.slice(0,Math.max(1,s))}}function Oo(a,e,t,i,n,s){s.subVectors(a,t);const r=s.dot(e),o=s.dot(s)-i*i;if(o>0&&r>0)return null;const l=r*r-o;if(l<0)return null;let c=-r-Math.sqrt(l);return c<0&&(c=0),c>n?null:c}class Kn{def;mag;reserve;cooldown=0;reloadTimer=0;isReloading=!1;viewModel=new rt;muzzleOffset=new E(.24,-.16,-.75);ctx;constructor(e,t){this.def=e,this.ctx=t,this.mag=e.magSize,this.reserve=e.maxReserve,this.viewModel.visible=!1}get id(){return this.def.id}reset(){this.mag=this.def.magSize,this.reserve=this.def.maxReserve,this.cooldown=0,this.reloadTimer=0,this.isReloading=!1}getEffectiveMagSize(){return hm(this.def.magSize,this.ctx.modifiers)}refillAmmo(e){if(this.def.maxReserve<=0)return;const t=Math.max(1,Math.ceil(this.def.maxReserve*e));this.reserve=Math.min(this.def.maxReserve,this.reserve+t)}canFire(){return!(this.isReloading||this.cooldown>0||this.def.magSize>0&&this.mag<=0)}startReload(){const e=this.getEffectiveMagSize();return e<=0||this.isReloading||this.mag>=e||this.reserve<=0?!1:(this.isReloading=!0,this.reloadTimer=El(this.def.reloadTime,this.ctx.modifiers),this.ctx.audio.playReload(),!0)}updateTimers(e){if(this.cooldown=Math.max(0,this.cooldown-e),this.isReloading&&(this.reloadTimer-=e,this.reloadTimer<=0)){this.isReloading=!1;const t=this.getEffectiveMagSize(),i=Math.max(0,t-this.mag),n=Math.min(i,this.reserve);this.mag+=n,this.reserve-=n,this.ctx.events.emit("weapon:reloaded",{id:this.id})}}addDoodlePart(e,t,i,n,s,r=Z.paperCream,o=Z.inkBlue){const l=ti({baseColor:r,inkColor:o,hatchScale:5.5,worldSpaceHatch:!1}),c=new Ge(t,l);c.position.set(i,n,s);const u=Ws(t,o,{overshootScale:.45,jitterAmount:.003,constructionRatio:.25});return c.add(u),e.add(c),c}fireHitscanBurst(e,t){const i=this.ctx.player.cameraController.camera,n=i.position.clone(),s=new E;this.ctx.player.cameraController.getAimDirection(s);const r=this.muzzleOffset.clone().applyMatrix4(i.matrixWorld),o=this.def.spreadRad*(e?this.def.adsSpreadMultiplier:1),l=this.ctx.getEnemies();for(let c=0;c<this.def.pellets;c++){const u=s.clone();o>0&&(u.x+=(Math.random()-.5)*2*o,u.y+=(Math.random()-.5)*2*o,u.z+=(Math.random()-.5)*2*o,u.normalize());const d=1+this.def.penetrationCount,{worldHit:h,enemyHits:f}=Ym(n,u,this.def.range,this.ctx.collision,l,d),v=f.length>0?f[f.length-1]:null,g=f.length>=d,m=!g&&h?h.point:v?v.point:h?h.point:n.clone().addScaledVector(u,this.def.range);this.ctx.projectiles.spawnTracer(r,m,t,this.id==="sniper"?.22:.1),this.id==="sniper"&&this.ctx.projectiles.spawnTracer(r.clone().add(new E(0,.02,0)),m,Z.inkBlue,.26);const p=this.ctx.player.movement,x=!p.grounded||p.slide.isSliding||p.wall.isWallRunning||p.grapple.active?this.ctx.modifiers.airborneDamageMult:1;for(let M=0;M<f.length;M++){const S=f[M],C=Math.pow(this.def.penetrationFalloff,M),A=Math.max(1,Math.round(this.def.damage*(S.isCrit?this.def.critMultiplier:1)*C*x));this.ctx.damageSystem.applyDamageToEnemy(S.enemy,this.ctx.player,{damage:A,isCrit:S.isCrit,isMelee:!1,knockbackDir:u,knockbackForce:this.def.knockback*C,hitPoint:S.point,hitNormal:S.normal})}if(this.id==="sniper"&&f.length>=2){const M=60*f.length;this.ctx.damageSystem.score+=M,this.ctx.events.emit("score:style",{label:`PIERCE x${f.length}`,labelZh:`一穿${f.length}`,points:M,isBlue:!0})}!g&&h&&(this.ctx.particles.spawnInkBurst(h.point,h.normal,"blue",5,5.5),(this.id!=="shotgun"||c%3===0)&&this.ctx.particles.spawnInkDecal(h.point,h.normal,"blue",this.id==="sniper"?.52:.28))}}}class Km extends Kn{liveGrenades=[];quickCooldown=0;previewSegments=22;previewPositions;previewLine;previewLandingRing;tmpAim=new E;tmpRight=new E;tmpUp=new E;tmpHandPos=new E;tmpSimPos=new E;tmpSimVel=new E;tmpStepDir=new E;tmpRayHit={distance:0,point:new E,normal:new E};constructor(e){super(Zi.grenade,e),this.muzzleOffset.set(.22,-.18,-.45),this.buildModel(),this.previewPositions=new Float32Array(this.previewSegments*6);const t=new Ve;t.setAttribute("position",new Lt(this.previewPositions,3)),this.previewLine=new pt(t,new ct({color:Z.inkBlue,transparent:!0,opacity:.85})),this.previewLine.frustumCulled=!1,this.previewLine.visible=!1,e.scene.add(this.previewLine),this.previewLandingRing=new Ge(new Yn(.32,.48,16),new dt({color:Z.inkRed,side:Tt,transparent:!0,opacity:.82})),this.previewLandingRing.visible=!1,e.scene.add(this.previewLandingRing)}buildModel(){this.addDoodlePart(this.viewModel,new Bs(.11,1),0,0,0,Z.paperCream,Z.inkBlue);const e=new Ge(new wr(.112,.014,6,16),new dt({color:Z.inkRed}));e.rotation.x=Math.PI/2,this.viewModel.add(e)}reset(){super.reset(),this.quickCooldown=0,this.previewLine.visible=!1,this.previewLandingRing.visible=!1;for(const e of this.liveGrenades)this.ctx.scene.remove(e.mesh);this.liveGrenades.length=0}updateTrajectoryPreview(e){if(!e){this.previewLine.visible=!1,this.previewLandingRing.visible=!1;return}const t=this.ctx.player.cameraController.camera;this.ctx.player.cameraController.getAimDirection(this.tmpAim),this.tmpRight.set(1,0,0).applyQuaternion(t.quaternion),this.tmpUp.set(0,1,0).applyQuaternion(t.quaternion),this.tmpHandPos.copy(t.position).addScaledVector(this.tmpRight,.22).addScaledVector(this.tmpUp,-.18).addScaledVector(this.tmpAim,.62),this.tmpSimPos.copy(t.position).addScaledVector(this.tmpAim,.9),this.tmpSimVel.copy(this.tmpAim).multiplyScalar(ei.throwSpeed).addScaledVector(this.ctx.player.velocity,.35),this.tmpSimVel.y+=ei.upBoost;const i=.068;let n=0,s=this.tmpHandPos.x,r=this.tmpHandPos.y,o=this.tmpHandPos.z,l=!1;for(let c=0;c<this.previewSegments;c++){const u=this.tmpSimPos.x,d=this.tmpSimPos.y,h=this.tmpSimPos.z;this.tmpSimVel.y-=ei.gravity*i;const f=this.tmpSimVel.x*i,v=this.tmpSimVel.y*i,g=this.tmpSimVel.z*i,m=Math.hypot(f,v,g);let p=!1;if(m>.001){this.tmpStepDir.set(f/m,v/m,g/m);const T=this.ctx.collision.raycastWorld(this.tmpSimPos,this.tmpStepDir,m+.12,!1,this.tmpRayHit);T&&(this.tmpSimPos.copy(T.point),p=!0,l=!0,this.previewLandingRing.position.copy(T.point).addScaledVector(T.normal,.04),this.previewLandingRing.lookAt(T.point.x+T.normal.x,T.point.y+T.normal.y,T.point.z+T.normal.z))}p||this.tmpSimPos.set(u+f,d+v,h+g);const x=Math.max(0,1-(c+1)/5),M=this.tmpSimPos.x+(this.tmpHandPos.x-t.position.x-this.tmpAim.x*.9)*x,S=this.tmpSimPos.y+(this.tmpHandPos.y-t.position.y-this.tmpAim.y*.9)*x,C=this.tmpSimPos.z+(this.tmpHandPos.z-t.position.z-this.tmpAim.z*.9)*x,A=c*6;if(this.previewPositions[A]=s,this.previewPositions[A+1]=r,this.previewPositions[A+2]=o,this.previewPositions[A+3]=qe.lerp(s,M,.68),this.previewPositions[A+4]=qe.lerp(r,S,.68),this.previewPositions[A+5]=qe.lerp(o,C,.68),s=M,r=S,o=C,n++,p)break}this.previewLine.geometry.setDrawRange(0,n*2),this.previewLine.geometry.attributes.position.needsUpdate=!0,this.previewLine.visible=!0,this.previewLandingRing.visible=l}throwQuickGrenade(){return this.quickCooldown>0||this.mag<=0&&this.reserve<=0?!1:(this.mag>0?this.mag-=1:this.reserve-=1,this.quickCooldown=ei.quickThrowCooldown,this.spawnGrenadeEntity(),!0)}tryPrimaryFire(){return this.canFire()?(this.mag-=1,this.cooldown=this.def.fireInterval,this.spawnGrenadeEntity(),this.ctx.events.emit("weapon:fired",{id:this.id,isAds:!1}),this.mag===0&&this.reserve>0&&this.startReload(),!0):(this.mag<=0&&!this.isReloading&&this.startReload(),!1)}spawnGrenadeEntity(){const e=this.ctx.player.cameraController.camera,t=new E;this.ctx.player.cameraController.getAimDirection(t);const i=e.position.clone().addScaledVector(t,.9),n=t.clone().multiplyScalar(ei.throwSpeed).addScaledVector(this.ctx.player.velocity,.35);n.y+=ei.upBoost;const s=new rt,r=new Ge(new Bs(.22,0),new dt({color:Z.paperCream})),o=new pt(new Tn(r.geometry),new ct({color:Z.inkRed}));s.add(r),s.add(o),s.position.copy(i),this.ctx.scene.add(s),this.liveGrenades.push({pos:i,vel:n,fuse:ei.fuseTime,mesh:s}),this.ctx.audio.playGrenadeThrow()}updateGrenades(e){this.quickCooldown=Math.max(0,this.quickCooldown-e);const t=this.ctx.getEnemies();for(let i=this.liveGrenades.length-1;i>=0;i--){const n=this.liveGrenades[i];n.fuse-=e,n.vel.y-=ei.gravity*e,n.pos.addScaledVector(n.vel,e),this.ctx.collision.resolveSphere(n.pos,n.vel,.24,ei.bounceDamping)&&(n.vel.x*=.86,n.vel.z*=.86),n.mesh.position.copy(n.pos),n.mesh.rotation.x+=e*7,n.mesh.rotation.z+=e*5;let r=!1;for(const o of t)if(o.alive&&o.getBodyCenterWorldPos().distanceTo(n.pos)<=o.archetype.radius+.85){r=!0;break}(n.fuse<=0||r)&&(this.detonate(n.pos),this.ctx.scene.remove(n.mesh),this.liveGrenades.splice(i,1))}}detonate(e){const t=ei.explosionRadius;this.ctx.explosions.trigger(e,t),this.ctx.audio.playExplosion(),this.ctx.player.cameraController.shake.addTrauma(.45);const i=this.ctx.getEnemies(),n=new E;for(const r of i){if(!r.alive)continue;const o=r.getBodyCenterWorldPos(),l=o.distanceTo(e);if(l>t)continue;const c=1-Math.max(0,l/t)*.65;n.subVectors(o,e).normalize(),n.y=Math.max(.35,n.y),n.normalize(),this.ctx.damageSystem.applyDamageToEnemy(r,this.ctx.player,{damage:Math.round(this.def.damage*c),isCrit:l<2.2,isMelee:!1,knockbackDir:n,knockbackForce:this.def.knockback*c,hitPoint:o.clone(),hitNormal:n.clone()})}const s=this.ctx.player.position.distanceTo(e);if(s<t){const r=1-s/t,o=this.ctx.player.position.clone().add(new E(0,1,0)).sub(e).normalize();this.ctx.player.velocity.addScaledVector(o,14*r*ei.selfKnockbackScale)}}}class Zm extends Kn{comboIndex=0;isBlocking=!1;parryCooldown=0;spaceSlashCooldown=0;spaceSlashCharge=0;spaceSlashReady=!1;lastSlashWasSpace=!1;blockStartTime=-999;parryWindowOpenThisBlock=!1;chargeTickTimer=0;chargeReadyChimed=!1;chargeVisualGroup=new rt;chargeRingOuter;chargeRingInner;chargeBladeGlow;activeSlashes=[];tmpToTarget=new E;tmpToProj=new E;tmpToEnemy=new E;tmpAimDir=new E;tmpBodyCenter=new E;tmpKnockDir=new E;tmpHitNormal=new E;tmpUpVec=new E(0,1,0);constructor(e){super(Zi.katana,e),this.muzzleOffset.set(.32,-.2,-.65),this.buildModel()}buildModel(){const e=this.addDoodlePart(this.viewModel,new wt(.045,.052,.34,8),.02,-.28,.16);e.rotation.x=Math.PI*.35,this.addDoodlePart(this.viewModel,new wt(.02,.022,.24,8),0,-.1,0),this.addDoodlePart(this.viewModel,new wt(.062,.062,.016,12),0,.02,0),this.addDoodlePart(this.viewModel,new ot(.012,.78,.045),0,.42,-.01,Z.paperCream,Z.inkBlue);const t=new Ge(new ot(.015,.42,.016),new dt({color:Z.inkRed}));t.position.set(0,.5,-.028),this.viewModel.add(t),this.chargeVisualGroup.position.set(0,.44,-.01),this.chargeVisualGroup.visible=!1;const i=(n,s)=>{const r=[];for(let c=0;c<=20;c++){const u=c/20*Math.PI*2,d=1+Math.sin(c*3)*.08;r.push(Math.cos(u)*n*d,0,Math.sin(u)*n*d)}const l=new Ve;return l.setAttribute("position",new Ie(r,3)),new qn(l,new ct({color:s,transparent:!0,opacity:.9}))};this.chargeRingOuter=i(.24,Z.inkBlue),this.chargeRingInner=i(.14,Z.inkRed),this.chargeBladeGlow=new Ge(new ot(.026,.82,.062),new dt({color:Z.inkBlue,transparent:!0,opacity:.35,wireframe:!0})),this.chargeVisualGroup.add(this.chargeRingOuter,this.chargeRingInner,this.chargeBladeGlow),this.viewModel.add(this.chargeVisualGroup),this.viewModel.rotation.set(-.35,.12,.18)}reset(){super.reset(),this.comboIndex=0,this.isBlocking=!1,this.parryCooldown=0,this.spaceSlashCooldown=0,this.spaceSlashCharge=0,this.spaceSlashReady=!1,this.lastSlashWasSpace=!1,this.blockStartTime=-999,this.parryWindowOpenThisBlock=!1,this.chargeTickTimer=0,this.chargeReadyChimed=!1,this.chargeVisualGroup.visible=!1;for(const e of this.activeSlashes)this.ctx.scene.remove(e.group);this.activeSlashes.length=0}getChargeRatio(){const e=Math.max(.05,ur(this.ctx.modifiers));return Math.min(1,this.spaceSlashCharge/e)}updateTimers(e){super.updateTimers(e),this.parryCooldown=Math.max(0,this.parryCooldown-e),this.spaceSlashCooldown=Math.max(0,this.spaceSlashCooldown-e);const t=this.ctx.getEnemies(),i=gt.halfWidth*this.ctx.modifiers.spaceWidthMult;for(let n=this.activeSlashes.length-1;n>=0;n--){const s=this.activeSlashes[n],r=s.speed*e;s.pos.addScaledVector(s.dir,r),s.traveled+=r,s.group.position.copy(s.pos);const o=s.traveled/s.maxRange,l=.85+Math.min(.45,o*1.4);s.group.scale.set(l*this.ctx.modifiers.spaceWidthMult,1,l),s.trailTimer-=e,s.trailTimer<=0&&(s.trailTimer=.038,this.ctx.particles.spawnInkBurst(s.pos,s.camUp,Math.random()<.5?"blue":"red",4,5.5));for(let c=0;c<t.length;c++){const u=t[c];if(!u.alive||s.hitEnemies.has(u))continue;const d=u.getBodyCenterWorldPos(this.tmpBodyCenter);this.tmpToTarget.subVectors(d,s.pos);const h=Math.abs(this.tmpToTarget.dot(s.dir)),f=Math.abs(this.tmpToTarget.dot(s.camRight)),v=Math.abs(this.tmpToTarget.dot(s.camUp));if(h<=Math.max(1.8,r+.9)+u.archetype.radius&&f<=i+u.archetype.radius&&v<=gt.halfHeight+u.archetype.height*.5){s.hitEnemies.add(u);const g=f<1.5;this.tmpKnockDir.copy(s.dir).addScaledVector(this.tmpUpVec,.25).normalize(),this.tmpHitNormal.copy(s.dir).negate(),this.ctx.damageSystem.applyDamageToEnemy(u,this.ctx.player,{damage:Math.round(gt.damage*(g?gt.critMultiplier:1)),isCrit:g,isMelee:!0,isSpaceSlash:!0,knockbackDir:this.tmpKnockDir,knockbackForce:gt.knockback,hitPoint:d.clone(),hitNormal:this.tmpHitNormal.clone()})}}for(const c of this.ctx.projectiles.projectiles)!c.active||c.fromPlayer||(this.tmpToTarget.subVectors(c.pos,s.pos),Math.abs(this.tmpToTarget.dot(s.dir))<=2&&Math.abs(this.tmpToTarget.dot(s.camRight))<=i&&Math.abs(this.tmpToTarget.dot(s.camUp))<=gt.halfHeight&&(c.active=!1,c.mesh.visible=!1,this.ctx.particles.spawnInkBurst(c.pos,null,"blue",7,8)));s.traveled>=s.maxRange&&(this.ctx.scene.remove(s.group),this.activeSlashes.splice(n,1))}}reflectProjectile(e,t){e.fromPlayer=!0,e.isParried=!0,e.vel.copy(t).multiplyScalar(ii.parryReflectSpeed),e.damage=ii.parryReflectDamage,e.age=0,e.mesh.children[0].material.color.setHex(Z.inkBlue),e.mesh.lookAt(e.pos.x+t.x,e.pos.y+t.y,e.pos.z+t.z),e.mesh.scale.setScalar(1.55)}setBlockState(e,t,i,n){if(t&&(this.blockStartTime=i,this.parryCooldown<=0?(this.parryWindowOpenThisBlock=!0,this.parryCooldown=ii.parryCooldownSec):this.parryWindowOpenThisBlock=!1),this.isBlocking=e,e&&this.spaceSlashCooldown<=0){const s=ur(this.ctx.modifiers);this.spaceSlashCharge=Math.min(s,this.spaceSlashCharge+n);const r=this.getChargeRatio();this.spaceSlashReady=r>=1,this.spaceSlashReady&&!this.chargeReadyChimed?(this.chargeReadyChimed=!0,this.ctx.audio.playSpaceChargeReady()):this.spaceSlashReady||(this.chargeTickTimer-=n,this.chargeTickTimer<=0&&(this.chargeTickTimer=.11,this.ctx.audio.playSpaceChargeTick(r))),this.chargeVisualGroup.visible=!0;const o=1.25-r*.45;this.chargeRingOuter.scale.setScalar(o),this.chargeRingInner.scale.setScalar(.65+r*.65),this.chargeRingOuter.rotation.y+=n*(7+r*14),this.chargeRingOuter.rotation.x=Math.sin(i*8)*.35,this.chargeRingInner.rotation.y-=n*(11+r*18),this.chargeRingInner.rotation.z=Math.cos(i*9)*.4;const l=this.chargeBladeGlow.material;l.color.setHex(this.spaceSlashReady?Z.inkRed:Z.inkBlue),l.opacity=.22+r*.52}else e||(this.parryWindowOpenThisBlock=!1),this.spaceSlashCharge=0,this.spaceSlashReady=!1,this.chargeReadyChimed=!1,this.chargeTickTimer=0,this.chargeVisualGroup.visible=!1}isInParryWindow(e){return this.isBlocking&&this.parryWindowOpenThisBlock&&e-this.blockStartTime<=ii.parryWindowSec}tryParryProjectiles(e){if(!this.isBlocking)return!1;const t=this.ctx.player.cameraController.camera.position;this.ctx.player.cameraController.getAimDirection(this.tmpAimDir);let i=!1;for(const n of this.ctx.projectiles.projectiles){if(!n.active||n.fromPlayer)continue;this.tmpToProj.subVectors(n.pos,t);const s=this.tmpToProj.length();s>3.6||(s>.01?this.tmpToProj.dot(this.tmpAimDir)/s:1)<ii.parryConeMinDot||(this.isInParryWindow(e)?(this.reflectProjectile(n,this.tmpAimDir),i=!0):(n.active=!1,n.mesh.visible=!1,this.ctx.particles.spawnInkBurst(n.pos,null,"blue",6,6)))}return i&&this.triggerParryReward(),i}triggerParryReward(){this.ctx.audio.playParry(),this.ctx.time.triggerSlowMo(.45,.22),this.ctx.player.cameraController.shake.addTrauma(.28),this.ctx.events.emit("weapon:parry",{reflected:!0})}tryPrimaryFire(){if(this.lastSlashWasSpace=!1,this.isBlocking)return this.spaceSlashReady?this.executeSpaceSlash():!1;if(!this.canFire())return!1;this.cooldown=this.def.fireInterval,this.comboIndex=(this.comboIndex+1)%2,this.ctx.audio.playKatanaSlash(),this.ctx.events.emit("weapon:slash",{comboIndex:this.comboIndex}),this.ctx.events.emit("weapon:fired",{id:this.id,isAds:!1});const t=this.ctx.player.cameraController.camera.position;this.ctx.player.cameraController.getAimDirection(this.tmpAimDir);let i=!1;const n=this.ctx.getEnemies();for(let s=0;s<n.length;s++){const r=n[s];if(!r.alive)continue;const o=r.getBodyCenterWorldPos(this.tmpBodyCenter);this.tmpToEnemy.subVectors(o,t);const l=this.tmpToEnemy.length();if(l>this.def.range+r.archetype.radius)continue;const c=this.tmpToEnemy.clone().divideScalar(Math.max(.01,l));if(this.tmpAimDir.dot(c)<.42&&l>1.5)continue;const d=this.ctx.collision.raycastWorld(t,c,l);if(d&&d.distance<l-.35)continue;i=!0;const h=this.tmpAimDir.y>-.15&&o.y+.35>=t.y-.4;this.ctx.damageSystem.applyDamageToEnemy(r,this.ctx.player,{damage:Math.round(this.def.damage*(h?1.25:1)),isCrit:h,isMelee:!0,knockbackDir:c,knockbackForce:this.def.knockback,hitPoint:o.clone().addScaledVector(c,-.35),hitNormal:c.clone().negate()})}for(const s of this.ctx.projectiles.projectiles){if(!s.active||s.fromPlayer)continue;this.tmpToProj.subVectors(s.pos,t);const r=this.tmpToProj.length();r>this.def.range||(r>.01?this.tmpToProj.dot(this.tmpAimDir)/r:1)<ii.parryConeMinDot&&r>1.2||(s.active=!1,s.mesh.visible=!1,this.ctx.particles.spawnInkBurst(s.pos,null,"blue",7,6),i=!0)}return i&&(this.ctx.audio.playKatanaHit(),this.ctx.player.cameraController.shake.addTrauma(.2)),!0}executeSpaceSlash(){this.lastSlashWasSpace=!0,this.spaceSlashCharge=0,this.spaceSlashReady=!1,this.chargeReadyChimed=!1,this.chargeVisualGroup.visible=!1,this.spaceSlashCooldown=wl(this.ctx.modifiers),this.cooldown=.38;const e=this.ctx.player.cameraController.camera,t=e.position.clone(),i=new E(0,0,-1).applyQuaternion(e.quaternion).normalize(),n=new E(1,0,0).applyQuaternion(e.quaternion).normalize(),s=new E(0,1,0).applyQuaternion(e.quaternion).normalize(),r=t.clone().addScaledVector(i,1.5),o=this.createCrescentSlashMesh(e.quaternion);return o.position.copy(r),this.ctx.scene.add(o),this.activeSlashes.push({pos:r,dir:i,camRight:n,camUp:s,traveled:0,maxRange:gt.maxRange,speed:gt.speed,trailTimer:0,hitEnemies:new Set,group:o}),this.ctx.audio.playSpaceSlash(),this.ctx.time.triggerHitstop(gt.hitstopSec),this.ctx.player.cameraController.shake.addTrauma(.4),this.ctx.events.emit("weapon:spaceSlash",{range:gt.maxRange,hitCount:0}),this.ctx.events.emit("weapon:fired",{id:this.id,isAds:!1}),!0}createCrescentSlashMesh(e){const t=new rt;t.quaternion.copy(e),t.rotateZ(-.26);const i=gt.halfWidth,n=14,s=[],r=[],o=[];for(let d=0;d<n;d++){const h=d/n*2-1,f=(d+1)/n*2-1,v=h*i,g=f*i,m=-1.6*(1-h*h),p=-1.6*(1-f*f),x=m+1.05*(1-h*h*.72),M=p+1.05*(1-f*f*.72);s.push(v,0,m,g,0,p,g,0,M,v,0,m,g,0,M,v,0,x),r.push(v,.05,m,g,.05,p),r.push(v,-.05,x,g,-.05,M),o.push(v,.14,m-.18,g,.14,p-.18),d%2===0&&o.push(v,0,m,v,.08,x+1.15)}const l=new Ve;l.setAttribute("position",new Ie(s,3)),t.add(new Ge(l,new dt({color:Z.inkCharcoal,transparent:!0,opacity:.78,side:Tt,depthWrite:!1})));const c=new Ve;c.setAttribute("position",new Ie(r,3)),t.add(new pt(c,new ct({color:Z.inkBlue,transparent:!0,opacity:.98})));const u=new Ve;return u.setAttribute("position",new Ie(o,3)),t.add(new pt(u,new ct({color:Z.inkRed,transparent:!0,opacity:.94}))),t}}class jm extends Kn{constructor(e){super(Zi.rifle,e),this.muzzleOffset.set(.24,-.13,-.82),this.buildModel()}buildModel(){this.addDoodlePart(this.viewModel,new ot(.085,.11,.52),0,0,-.2),this.addDoodlePart(this.viewModel,new wt(.018,.018,.36,8),0,.02,-.58).rotation.x=Math.PI/2,this.addDoodlePart(this.viewModel,new ot(.068,.075,.24),0,.005,-.42,Z.paperWarmTint);const e=this.addDoodlePart(this.viewModel,new ot(.048,.16,.075),0,-.11,-.24);e.rotation.x=.22,this.addDoodlePart(this.viewModel,new ot(.068,.11,.22),0,-.02,.14);const t=this.addDoodlePart(this.viewModel,new ot(.055,.12,.06),0,-.1,-.02);t.rotation.x=-.3,this.addDoodlePart(this.viewModel,new ot(.068,.014,.09),0,.065,-.12);const i=new Float32Array([-.032,.072,-.12,-.032,.132,-.12,-.032,.132,-.12,.032,.132,-.12,.032,.132,-.12,.032,.072,-.12]),n=new Ve;n.setAttribute("position",new Lt(i,3)),this.viewModel.add(new pt(n,new ct({color:Z.inkBlue})));const s=new Ge(new br(.006,10),new dt({color:Z.inkRed,side:Tt}));s.position.set(0,.102,-.12),this.viewModel.add(s)}tryPrimaryFire(e){if(!this.canFire())return this.mag<=0&&!this.isReloading&&this.startReload(),!1;this.mag-=1,this.cooldown=this.def.fireInterval,this.fireHitscanBurst(e,Z.inkBlue);const t=e?.6:1;return this.ctx.player.cameraController.addRecoil(this.def.recoilPitch*t,this.def.recoilYaw*t),this.ctx.player.cameraController.shake.addTrauma(.075),this.ctx.audio.playRifleShot(),this.ctx.events.emit("weapon:fired",{id:this.id,isAds:e}),this.mag===0&&this.reserve>0&&this.startReload(),!0}}class Jm extends Kn{constructor(e){super(Zi.shotgun,e),this.muzzleOffset.set(.24,-.14,-.86),this.buildModel()}buildModel(){this.addDoodlePart(this.viewModel,new ot(.1,.11,.42),0,-.01,-.12);const e=this.addDoodlePart(this.viewModel,new wt(.022,.022,.52,8),-.022,.032,-.48);e.rotation.x=Math.PI/2;const t=this.addDoodlePart(this.viewModel,new wt(.022,.022,.52,8),.022,.032,-.48);t.rotation.x=Math.PI/2,this.addDoodlePart(this.viewModel,new ot(.095,.07,.22),0,-.025,-.44,Z.pencilWood);const i=this.addDoodlePart(this.viewModel,new ot(.08,.12,.25),0,-.04,.18);i.rotation.x=.18}tryPrimaryFire(e){return this.canFire()?(this.mag-=1,this.cooldown=this.def.fireInterval,this.fireHitscanBurst(e,Z.inkBlueMid),this.ctx.player.cameraController.addRecoil(this.def.recoilPitch,this.def.recoilYaw),this.ctx.player.cameraController.shake.addTrauma(.24),this.ctx.audio.playShotgunShot(),this.ctx.events.emit("weapon:fired",{id:this.id,isAds:e}),this.mag===0&&this.reserve>0&&this.startReload(),!0):(this.mag<=0&&!this.isReloading&&this.startReload(),!1)}}class Qm extends Kn{constructor(e){super(Zi.sniper,e),this.muzzleOffset.set(.24,-.14,-1.05),this.buildModel()}buildModel(){this.addDoodlePart(this.viewModel,new ot(.075,.1,.48),0,0,-.12),this.addDoodlePart(this.viewModel,new ot(.06,.11,.28),0,-.02,.22);const e=this.addDoodlePart(this.viewModel,new wt(.015,.018,.72,8),0,.02,-.68);e.rotation.x=Math.PI/2;const t=this.addDoodlePart(this.viewModel,new wt(.024,.024,.34,10),0,.085,-.18,Z.paperWarmTint);t.rotation.x=Math.PI/2,this.addDoodlePart(this.viewModel,new ot(.06,.015,.015),.055,.025,-.02)}tryPrimaryFire(e){return this.canFire()?(this.mag-=1,this.cooldown=this.def.fireInterval,this.fireHitscanBurst(e,Z.inkRed),this.ctx.player.cameraController.addRecoil(this.def.recoilPitch,this.def.recoilYaw),this.ctx.player.cameraController.shake.addTrauma(.26),this.ctx.audio.playSniperShot(),this.ctx.events.emit("weapon:fired",{id:this.id,isAds:e}),this.mag===0&&this.reserve>0&&this.startReload(),!0):(this.mag<=0&&!this.isReloading&&this.startReload(),!1)}}class eg{root=new rt;bobTime=0;recoilZ=0;recoilPitch=0;slashAnimTimer=0;spaceSlashAnimTimer=0;slashCombo=0;switchTimer=0;adsBlend=0;blockBlend=0;prevVelY=0;fallOffset=0;constructor(e){e.add(this.root)}getRoot(){return this.root}triggerFire(e){this.recoilZ=Math.min(.26,this.recoilZ+e),this.recoilPitch=Math.min(.28,this.recoilPitch+e*1.15)}triggerSlash(e){this.slashAnimTimer=.24,this.slashCombo=e}triggerSpaceSlash(){this.spaceSlashAnimTimer=.36}triggerSwitch(){this.switchTimer=.18}update(e,t,i,n,s,r,o,l,c,u,d,h,f){this.recoilZ=qe.lerp(this.recoilZ,0,Math.min(1,h*16)),this.recoilPitch=qe.lerp(this.recoilPitch,0,Math.min(1,h*14)),this.switchTimer=Math.max(0,this.switchTimer-h),this.slashAnimTimer=Math.max(0,this.slashAnimTimer-h),this.spaceSlashAnimTimer=Math.max(0,this.spaceSlashAnimTimer-h);const v=i-this.prevVelY;this.prevVelY=i,v>6&&(this.fallOffset=Math.max(this.fallOffset,.06));const g=n?0:qe.clamp(-i*.0035,-.055,.055);this.fallOffset=qe.lerp(this.fallOffset,g,Math.min(1,h*9)),this.adsBlend=qe.lerp(this.adsBlend,o?1:0,Math.min(1,h*16)),this.blockBlend=qe.lerp(this.blockBlend,e==="katana"&&l?1:0,Math.min(1,h*18)),n&&!r&&t>.8&&(this.bobTime+=h*(s?13:9.2));const m=n&&!r?Math.min(1,t/12)*(1-this.adsBlend*.75):0,p=Math.cos(this.bobTime)*.015*m,x=Math.abs(Math.sin(this.bobTime))*-.018*m,M=Math.sin(f*1.9)*.004*(1-this.adsBlend*.7),S=Math.cos(f*2.5)*.004*(1-this.adsBlend*.7);let C=.16,A=-.16,T=-.48;e==="katana"?(C=.21,A=-.18,T=-.5):e==="grenade"&&(C=.17,A=-.17,T=-.46);const P=e==="rifle"?0:.02,b=e==="rifle"?-.102:-.16,_=-.34;let D=qe.lerp(C,P,this.adsBlend)+p+M,U=qe.lerp(A,b,this.adsBlend)+x+S-this.fallOffset,N=qe.lerp(T,_,this.adsBlend)+this.recoilZ,B=this.recoilPitch,G=0,z=0;if(s&&!o&&this.slashAnimTimer<=0&&!l?(U-=.045,B-=.22,G+=.38):r&&!o&&(z+=.16),this.switchTimer>0){const X=this.switchTimer/.18;U-=X*.28,B-=X*.45}if(u){const X=Math.sin(d*Math.PI);U-=X*.14,B-=X*.68,z+=X*.32}if(e==="katana"){if(this.blockBlend>.01){const X=c*.08,O=c>.05?Math.sin(f*58)*.005*c:0;D=qe.lerp(D,.06+X+O,this.blockBlend),U=qe.lerp(U,-.1+O*.6,this.blockBlend),N=qe.lerp(N,-.45+X,this.blockBlend),B=qe.lerp(B,-.35-c*.16,this.blockBlend),G=qe.lerp(G,.95-c*.25,this.blockBlend),z=qe.lerp(z,.88-c*.2,this.blockBlend)}if(this.spaceSlashAnimTimer>0){const X=1-this.spaceSlashAnimTimer/.36,O=Math.sin(X*Math.PI);D-=O*.62,U+=O*.16,N-=O*.28,B-=O*1.35,G+=O*1.45,z+=O*1.15}else if(this.slashAnimTimer>0){const X=1-this.slashAnimTimer/.24,O=Math.sin(X*Math.PI),oe=this.slashCombo%2===0?1:-1;D-=O*.36*oe,U+=O*.1,N-=O*.18,B-=O*1.15,G+=O*.95*oe,z+=O*.85*oe}}this.root.position.set(D,U,N),this.root.rotation.set(B,G,z)}}class tg{weapons;activeId="rifle";animator;grenadeWeapon;katanaWeapon;ctx;muzzleFlashMesh;muzzleTimer=0;constructor(e){this.ctx=e,this.animator=new eg(e.player.cameraController.camera);const t=new jm(e),i=new Jm(e),n=new Zm(e),s=new Km(e),r=new Qm(e);this.katanaWeapon=n,this.grenadeWeapon=s,this.weapons={rifle:t,shotgun:i,katana:n,grenade:s,sniper:r};const o=this.animator.getRoot();for(const l of Pt)o.add(this.weapons[l].viewModel);this.muzzleFlashMesh=new Ge(new Pn(.11,0),new dt({color:Z.pencilOrange,wireframe:!0})),this.muzzleFlashMesh.visible=!1,o.add(this.muzzleFlashMesh),this.switchWeapon("rifle",!1)}reset(){for(const e of Pt)this.weapons[e].reset();this.muzzleTimer=0,this.muzzleFlashMesh.visible=!1,this.switchWeapon("rifle",!1)}getActiveWeapon(){return this.weapons[this.activeId]}getActiveWeaponId(){return this.activeId}isReloading(){return this.getActiveWeapon().isReloading}refillAllAmmo(e){for(const t of Pt)this.weapons[t].refillAmmo(e)}handleSlotInput(e){if(e>=1&&e<=Pt.length){this.switchWeapon(Pt[e-1]);return}const t=Pt.indexOf(this.activeId);if(e===-1||e===-99){const i=Pt[(t+1)%Pt.length];this.switchWeapon(i)}else if(e===-2){const i=Pt[(t-1+Pt.length)%Pt.length];this.switchWeapon(i)}}switchWeapon(e,t=!0){if(this.activeId===e&&this.weapons[e].viewModel.visible)return;const i=this.weapons[this.activeId];i.isReloading=!1,i.viewModel.visible=!1,this.activeId=e;const n=this.weapons[e];n.viewModel.visible=!0,t&&this.animator.triggerSwitch(),this.ctx.events.emit("weapon:switched",{id:e})}tryReload(){this.getActiveWeapon().startReload()}update(e,t,i,n,s,r,o){for(const f of Pt)this.weapons[f].updateTimers(r);this.grenadeWeapon.updateGrenades(r),s&&this.grenadeWeapon.throwQuickGrenade();const l=this.getActiveWeapon();this.grenadeWeapon.updateTrajectoryPreview(l.id==="grenade"&&!l.isReloading&&(l.mag>0||l.reserve>0));const c=i&&(l.id==="rifle"||l.id==="shotgun"||l.id==="sniper");l.id==="katana"?(this.katanaWeapon.setBlockState(i,n,o,r),this.katanaWeapon.tryParryProjectiles(o)):this.katanaWeapon.setBlockState(!1,!1,o,r);const u=l.id==="sniper"&&i&&!l.isReloading;l.viewModel.visible=!u,(l.def.automatic?e:t)&&l.tryPrimaryFire(c)&&(this.animator.triggerFire(l.def.kickback),l.id==="katana"?this.katanaWeapon.lastSlashWasSpace?this.animator.triggerSpaceSlash():this.animator.triggerSlash(this.katanaWeapon.comboIndex):l.id!=="grenade"&&(this.muzzleTimer=.055,this.muzzleFlashMesh.position.set(0,.02,-.82),this.muzzleFlashMesh.rotation.set(Math.random()*3,Math.random()*3,0),this.muzzleFlashMesh.visible=!u)),this.muzzleTimer>0&&(this.muzzleTimer-=r,this.muzzleTimer<=0&&(this.muzzleFlashMesh.visible=!1));const h=l.isReloading&&l.def.reloadTime>0?1-l.reloadTimer/l.def.reloadTime:0;this.animator.update(l.id,this.ctx.player.getHorizontalSpeed(),this.ctx.player.velocity.y,this.ctx.player.movement.grounded,this.ctx.player.movement.stateLabel==="SPRINT",this.ctx.player.movement.slide.isSliding,c&&l.id!=="sniper",this.katanaWeapon.isBlocking,l.id==="katana"?this.katanaWeapon.getChargeRatio():0,l.isReloading,h,r,o)}}class zo{boxes=[];orientedBoxes=[];ramps=[];dynamicGrappleTargets=[];tmpNormal=new E;tmpPoint=new E;tmpLocalOrigin=new E;tmpLocalDir=new E;tmpLocalNormal=new E;tmpLocalMin=new E;tmpLocalMax=new E;tmpLosDir=new E;tmpLosHit={distance:0,point:new E,normal:new E};addBox(e,t,i,n,s,r,o=!0,l=!0,c){this.boxes.push({min:new E(Math.min(e,n),Math.min(t,s),Math.min(i,r)),max:new E(Math.max(e,n),Math.max(t,s),Math.max(i,r)),grappleable:o,wallRunSurface:l,tag:c})}addOrientedBox(e,t,i,n,s,r,o,l=!0,c=!0,u){const d=Math.min(t,t+s),h=Math.max(t,t+s);this.orientedBoxes.push({centerX:e,centerZ:i,minY:d,maxY:h,halfX:Math.abs(n)*.5,halfZ:Math.abs(r)*.5,yaw:o,cosYaw:Math.cos(o),sinYaw:Math.sin(o),grappleable:l,wallRunSurface:c,tag:u})}worldToLocalXZ(e,t,i){const n=t-e.centerX,s=i-e.centerZ;return[n*e.cosYaw-s*e.sinYaw,n*e.sinYaw+s*e.cosYaw]}circleOverlapsOrientedXZ(e,t,i,n){const[s,r]=this.worldToLocalXZ(e,t,i),o=Math.max(-e.halfX,Math.min(s,e.halfX)),l=Math.max(-e.halfZ,Math.min(r,e.halfZ)),c=s-o,u=r-l;return c*c+u*u<n*n}resolveBoxVertical(e,t,i,n,s,r,o){e.y<=r&&e.y+n>=r&&t.y<=.1?e.y+i>s&&(e.y=r,t.y=0,o.grounded=!0,o.groundNormal.set(0,1,0)):e.y+i>s&&e.y<s&&t.y>0&&(e.y=s-i,t.y=0,o.hitCeiling=!0)}addRamp(e){this.ramps.push(e)}registerDynamicGrappleTarget(e){this.dynamicGrappleTargets.push(e)}getRampHeightAt(e,t,i){let n=0;if(e.axis==="z"){const r=Math.max(.001,e.maxZ-e.minZ);n=e.dir>0?(i-e.minZ)/r:(e.maxZ-i)/r}else{const r=Math.max(.001,e.maxX-e.minX);n=e.dir>0?(t-e.minX)/r:(e.maxX-t)/r}const s=Math.max(0,Math.min(1,n));return e.yLow+(e.yHigh-e.yLow)*s}getRampNormal(e,t){const i=e.yHigh-e.yLow,n=e.axis==="z"?e.maxZ-e.minZ:e.maxX-e.minX;return e.axis==="z"?t.set(0,n,-e.dir*i).normalize():t.set(-e.dir*i,n,0).normalize(),t}movePlayer(e,t,i,n,s,r){const o={grounded:!1,groundNormal:new E(0,1,0),slopeDir:new E,slopeSteepness:0,hitCeiling:!1,wallNormal:null},l=t.length(),c=i*.55,u=Math.max(1,Math.min(6,Math.ceil(l*r/c))),d=r/u;for(let h=0;h<u;h++){const f=t.x*d,v=t.z*d;if(Math.abs(f)>1e-6||Math.abs(v)>1e-6){e.x,e.y,e.z,e.x+=f;const g=this.resolveHorizontal(e,i,n,s,t,"x");g&&!o.wallNormal&&(o.wallNormal=g),e.z+=v;const m=this.resolveHorizontal(e,i,n,s,t,"z");m&&!o.wallNormal&&(o.wallNormal=m);const p=this.resolveOrientedHorizontal(e,i,n,s,t);p&&!o.wallNormal&&(o.wallNormal=p);for(let x=0;x<this.ramps.length;x++){const M=this.ramps[x];if(M.solidUnderneath&&e.x+i>M.minX&&e.x-i<M.maxX&&e.z+i>M.minZ&&e.z-i<M.maxZ){const S=Math.max(M.minX,Math.min(e.x,M.maxX)),C=Math.max(M.minZ,Math.min(e.z,M.maxZ)),A=this.getRampHeightAt(M,S,C);if(e.y<A-s&&e.y+n>M.yLow+.02){const T=e.x+i-M.minX,P=M.maxX-(e.x-i),b=e.z+i-M.minZ,_=M.maxZ-(e.z-i),D=Math.min(T,P,b,_);D===T?(e.x=M.minX-i,t.x>0&&(t.x=0)):D===P?(e.x=M.maxX+i,t.x<0&&(t.x=0)):D===b?(e.z=M.minZ-i,t.z>0&&(t.z=0)):(e.z=M.maxZ+i,t.z<0&&(t.z=0))}}}}e.y+=t.y*d,e.y<=0&&(e.y=0,t.y<0&&(t.y=0),o.grounded=!0,o.groundNormal.set(0,1,0));for(let g=0;g<this.boxes.length;g++){const m=this.boxes[g];e.x+i<=m.min.x||e.x-i>=m.max.x||e.z+i<=m.min.z||e.z-i>=m.max.z||this.resolveBoxVertical(e,t,n,s,m.min.y,m.max.y,o)}for(let g=0;g<this.orientedBoxes.length;g++){const m=this.orientedBoxes[g];this.circleOverlapsOrientedXZ(m,e.x,e.z,i)&&this.resolveBoxVertical(e,t,n,s,m.minY,m.maxY,o)}for(let g=0;g<this.ramps.length;g++){const m=this.ramps[g];if(e.x<m.minX-.15||e.x>m.maxX+.15||e.z<m.minZ-.15||e.z>m.maxZ+.15)continue;const p=this.getRampHeightAt(m,e.x,e.z);e.y<=p+.08&&e.y+s>=p&&t.y<=1.2&&(e.y=p,t.y<0&&(t.y=0),o.grounded=!0,this.getRampNormal(m,o.groundNormal),o.slopeDir.set(o.groundNormal.x,0,o.groundNormal.z),o.slopeSteepness=Math.hypot(o.groundNormal.x,o.groundNormal.z),o.slopeSteepness>.001&&o.slopeDir.divideScalar(o.slopeSteepness))}}return o}resolveHorizontal(e,t,i,n,s,r){let o=null;for(let l=0;l<this.boxes.length;l++){const c=this.boxes[l];if(e.y+i<=c.min.y+.01||e.y>=c.max.y-.01||e.x+t<=c.min.x||e.x-t>=c.max.x||e.z+t<=c.min.z||e.z-t>=c.max.z)continue;const u=c.max.y-e.y;if(u>0&&u<=n&&s.y<=.5&&!this.hasHeadroomConflict(e.x,c.max.y,e.z,t,i,l)){e.y=c.max.y;continue}if(r==="x"){const d=e.x+t-c.min.x,h=c.max.x-(e.x-t);d<h?(e.x=c.min.x-t,s.x>0&&(s.x=0),o=new E(-1,0,0)):(e.x=c.max.x+t,s.x<0&&(s.x=0),o=new E(1,0,0))}else{const d=e.z+t-c.min.z,h=c.max.z-(e.z-t);d<h?(e.z=c.min.z-t,s.z>0&&(s.z=0),o=new E(0,0,-1)):(e.z=c.max.z+t,s.z<0&&(s.z=0),o=new E(0,0,1))}}return o}resolveOrientedHorizontal(e,t,i,n,s){let r=null;for(let o=0;o<this.orientedBoxes.length;o++){const l=this.orientedBoxes[o];if(e.y+i<=l.minY+.01||e.y>=l.maxY-.01)continue;const[c,u]=this.worldToLocalXZ(l,e.x,e.z),d=Math.max(-l.halfX,Math.min(c,l.halfX)),h=Math.max(-l.halfZ,Math.min(u,l.halfZ)),f=c-d,v=u-h,g=f*f+v*v;if(g>=t*t)continue;const m=l.maxY-e.y;if(m>0&&m<=n&&s.y<=.5&&!this.hasHeadroomConflict(e.x,l.maxY,e.z,t,i,-1,o)){e.y=l.maxY;continue}let p=0,x=0,M=0;if(g>1e-8){const T=Math.sqrt(g);p=f/T,x=v/T,M=t-T}else{const T=l.halfX-Math.abs(c),P=l.halfZ-Math.abs(u);T<P?(p=c>=0?1:-1,M=T+t):(x=u>=0?1:-1,M=P+t)}const S=p*l.cosYaw+x*l.sinYaw,C=-p*l.sinYaw+x*l.cosYaw;e.x+=S*M,e.z+=C*M;const A=s.x*S+s.z*C;A<0&&(s.x-=S*A,s.z-=C*A),r=new E(S,0,C)}return r}hasHeadroomConflict(e,t,i,n,s,r,o=-1){for(let l=0;l<this.boxes.length;l++){if(l===r)continue;const c=this.boxes[l];if(e+n*.9>c.min.x&&e-n*.9<c.max.x&&i+n*.9>c.min.z&&i-n*.9<c.max.z&&t+s>c.min.y+.02&&t<c.max.y-.02)return!0}for(let l=0;l<this.orientedBoxes.length;l++){if(l===o)continue;const c=this.orientedBoxes[l];if(t+s>c.minY+.02&&t<c.maxY-.02&&this.circleOverlapsOrientedXZ(c,e,i,n*.9))return!0}return!1}canStandUp(e,t,i){for(let n=0;n<this.boxes.length;n++){const s=this.boxes[n];if(e.x+t*.88>s.min.x&&e.x-t*.88<s.max.x&&e.z+t*.88>s.min.z&&e.z-t*.88<s.max.z&&e.y+i>s.min.y+.02&&e.y<s.max.y-.02)return!1}for(let n=0;n<this.orientedBoxes.length;n++){const s=this.orientedBoxes[n];if(e.y+i>s.minY+.02&&e.y<s.maxY-.02&&this.circleOverlapsOrientedXZ(s,e.x,e.z,t*.88))return!1}return!0}detectWall(e,t,i){const n=e.y+t*.55;let s=null,r=i;for(let o=0;o<this.boxes.length;o++){const l=this.boxes[o];if(!l.wallRunSurface||n<l.min.y+.1||n>l.max.y-.1)continue;const c=Math.max(l.min.x,Math.min(e.x,l.max.x)),u=Math.max(l.min.z,Math.min(e.z,l.max.z)),d=e.x-c,h=e.z-u,f=Math.hypot(d,h);f>.001&&f<r&&(r=f,s=new E(d/f,0,h/f))}for(let o=0;o<this.orientedBoxes.length;o++){const l=this.orientedBoxes[o];if(!l.wallRunSurface||n<l.minY+.1||n>l.maxY-.1)continue;const[c,u]=this.worldToLocalXZ(l,e.x,e.z),d=Math.max(-l.halfX,Math.min(c,l.halfX)),h=Math.max(-l.halfZ,Math.min(u,l.halfZ)),f=c-d,v=u-h,g=Math.hypot(f,v);if(g>.001&&g<r){r=g;const m=(f*l.cosYaw+v*l.sinYaw)/g,p=(-f*l.sinYaw+v*l.cosYaw)/g;s=new E(m,0,p)}}return s}resolveSphere(e,t,i,n){let s=!1;e.y-i<0&&(e.y=i,t.y<0&&(t.y=-t.y*n),s=!0);for(let r=0;r<this.boxes.length;r++){const o=this.boxes[r],l=Math.max(o.min.x,Math.min(e.x,o.max.x)),c=Math.max(o.min.y,Math.min(e.y,o.max.y)),u=Math.max(o.min.z,Math.min(e.z,o.max.z)),d=e.x-l,h=e.y-c,f=e.z-u,v=d*d+h*h+f*f;if(v<i*i){s=!0;const g=Math.sqrt(v);g>1e-5?this.tmpNormal.set(d/g,h/g,f/g):this.tmpNormal.set(0,1,0),e.addScaledVector(this.tmpNormal,i-g);const m=t.dot(this.tmpNormal);m<0&&t.addScaledVector(this.tmpNormal,-(1+n)*m)}}for(let r=0;r<this.orientedBoxes.length;r++){const o=this.orientedBoxes[r],[l,c]=this.worldToLocalXZ(o,e.x,e.z),u=Math.max(-o.halfX,Math.min(l,o.halfX)),d=Math.max(o.minY,Math.min(e.y,o.maxY)),h=Math.max(-o.halfZ,Math.min(c,o.halfZ)),f=l-u,v=e.y-d,g=c-h,m=f*f+v*v+g*g;if(m<i*i){s=!0;const p=Math.sqrt(m);if(p>1e-5){const M=f/p,S=g/p;this.tmpNormal.set(M*o.cosYaw+S*o.sinYaw,v/p,-M*o.sinYaw+S*o.cosYaw)}else this.tmpNormal.set(0,1,0);e.addScaledVector(this.tmpNormal,i-p);const x=t.dot(this.tmpNormal);x<0&&t.addScaledVector(this.tmpNormal,-(1+n)*x)}}for(let r=0;r<this.ramps.length;r++){const o=this.ramps[r];if(e.x+i>o.minX&&e.x-i<o.maxX&&e.z+i>o.minZ&&e.z-i<o.maxZ){const l=this.getRampHeightAt(o,e.x,e.z);if(e.y-i<l&&e.y+i>l-.6&&t.y<0){e.y=l+i,this.getRampNormal(o,this.tmpNormal);const c=t.dot(this.tmpNormal);c<0&&t.addScaledVector(this.tmpNormal,-(1+n)*c),s=!0}}}return s}raycastWorld(e,t,i,n=!1,s){let r=i,o=0,l=1,c=0,u=!1;if(!n&&t.y<-1e-5&&e.y>0){const d=-e.y/t.y;d>0&&d<r&&(r=d,o=0,l=1,c=0,u=!0)}for(let d=0;d<this.boxes.length;d++){const h=this.boxes[d];if(n&&!h.grappleable)continue;const f=this.intersectBox(e,t,h.min,h.max,r,this.tmpNormal);f!==null&&f<r&&(r=f,o=this.tmpNormal.x,l=this.tmpNormal.y,c=this.tmpNormal.z,u=!0)}for(let d=0;d<this.orientedBoxes.length;d++){const h=this.orientedBoxes[d];if(n&&!h.grappleable)continue;const[f,v]=this.worldToLocalXZ(h,e.x,e.z);this.tmpLocalOrigin.set(f,e.y,v),this.tmpLocalDir.set(t.x*h.cosYaw-t.z*h.sinYaw,t.y,t.x*h.sinYaw+t.z*h.cosYaw),this.tmpLocalMin.set(-h.halfX,h.minY,-h.halfZ),this.tmpLocalMax.set(h.halfX,h.maxY,h.halfZ);const g=this.intersectBox(this.tmpLocalOrigin,this.tmpLocalDir,this.tmpLocalMin,this.tmpLocalMax,r,this.tmpLocalNormal);g!==null&&g<r&&(r=g,o=this.tmpLocalNormal.x*h.cosYaw+this.tmpLocalNormal.z*h.sinYaw,l=this.tmpLocalNormal.y,c=-this.tmpLocalNormal.x*h.sinYaw+this.tmpLocalNormal.z*h.cosYaw,u=!0)}for(let d=0;d<this.ramps.length;d++){const h=this.ramps[d];this.tmpLocalMin.set(h.minX,h.yLow,h.minZ),this.tmpLocalMax.set(h.maxX,h.yHigh+.1,h.maxZ);const f=this.intersectBox(e,t,this.tmpLocalMin,this.tmpLocalMax,r,this.tmpNormal);if(f!==null){const g=Math.min(r-f,22);for(let m=0;m<=16;m++){const p=f+m/16*g;if(this.tmpPoint.copy(e).addScaledVector(t,p),this.tmpPoint.x>=h.minX&&this.tmpPoint.x<=h.maxX&&this.tmpPoint.z>=h.minZ&&this.tmpPoint.z<=h.maxZ){const x=this.getRampHeightAt(h,this.tmpPoint.x,this.tmpPoint.z);if(this.tmpPoint.y<=x+.08&&p<r){r=p,this.getRampNormal(h,this.tmpLocalNormal),o=this.tmpLocalNormal.x,l=this.tmpLocalNormal.y,c=this.tmpLocalNormal.z,u=!0;break}}}}}return u?s?(s.distance=r,s.point.copy(e).addScaledVector(t,r),s.normal.set(o,l,c),s.dynamicTarget=void 0,s):{distance:r,point:e.clone().addScaledVector(t,r),normal:new E(o,l,c)}:null}hasLineOfSight(e,t){this.tmpLosDir.subVectors(t,e);const i=this.tmpLosDir.length();if(i<.05)return!0;this.tmpLosDir.divideScalar(i);const n=this.raycastWorld(e,this.tmpLosDir,i,!1,this.tmpLosHit);return!n||n.distance>=i-.55}raycastGrapple(e,t,i,n){let s,r=i,o=n;for(let c=0;c<this.dynamicGrappleTargets.length;c++){const u=this.dynamicGrappleTargets[c],d=this.tmpPoint.subVectors(u.position,e),h=d.dot(t);if(h<3||h>i)continue;const f=d.lengthSq()-h*h,v=u.radius+n*(.65+h/i);if(f<=v*v){const g=Math.sqrt(Math.max(0,f));(g<o||!s)&&(o=g,r=h,s=u)}}const l=this.raycastWorld(e,t,i,!0);return s&&(!l||r<l.distance+4)?{distance:r,point:s.position.clone(),normal:new E(0,-1,0),dynamicTarget:s}:l&&l.point.y>.95?l:null}intersectBox(e,t,i,n,s,r){let o=0,l=s,c=-1,u=0;if(Math.abs(t.x)<1e-8){if(e.x<i.x||e.x>n.x)return null}else{const d=1/t.x;let h=(i.x-e.x)*d,f=(n.x-e.x)*d,v=-1;if(h>f){const g=h;h=f,f=g,v=1}if(h>o&&(o=h,c=0,u=v),f<l&&(l=f),o>l)return null}if(Math.abs(t.y)<1e-8){if(e.y<i.y||e.y>n.y)return null}else{const d=1/t.y;let h=(i.y-e.y)*d,f=(n.y-e.y)*d,v=-1;if(h>f){const g=h;h=f,f=g,v=1}if(h>o&&(o=h,c=1,u=v),f<l&&(l=f),o>l)return null}if(Math.abs(t.z)<1e-8){if(e.z<i.z||e.z>n.z)return null}else{const d=1/t.z;let h=(i.z-e.z)*d,f=(n.z-e.z)*d,v=-1;if(h>f){const g=h;h=f,f=g,v=1}if(h>o&&(o=h,c=2,u=v),f<l&&(l=f),o>l)return null}return c===-1?e.x>=i.x&&e.x<=n.x&&e.y>=i.y&&e.y<=n.y&&e.z>=i.z&&e.z<=n.z?(r.copy(t).negate(),.001):null:o<=.001?null:(r.set(c===0?u:0,c===1?u:0,c===2?u:0),o)}isVolumeBlocked(e,t,i){for(let n=0;n<this.boxes.length;n++){const s=this.boxes[n];if(e.x+t>s.min.x&&e.x-t<s.max.x&&e.z+t>s.min.z&&e.z-t<s.max.z&&e.y+i>s.min.y+.05&&e.y<s.max.y-.05)return!0}for(let n=0;n<this.orientedBoxes.length;n++){const s=this.orientedBoxes[n];if(e.y+i>s.minY+.05&&e.y<s.maxY-.05&&this.circleOverlapsOrientedXZ(s,e.x,e.z,t))return!0}for(let n=0;n<this.ramps.length;n++){const s=this.ramps[n];if(s.solidUnderneath&&e.x+t>s.minX&&e.x-t<s.maxX&&e.z+t>s.minZ&&e.z-t<s.maxZ){const r=Math.max(s.minX,Math.min(e.x,s.maxX)),o=Math.max(s.minZ,Math.min(e.z,s.maxZ)),l=this.getRampHeightAt(s,r,o);if(e.y<l-.2&&e.y+i>s.yLow+.05)return!0}}return!1}pushOutOfSolids(e,t,i){for(let n=0;n<this.boxes.length;n++){const s=this.boxes[n];if(e.x+t<=s.min.x||e.x-t>=s.max.x||e.z+t<=s.min.z||e.z-t>=s.max.z||e.y+i<=s.min.y+.05||e.y>=s.max.y-.05)continue;const r=e.x+t-s.min.x,o=s.max.x-(e.x-t),l=e.z+t-s.min.z,c=s.max.z-(e.z-t),u=s.max.y-e.y,d=Math.min(r,o,l,c,u);d===u&&u<2.2?e.y=s.max.y:d===r?e.x=s.min.x-t-.05:d===o?e.x=s.max.x+t+.05:d===l?e.z=s.min.z-t-.05:e.z=s.max.z+t+.05}for(let n=0;n<this.orientedBoxes.length;n++){const s=this.orientedBoxes[n];if(e.y+i<=s.minY+.05||e.y>=s.maxY-.05||!this.circleOverlapsOrientedXZ(s,e.x,e.z,t))continue;const[r,o]=this.worldToLocalXZ(s,e.x,e.z),l=r+t+s.halfX,c=s.halfX-(r-t),u=o+t+s.halfZ,d=s.halfZ-(o-t),h=s.maxY-e.y,f=Math.min(l,c,u,d,h);if(f===h&&h<2.2)e.y=s.maxY;else{let v=0,g=0;f===l?v=-(l+.05):f===c?v=c+.05:f===u?g=-(u+.05):g=d+.05,e.x+=v*s.cosYaw+g*s.sinYaw,e.z+=-v*s.sinYaw+g*s.cosYaw}}for(let n=0;n<this.ramps.length;n++){const s=this.ramps[n];if(!s.solidUnderneath||e.x+t<=s.minX||e.x-t>=s.maxX||e.z+t<=s.minZ||e.z-t>=s.maxZ)continue;const r=Math.max(s.minX,Math.min(e.x,s.maxX)),o=Math.max(s.minZ,Math.min(e.z,s.maxZ)),l=this.getRampHeightAt(s,r,o);if(e.y<l-.35&&e.y+i>s.yLow+.05){const c=e.x+t-s.minX,u=s.maxX-(e.x-t),d=e.z+t-s.minZ,h=s.maxZ-(e.z-t),f=l-e.y,v=Math.min(c,u,d,h,f);v===f&&f<1.35?e.y=l:v===c?e.x=s.minX-t-.05:v===u?e.x=s.maxX+t+.05:v===d?e.z=s.minZ-t-.05:e.z=s.maxZ+t+.05}}}getGroundHeightUnder(e,t,i){let n=0;for(let s=0;s<this.boxes.length;s++){const r=this.boxes[s];e>=r.min.x&&e<=r.max.x&&t>=r.min.z&&t<=r.max.z&&r.max.y<=i&&r.max.y>n&&(n=r.max.y)}for(let s=0;s<this.orientedBoxes.length;s++){const r=this.orientedBoxes[s],[o,l]=this.worldToLocalXZ(r,e,t);Math.abs(o)<=r.halfX&&Math.abs(l)<=r.halfZ&&r.maxY<=i&&r.maxY>n&&(n=r.maxY)}for(let s=0;s<this.ramps.length;s++){const r=this.ramps[s];if(e>=r.minX&&e<=r.maxX&&t>=r.minZ&&t<=r.maxZ){const o=this.getRampHeightAt(r,e,t);o<=i&&o>n&&(n=o)}}return n}}function ig(a,e,t,i){const n=new rt,s=new Mm,r=ti({baseColor:Z.paperCream,inkColor:Z.inkBlue,hatchScale:2.2}),o=ti({baseColor:Z.paperWarmTint,inkColor:Z.inkBlue,hatchScale:2.6}),l=ti({baseColor:Z.pencilOrange,inkColor:Z.inkBlue,hatchScale:2.8}),c=ti({baseColor:Z.pencilWood,inkColor:Z.inkBlue,hatchScale:2.9}),u=ti({baseColor:Z.pencilPink,inkColor:Z.inkBlue,hatchScale:2.6}),d=ti({baseColor:Z.pickupGreen,inkColor:Z.inkBlue,hatchScale:3.1,worldSpaceHatch:!1}),h={overshootScale:t,constructionRatio:i,jitterAmount:.02},f=new dt({map:Cl(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),v=($,te,ie,he,J,de=0)=>{const L=new yi(he,J),We=new Ge(L,f);We.rotation.order="YXZ",We.rotation.y=de,We.rotation.x=-Math.PI/2,We.position.set($,te+.02,ie),n.add(We)},g=($,te,ie,he,J,de,L=r,We=!0,Re=!0,De=!0,Ee=Z.inkBlue,tt)=>{const Ae=new ot(he,J,de),R=new Ge(Ae,L);return R.position.set($,te,ie),n.add(R),De&&s.addMesh(R,Ee,h),a.addBox($-he/2,te-J/2,ie-de/2,$+he/2,te+J/2,ie+de/2,We,Re,tt),R},m=($,te,ie,he,J,de,L=r,We=Z.inkBlue)=>{const Re=new Ge(new ot(he,J,de),L);return Re.position.set($,te,ie),n.add(Re),s.addMesh(Re,We,h),Re},p=($,te,ie,he,J,de,L,We,Re=o,De=!0)=>{const Ee=te-$,tt=he-ie,Ae=de-J,R=new Ve;let y;if(L==="z"){const le=We>0?ie:he,ne=We>0?he:ie;y=[$,J,le,te,J,le,te,de,ne,$,J,le,te,de,ne,$,de,ne,$,J,ne,te,J,ne,te,de,ne,$,J,ne,te,de,ne,$,de,ne,$,J,le,$,de,ne,$,J,ne,te,J,le,te,J,ne,te,de,ne]}else{const le=We>0?$:te,ne=We>0?te:$;y=[le,J,ie,ne,de,ie,ne,de,he,le,J,ie,ne,de,he,le,J,he,ne,J,ie,ne,de,ie,ne,de,he,ne,J,ie,ne,de,he,ne,J,he,le,J,ie,ne,J,ie,ne,de,ie,le,J,he,ne,de,he,ne,J,he]}R.setAttribute("position",new Ie(y,3)),R.computeVertexNormals();const H=ti({baseColor:Re===l?Z.pencilOrange:Z.paperWarmTint,inkColor:Z.inkBlue,hatchScale:2.5,doubleSided:!0}),j=new Ge(R,H);n.add(j),s.addMesh(j,Z.inkBlue,h);const ee=[],Y=Math.max(4,Math.floor(Math.max(Ee,tt)/1.1));for(let le=1;le<Y;le++){const ne=le/Y,Xe=J+Ae*ne+.02;if(L==="z"){const ae=We>0?ie+tt*ne:he-tt*ne;ee.push($+.1,Xe,ae,te-.1,Xe,ae)}else{const ae=We>0?$+Ee*ne:te-Ee*ne;ee.push(ae,Xe,ie+.1,ae,Xe,he-.1)}}const Te=new Ve;Te.setAttribute("position",new Ie(ee,3)),n.add(new pt(Te,new ct({color:Z.inkBlue,transparent:!0,opacity:.45}))),a.addRamp({minX:$,maxX:te,minZ:ie,maxZ:he,yLow:J,yHigh:de,axis:L,dir:We,solidUnderneath:De})},x=new Ge(new Gs(210,16,12),new dt({color:Z.paperCream,side:Nt,depthWrite:!1}));n.add(x);const M=new yi(118,118),S=new Ge(M,r);S.rotation.x=-Math.PI/2,n.add(S);const C=[];for(let $=-54;$<=54;$+=6)C.push(-54,.02,$,54,.02,$),C.push($,.02,-54,$,.02,54);const A=new Ve;A.setAttribute("position",new Ie(C,3)),n.add(new pt(A,new ct({color:Z.inkBlue,transparent:!0,opacity:.18})));const T=[[0,10,-56,114,20,4],[0,10,56,114,20,4],[-56,10,0,4,20,114],[56,10,0,4,20,114]];for(const[$,te,ie,he,J,de]of T)g($,te,ie,he,J,de,r,!0,!0,!0);const P=[[-70,-45,16,30,16],[-42,-70,20,36,14],[12,-72,24,32,16],[58,-66,18,28,18],[72,18,16,34,22],[-72,26,18,29,20],[35,72,22,31,16],[-28,72,18,27,16]];for(const[$,te,ie,he,J]of P){m($,he/2,te,ie,he,J,o);const de=[],L=Math.floor(he/4.5);for(let Re=1;Re<L;Re++){const De=Re*4.2;de.push($-ie*.3,De,te+J/2+.05,$-ie*.1,De,te+J/2+.05),de.push($+ie*.1,De,te+J/2+.05,$+ie*.3,De,te+J/2+.05)}const We=new Ve;We.setAttribute("position",new Ie(de,3)),n.add(new pt(We,new ct({color:Z.inkBlue,opacity:.4,transparent:!0})))}g(-7,2.1,-2,4.5,4.2,12,r,!0,!0),g(7,2.1,-2,4.5,4.2,12,r,!0,!0),g(0,4.4,-2,18.5,.9,12,o,!0,!0),v(0,0,-2,16,11),p(-2.5,2.5,4,12,0,4.85,"z",-1),p(-2.5,2.5,-16,-8,0,4.85,"z",1);{const he=Math.cos(.25),J=-Math.sin(.25),de=14.5,L=.85,We=new Ge(new wt(L,L,de,6),c);We.rotation.z=Math.PI/2,We.rotation.y=.25,We.position.set(-14,L,18),n.add(We),s.addMesh(We,Z.inkBlue,h);const Re=new Ge(new wt(L*.98,L*.98,1.8,6),u);Re.rotation.z=Math.PI/2,Re.rotation.y=.25,Re.position.set(-14-he*(de/2+.9),L,18-J*(de/2+.9)),n.add(Re),s.addMesh(Re,Z.inkBlue,h);const De=new Ge(new Ki(L,2.4,6),o);De.rotation.z=-Math.PI/2,De.rotation.y=.25,De.position.set(-14+he*(de/2+1.2),L,18+J*(de/2+1.2)),n.add(De),s.addMesh(De,Z.inkBlue,h),v(-14+he*.25,0,18+J*.25,18.2,2,.25),a.addOrientedBox(-14-he*.9,0,18-J*.9,16.3,1.22,1.66,.25,!1,!1,"giant-pencil"),a.addOrientedBox(-14-he*.9,1.22,18-J*.9,16.3,.36,.96,.25,!1,!1,"giant-pencil"),a.addOrientedBox(-14+he*7.85,.25,18+J*7.85,1.2,1.07,1,.25,!1,!1,"giant-pencil"),a.addOrientedBox(-14+he*9.02,.5,18+J*9.02,1.15,.58,.44,.25,!1,!1,"giant-pencil")}const b=0,_=-31;g(b,4.6,_,16,.7,10,o,!0,!1),g(-2.1,9.2,-31.4,11.8,.7,9.2,o,!0,!1),g(5.3,9.2,-35.1,3,.7,1.8,o,!0,!1),g(.65,13.8,-31.5,7.7,.7,8,o,!0,!1),g(-4.95,13.8,-34.9,3.5,.7,1.8,o,!0,!1);for(const $ of[-7.2,7.2])for(const te of[-4.2,4.2])g(b+$,7.2,_+te,.7,14.4,.7,r,!0,!1);p(-6.5,-3.2,-26,-17.5,0,4.95,"z",-1),p(3.9,6.7,-34.2,-26.8,4.95,9.55,"z",-1),p(-6.7,-3.4,-34,-27.2,9.55,14.15,"z",-1);const D=[];for(const $ of[0,4.6,9.2])D.push(b-7.2,$+.4,_+4.2,b+7.2,$+4.4,_+4.2,b+7.2,$+.4,_+4.2,b-7.2,$+4.4,_+4.2,b-7.2,$+.4,_-4.2,b+7.2,$+4.4,_-4.2,b+7.2,$+.4,_-4.2,b-7.2,$+4.4,_-4.2);const U=new Ve;U.setAttribute("position",new Ie(D,3)),n.add(new pt(U,new ct({color:Z.inkBlue}))),g(b+3.5,19.5,_-2,1.3,12,1.3,l,!0,!1),g(b+3.5,24.8,_+6.5,1.2,1.1,22,l,!0,!1,!0,Z.inkBlue,"crane-jib"),g(b+3.5,24.4,_-6,2.2,1.8,3,r,!0,!1),g(-28,3,-14,14,6,14,r,!0,!0),g(-28,3,10,14,6,14,r,!0,!0),g(-28,6.2,-2,12,.9,10,o,!0,!0),g(-30,8.8,-15,10,5.6,10,r,!0,!0),g(-33,13.5,-16,6,4.2,6,o,!0,!0),p(-29,-25,17,26.5,0,6,"z",-1),p(-25,-21.5,-19.5,-9.5,6,11.6,"z",-1),g(-23.25,11.25,-20.5,3.5,.7,2,o,!0,!1),g(-26,6.9,10,2.6,1.4,2.6,o,!0,!1),g(-30,12.3,-12,2.2,1.2,1.8,o,!0,!1),g(28,3.4,-8,15,6.8,18,r,!0,!0),g(28,3,18,13,6,13,r,!0,!0),g(30,9.4,-10,10,5.2,11,o,!0,!0),p(16.5,20.5,-15,-2,0,6.8,"z",-1),p(25,29,24.5,34,0,6,"z",-1),g(28,6.2,5,7,.8,11,o,!0,!0);const N=29,B=18;for(const $ of[-1.6,1.6])for(const te of[-1.6,1.6])g(N+$,8.1,B+te,.4,4.2,.4,r,!0,!1);const G=new Ge(new wt(2.5,2.5,4,10),o);G.position.set(N,12.1,B),n.add(G),s.addMesh(G,Z.inkBlue,h);const z=new Ge(new Ki(2.7,1.6,10),r);z.position.set(N,14.9,B),n.add(z),s.addMesh(z,Z.inkBlue,h),a.addBox(N-2.6,9.8,B-2.6,N+2.6,15.5,B+2.6,!0,!0,"water-tower"),g(-16.5,9.3,-23.5,19,.85,3.2,l,!0,!1,!0,Z.inkBlue,"pencil-bridge-1"),g(16,11.2,-19.5,19.5,.85,3,l,!0,!1,!0,Z.inkBlue,"pencil-bridge-2"),g(0,7.6,18,26,.85,3.2,l,!0,!1,!0,Z.inkBlue,"pencil-bridge-3"),p(-18.5,-13,16.5,19.5,6,8,"x",1,l),p(13,18.5,16.5,19.5,6,8,"x",-1,l);const X=[[-16,7.2,-3,1,8,14],[16,7.2,2,1,8,14],[-12,6.2,34,14,7.5,1],[14,6.2,34,14,7.5,1]];for(const[$,te,ie,he,J,de]of X)g($,te,ie,he,J,de,r,!0,!0,!0,Z.inkBlue,"billboard"),g($,1.6,ie,Math.min(he,1),3.2,Math.min(de,1),o,!1,!1);const O=[[-9.5,1.2,11,2.4],[11,1.1,-13,2.2],[12.5,1.4,24,2.8],[0,5.8,-2,1.9],[-25,7,-2,2],[28,7.8,-4,2],[0,1.1,35,2.2]];for(const[$,te,ie,he]of O){g($,te,ie,he,he,he,o,!0,!1),v($,te-he/2,ie,he*1.45,he*1.45);const J=he/2+.02,de=[$-J+.15,te-J+.15,ie+J,$+J-.15,te+J-.15,ie+J,$+J-.15,te-J+.15,ie+J,$-J+.15,te+J-.15,ie+J,$-J+.15,te-J+.15,ie-J,$+J-.15,te+J-.15,ie-J,$+J-.15,te-J+.15,ie-J,$-J+.15,te+J-.15,ie-J],L=new Ve;L.setAttribute("position",new Ie(de,3)),n.add(new pt(L,new ct({color:Z.inkBlue,opacity:.65,transparent:!0})))}const oe=[[-19,28],[19,28],[-19,-24],[19,-24]];for(const[$,te]of oe)g($,6.5,te,.55,13,.55,r,!0,!1),g($,12.6,te,3.2,.35,.35,r,!0,!1),v($,0,te,2,2);const pe=[-19,12.6,28,19,12.6,28,-19,12.6,-24,19,12.6,-24,-19,12.6,28,-19,12.6,-24,19,12.6,28,19,12.6,-24],we=new Ve;we.setAttribute("position",new Ie(pe,3)),n.add(new pt(we,new ct({color:Z.inkBlue,opacity:.72,transparent:!0}))),n.add(s.buildGroup());const Fe=[],st=[[-38,36,-42,1.3],[22,40,-48,1.6],[45,34,-12,1.1],[-46,38,15,1.4],[10,42,46,1.5],[-22,35,44,1.1],[42,39,36,1.3],[0,44,-18,1.2]];for(const[$,te,ie,he]of st){const J=sg();J.position.set($,te,ie),J.scale.setScalar(he),n.add(J),Fe.push(J)}const K=[],ce=[{cx:0,cz:-4,rx:28,rz:24,alt:21.5,speed:.38,phase:0},{cx:-6,cz:4,rx:34,rz:18,alt:24.5,speed:-.32,phase:2.1},{cx:6,cz:-10,rx:24,rz:32,alt:19.5,speed:.44,phase:4.2},{cx:0,cz:0,rx:38,rz:36,alt:27,speed:-.28,phase:1}];for(let $=0;$<ce.length;$++){const te=ce[$],ie=ng();n.add(ie);const he={id:`paper-plane-${$}`,position:new E(te.cx,te.alt,te.cz),radius:2.2};a.registerDynamicGrappleTarget(he),K.push({group:ie,target:he,centerX:te.cx,centerZ:te.cz,radiusX:te.rx,radiusZ:te.rz,altitude:te.alt,speed:te.speed,phase:te.phase})}e.playerStart.set(0,.2,26),e.addSpawn(-36,.2,-32),e.addSpawn(36,.2,-34),e.addSpawn(-40,.2,30),e.addSpawn(38,.2,32),e.addSpawn(0,.2,-44),e.addSpawn(-28,.2,-2),e.addSpawn(22,.2,4),e.addSpawn(-14,.2,-28),e.addSpawn(14,.2,-28),e.addSpawn(-28,6.8,-2,!0,!1),e.addSpawn(-30,11.8,-15,!0,!0),e.addSpawn(-28,6.2,14,!0,!1),e.addSpawn(30,12.2,-10,!0,!0),e.addSpawn(28,6.8,5,!0,!1),e.addSpawn(24,6.2,18,!0,!1),e.addSpawn(0,5.1,-31,!0,!1),e.addSpawn(-2,9.7,-31,!0,!0),e.addSpawn(0,5,-2,!0,!1),e.addWaypoint(0,.2,10),e.addWaypoint(0,.2,-14),e.addWaypoint(-15,.2,0),e.addWaypoint(15,.2,0),e.addWaypoint(-18,.2,-20),e.addWaypoint(18,.2,-20),e.addWaypoint(-28,6.8,-2),e.addWaypoint(28,6.8,5),e.addWaypoint(-16,9.9,-23.5),e.addWaypoint(16,11.8,-19.5);const be=[[0,5.2,-2],[0,14.5,-31],[-28,6.9,-2],[28,6.9,5]],fe=[];for(const[$,te,ie]of be){e.addPickupPad($,te,ie);const he=new rt,J=new Ge(new ot(.75,.75,.75),d);he.add(J),he.add(Ws(J.geometry,Z.inkBlue)),he.position.set($,te+.85,ie),n.add(he),fe.push(he);const de=e.pickupPads[e.pickupPads.length-1];de.mesh=he}return{root:n,paperAirplanes:K,clouds:Fe,pickupMeshes:fe}}function ng(a){const e=new rt,t=new Float32Array([0,0,1.4,-1.15,.16,-1,-.12,.05,-.9,0,0,1.4,.12,.05,-.9,1.15,.16,-1,0,0,1.4,-.12,.05,-.9,0,-.34,-.9,0,0,1.4,0,-.34,-.9,.12,.05,-.9]),i=new Ve;i.setAttribute("position",new Lt(t,3)),i.computeVertexNormals();const n=ti({baseColor:Z.paperCream,inkColor:Z.inkBlue,doubleSided:!0,worldSpaceHatch:!1}),s=new Ge(i,n);e.add(s);const r=new Float32Array([0,0,1.4,-1.15,.16,-1,-1.15,.16,-1,-.12,.05,-.9,-.12,.05,-.9,0,0,1.4,0,0,1.4,1.15,.16,-1,1.15,.16,-1,.12,.05,-.9,.12,.05,-.9,0,0,1.4,0,0,1.4,0,-.34,-.9,0,-.34,-.9,-.12,.05,-.9,0,-.34,-.9,.12,.05,-.9]),o=new Ve;return o.setAttribute("position",new Lt(r,3)),e.add(new pt(o,new ct({color:Z.inkBlue}))),e.scale.setScalar(1.35),e}function sg(){const a=new rt,e=[],t=[{x:-2.2,y:.2,r:1.4},{x:-.6,y:.9,r:1.9},{x:1.3,y:.6,r:1.6},{x:2.6,y:-.1,r:1.1}];for(const n of t)for(let r=0;r<12;r++){const o=r/12*Math.PI*1.35-.15,l=(r+1)/12*Math.PI*1.35-.15;e.push(n.x+Math.cos(o)*n.r,n.y+Math.sin(o)*n.r,0,n.x+Math.cos(l)*n.r,n.y+Math.sin(l)*n.r,0)}e.push(-3.7,-.5,0,3.8,-.5,0);for(let n=-3;n<=3;n+=.65)e.push(n,-.5,0,n-.35,-.95,0);const i=new Ve;return i.setAttribute("position",new Ie(e,3)),a.add(new pt(i,new ct({color:Z.inkBlue,transparent:!0,opacity:.45}))),a}class Ho{spawnPoints=[];waypoints=[];pickupPads=[];playerStart=new E(0,.2,24);tmpFrom=new E;tmpWp=new E;addSpawn(e,t,i,n=!1,s=!1){const r=new E(e,t,i);this.spawnPoints.push({position:r,isElevated:n,isSniperSpot:s}),this.waypoints.push(r.clone())}addWaypoint(e,t,i){this.waypoints.push(new E(e,t,i))}addPickupPad(e,t,i){this.pickupPads.push({position:new E(e,t,i),cooldown:0,active:!0})}findNextWaypoint(e,t,i){let n=null,s=1/0;this.tmpFrom.set(e.x,e.y+1,e.z);for(let r=0;r<this.waypoints.length;r++){const o=this.waypoints[r],l=e.distanceTo(o);if(l<2.5||l>30||o.y-e.y>4.2)continue;let u=o.distanceTo(t)+l*.45;i&&(this.tmpWp.set(o.x,o.y+1,o.z),i.hasLineOfSight(this.tmpFrom,this.tmpWp)||(u+=28)),u<s&&(s=u,n=o)}return n}}class ag{scene;collision=new zo;nav=new Ho;paperAirplanes=[];clouds=[];districtRoot=null;debugGroup=null;debugVisible=!1;timeAccum=0;constructor(e,t){this.scene=e,this.rebuildDistrict(t)}rebuildDistrict(e){this.districtRoot&&this.scene.remove(this.districtRoot),this.collision=new zo,this.nav=new Ho;const t=bl[e],i=ig(this.collision,this.nav,t.overshootScale,t.constructionLineRatio);this.districtRoot=i.root,this.paperAirplanes=i.paperAirplanes,this.clouds=i.clouds;for(let n=0;n<this.clouds.length;n++)this.clouds[n].visible=n<t.doodleClouds;this.scene.add(this.districtRoot),this.debugVisible&&this.buildDebugOverlay()}update(e,t){this.timeAccum+=e;for(let i=0;i<this.paperAirplanes.length;i++){const n=this.paperAirplanes[i],s=this.timeAccum*n.speed+n.phase,r=n.centerX+Math.cos(s)*n.radiusX,o=n.centerZ+Math.sin(s)*n.radiusZ,l=n.altitude+Math.sin(s*2.1)*1.4,c=-Math.sin(s)*n.radiusX*n.speed,u=Math.cos(s)*n.radiusZ*n.speed;n.group.position.set(r,l,o),n.group.lookAt(r+c,l,o+u),n.group.rotateZ(-Math.sign(n.speed)*.22),n.target.position.set(r,l,o)}for(let i=0;i<this.clouds.length;i++){const n=this.clouds[i];n.visible&&n.lookAt(t.position.x,n.position.y,t.position.z)}for(let i=0;i<this.nav.pickupPads.length;i++){const n=this.nav.pickupPads[i];n.active?n.mesh&&(n.mesh.rotation.y+=e*1.6,n.mesh.position.y=n.position.y+.85+Math.sin(this.timeAccum*2.8+i)*.18):(n.cooldown-=e,n.cooldown<=0&&(n.active=!0,n.mesh&&(n.mesh.visible=!0)))}}resetPickups(){for(const e of this.nav.pickupPads)e.active=!0,e.cooldown=0,e.mesh&&(e.mesh.visible=!0)}toggleCollisionDebug(){return this.debugVisible=!this.debugVisible,this.debugVisible?this.buildDebugOverlay():this.debugGroup&&(this.scene.remove(this.debugGroup),this.debugGroup=null),this.debugVisible}buildDebugOverlay(){this.debugGroup&&this.scene.remove(this.debugGroup);const e=new rt,t=new ct({color:Z.inkRed});for(const i of this.collision.boxes){const n=new E().subVectors(i.max,i.min),s=new E().addVectors(i.min,i.max).multiplyScalar(.5),r=new ot(n.x,n.y,n.z),o=new pt(new Tn(r),t);o.position.copy(s),e.add(o),r.dispose()}for(const i of this.collision.orientedBoxes){const n=new ot(i.halfX*2,i.maxY-i.minY,i.halfZ*2),s=new pt(new Tn(n),t);s.position.set(i.centerX,(i.minY+i.maxY)*.5,i.centerZ),s.rotation.y=i.yaw,e.add(s),n.dispose()}this.debugGroup=e,this.scene.add(e)}}class rg{ctx=null;masterGain=null;sfxGain=null;musicGain=null;noiseBuffer=null;settings;musicPlaying=!1;beatTimer=0;beatStep=0;constructor(e){this.settings=e}unlock(){try{if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.masterGain=this.ctx.createGain(),this.sfxGain=this.ctx.createGain(),this.musicGain=this.ctx.createGain(),this.sfxGain.connect(this.masterGain),this.musicGain.connect(this.masterGain),this.masterGain.connect(this.ctx.destination),this.noiseBuffer=this.createNoiseBuffer(this.ctx),this.syncVolumes()}this.ctx.state==="suspended"&&this.ctx.resume()}catch{}}syncVolumes(){if(!this.ctx||!this.masterGain||!this.sfxGain||!this.musicGain)return;const e=this.ctx.currentTime;this.masterGain.gain.setTargetAtTime(this.settings.data.masterVolume,e,.02),this.sfxGain.gain.setTargetAtTime(this.settings.data.sfxVolume,e,.02),this.musicGain.gain.setTargetAtTime(this.settings.data.musicVolume*.4,e,.03)}setMusicActive(e){this.musicPlaying=e}update(e){if(!this.musicPlaying||!this.ctx||this.ctx.state!=="running"||this.settings.data.musicVolume<=.01||this.settings.data.masterVolume<=.01)return;const t=.145;for(this.beatTimer+=e;this.beatTimer>=t;)this.beatTimer-=t,this.playBeatStep(this.beatStep%16),this.beatStep=(this.beatStep+1)%16}createNoiseBuffer(e){const t=e.sampleRate*1,i=e.createBuffer(1,t,e.sampleRate),n=i.getChannelData(0);for(let s=0;s<t;s++)n[s]=Math.random()*2-1;return i}playBeatStep(e){if(!this.ctx||!this.musicGain)return;const t=this.ctx.currentTime;if(e===0||e===6||e===8||e===14){const s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type="triangle",s.frequency.setValueAtTime(115,t),s.frequency.exponentialRampToValueAtTime(42,t+.09),r.gain.setValueAtTime(.28,t),r.gain.exponentialRampToValueAtTime(.001,t+.11),s.connect(r),r.connect(this.musicGain),s.start(t),s.stop(t+.12)}if(e%2===1&&this.noiseBuffer){const s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const r=this.ctx.createBiquadFilter();r.type="highpass",r.frequency.value=5200;const o=this.ctx.createGain();o.gain.setValueAtTime(e%4===2?.09:.05,t),o.gain.exponentialRampToValueAtTime(.001,t+.035),s.connect(r),r.connect(o),o.connect(this.musicGain),s.start(t),s.stop(t+.04)}const n=[55,0,55,65.4,0,73.4,55,0,61.7,0,65.4,0,82.4,73.4,65.4,0][e];if(n>0){const s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type="sawtooth",s.frequency.setValueAtTime(n,t);const o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.value=340,r.gain.setValueAtTime(.14,t),r.gain.exponentialRampToValueAtTime(.001,t+.12),s.connect(o),o.connect(r),r.connect(this.musicGain),s.start(t),s.stop(t+.13)}}tone(e,t,i,n,s){if(!(!this.ctx||!this.sfxGain||this.ctx.state!=="running"))try{const r=this.ctx.currentTime,o=this.ctx.createOscillator(),l=this.ctx.createGain();o.type=n,o.frequency.setValueAtTime(Math.max(20,e),r),o.frequency.exponentialRampToValueAtTime(Math.max(20,t),r+i),l.gain.setValueAtTime(s,r),l.gain.exponentialRampToValueAtTime(.001,r+i),o.connect(l),l.connect(this.sfxGain),o.start(r),o.stop(r+i+.01)}catch{}}noise(e,t,i,n){if(!(!this.ctx||!this.sfxGain||!this.noiseBuffer||this.ctx.state!=="running"))try{const s=this.ctx.currentTime,r=this.ctx.createBufferSource();r.buffer=this.noiseBuffer;const o=this.ctx.createBiquadFilter();o.type=t,o.frequency.setValueAtTime(i,s);const l=this.ctx.createGain();l.gain.setValueAtTime(n,s),l.gain.exponentialRampToValueAtTime(.001,s+e),r.connect(o),o.connect(l),l.connect(this.sfxGain),r.start(s),r.stop(s+e+.01)}catch{}}playRifleShot(){this.tone(240,68,.085,"sawtooth",.24),this.noise(.075,"bandpass",1800,.3)}playShotgunShot(){this.tone(150,42,.2,"sawtooth",.36),this.noise(.22,"lowpass",2200,.45)}playSniperShot(){this.tone(420,52,.26,"sawtooth",.38),this.noise(.24,"bandpass",2600,.42),this.tone(980,440,.14,"triangle",.12)}playKatanaSlash(){this.noise(.11,"bandpass",2800,.26),this.tone(620,210,.09,"sine",.16)}playKatanaHit(){this.tone(360,120,.11,"square",.22),this.noise(.09,"highpass",1500,.28)}playSpaceChargeTick(e){const t=320+e*460;this.tone(t,t*1.12,.065,"sine",.08)}playSpaceChargeReady(){this.tone(880,1320,.14,"triangle",.22),this.tone(1320,1760,.18,"sine",.16)}playSpaceSlash(){this.tone(140,34,.38,"sawtooth",.44),this.tone(920,220,.28,"triangle",.28),this.noise(.32,"bandpass",2200,.48)}playParry(){this.tone(1180,1760,.18,"triangle",.32),this.tone(1760,2340,.24,"sine",.24),this.noise(.08,"highpass",3400,.22)}playGrenadeThrow(){this.tone(280,480,.09,"sine",.14),this.noise(.08,"bandpass",1100,.14)}playExplosion(){this.tone(110,28,.45,"sawtooth",.48),this.noise(.48,"lowpass",950,.55)}playReload(){this.tone(380,560,.06,"triangle",.14),setTimeout(()=>this.tone(520,740,.06,"triangle",.16),140)}playJump(e){e?(this.tone(290,620,.12,"sine",.2),this.noise(.08,"highpass",2200,.12)):this.tone(180,340,.1,"triangle",.16)}playSlide(){this.noise(.16,"bandpass",1400,.22)}playWallJump(){this.tone(240,520,.11,"triangle",.2),this.noise(.07,"bandpass",1700,.16)}playDash(){this.noise(.14,"bandpass",2400,.28),this.tone(420,150,.13,"sine",.2)}playGrappleAttach(){this.tone(520,960,.09,"triangle",.22),this.noise(.05,"highpass",3200,.16)}playGrappleRelease(){this.tone(460,220,.08,"sine",.12)}playHitmarker(e){e?(this.tone(980,1480,.065,"triangle",.24),this.tone(1520,1980,.075,"sine",.18)):this.tone(720,520,.045,"triangle",.18)}playEnemyDeath(){this.tone(260,82,.15,"sawtooth",.22),this.noise(.14,"bandpass",1300,.24)}playPlayerHurt(){this.tone(170,65,.18,"sawtooth",.34),this.noise(.15,"lowpass",900,.28)}playPickup(){this.tone(540,880,.12,"triangle",.2)}playWaveStart(){this.tone(330,495,.16,"triangle",.22),setTimeout(()=>this.tone(495,660,.22,"triangle",.24),120)}playVisorToggle(e){e?(this.tone(420,960,.1,"sine",.16),this.noise(.05,"highpass",3e3,.1)):this.tone(720,320,.08,"sine",.12)}playSniperLockWarning(){this.tone(1320,1760,.085,"triangle",.18)}playBossSlam(){this.tone(145,38,.34,"sawtooth",.36),this.noise(.32,"lowpass",720,.42)}playPerkPick(){this.tone(440,554,.09,"triangle",.16),setTimeout(()=>this.tone(659,880,.14,"triangle",.2),75)}}class og{listeners=new Map;on(e,t){let i=this.listeners.get(e);return i||(i=new Set,this.listeners.set(e,i)),i.add(t),()=>this.off(e,t)}off(e,t){this.listeners.get(e)?.delete(t)}emit(e,t){const i=this.listeners.get(e);if(i)for(const n of i)try{n(t)}catch(s){console.error(`[EventBus] Error in listener for ${String(e)}:`,s)}}}class lg{rafId=0;running=!1;lastSec=0;stepFn;constructor(e){this.stepFn=e}start(){if(this.running)return;this.running=!0,this.lastSec=performance.now()*.001;const e=t=>{if(!this.running)return;const i=t*.001;try{this.stepFn(i,this.lastSec)}catch(n){console.error("[GameLoop] Unhandled frame error:",n)}this.lastSec=i,this.rafId=requestAnimationFrame(e)};this.rafId=requestAnimationFrame(e)}stop(){this.running=!1,cancelAnimationFrame(this.rafId)}}class cg{keysDown=new Set;keysPressed=new Set;mouseButtonsDown=new Set;mouseButtonsPressed=new Set;wheelDelta=0;lookDx=0;lookDy=0;pointerLocked=!1;canvas;settings;onEscCallback;onF3Callback;isPlayingFn=()=>!1;hasLastClient=!1;lastClientX=0;lastClientY=0;prevGpButtons=[];constructor(e,t){this.canvas=e,this.settings=t,window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",this.onBlur),document.addEventListener("pointerlockchange",this.onPointerLockChange),document.addEventListener("mousemove",this.onMouseMove),window.addEventListener("mousedown",this.onMouseDown),window.addEventListener("mouseup",this.onMouseUp),window.addEventListener("wheel",this.onWheel,{passive:!0}),window.addEventListener("contextmenu",this.onContextMenu)}setCallbacks(e,t,i){this.onEscCallback=e,this.onF3Callback=t,i&&(this.isPlayingFn=i)}requestPointerLock(){try{const e=this.canvas.requestPointerLock();e&&typeof e.catch=="function"&&e.catch(()=>{})}catch{}}exitPointerLock(){document.pointerLockElement&&document.exitPointerLock()}isPointerLocked(){return this.pointerLocked}onPointerLockChange=()=>{const e=this.pointerLocked;this.pointerLocked=document.pointerLockElement===this.canvas,e&&!this.pointerLocked&&(this.keysDown.clear(),this.mouseButtonsDown.clear(),this.isPlayingFn()&&this.onEscCallback?.())};onKeyDown=e=>{if(e.code==="F3"){e.preventDefault(),this.onF3Callback?.();return}if(e.code==="Escape"){this.pointerLocked||this.onEscCallback?.();return}this.keysDown.has(e.code)||this.keysPressed.add(e.code),this.keysDown.add(e.code),this.pointerLocked&&["Space","Tab"].includes(e.code)&&e.preventDefault()};onKeyUp=e=>{this.keysDown.delete(e.code)};onBlur=()=>{this.keysDown.clear(),this.keysPressed.clear(),this.mouseButtonsDown.clear(),this.mouseButtonsPressed.clear(),this.hasLastClient=!1};onMouseMove=e=>{if(this.pointerLocked){this.lookDx+=e.movementX,this.lookDy+=e.movementY;return}if(!this.isPlayingFn()){this.hasLastClient=!1;return}if(Math.abs(e.movementX)>0||Math.abs(e.movementY)>0)this.lookDx+=e.movementX,this.lookDy+=e.movementY;else if(this.hasLastClient){const t=e.clientX-this.lastClientX,i=e.clientY-this.lastClientY;Math.abs(t)<220&&Math.abs(i)<220&&(this.lookDx+=t,this.lookDy+=i)}this.lastClientX=e.clientX,this.lastClientY=e.clientY,this.hasLastClient=!0};onMouseDown=e=>{if(!this.pointerLocked&&!this.isPlayingFn())return;const t=e.target;!this.pointerLocked&&t&&t.closest("#menu-root, #debug-panel")||(this.pointerLocked||(this.lastClientX=e.clientX,this.lastClientY=e.clientY,this.hasLastClient=!0,this.requestPointerLock()),this.mouseButtonsDown.has(e.button)||this.mouseButtonsPressed.add(e.button),this.mouseButtonsDown.add(e.button))};onMouseUp=e=>{this.mouseButtonsDown.delete(e.button),this.pointerLocked||(this.lastClientX=e.clientX,this.lastClientY=e.clientY)};onWheel=e=>{!this.pointerLocked&&!this.isPlayingFn()||(this.wheelDelta+=Math.sign(e.deltaY))};onContextMenu=e=>{(this.pointerLocked||this.isPlayingFn())&&e.preventDefault()};isKeyDown(e){return this.keysDown.has(e)}wasKeyPressed(e){return this.keysPressed.has(e)}getMoveAxes(){let e=0,t=0;(this.isKeyDown("KeyW")||this.isKeyDown("ArrowUp"))&&(e+=1),(this.isKeyDown("KeyS")||this.isKeyDown("ArrowDown"))&&(e-=1),(this.isKeyDown("KeyD")||this.isKeyDown("ArrowRight"))&&(t+=1),(this.isKeyDown("KeyA")||this.isKeyDown("ArrowLeft"))&&(t-=1);const i=this.getActiveGamepad();if(i){const s=Math.abs(i.axes[0]??0)>.16?i.axes[0]:0,r=Math.abs(i.axes[1]??0)>.16?-i.axes[1]:0;t+=s,e+=r}const n=Math.hypot(e,t);return n>1&&(e/=n,t/=n),{forward:e,right:t}}consumeLookDelta(e){let t=this.lookDx,i=this.lookDy;this.lookDx=0,this.lookDy=0;const n=this.getActiveGamepad();if(n){const s=Math.abs(n.axes[2]??0)>.14?n.axes[2]:0,r=Math.abs(n.axes[3]??0)>.14?n.axes[3]:0;t+=s*920*e,i+=r*720*e}return{dx:t,dy:i}}isJumpHeld(){return this.isKeyDown("Space")||this.isGpHeld(0)}wasJumpPressed(){return this.wasKeyPressed("Space")||this.wasGpPressed(0)}isSprintHeld(){const e=this.isKeyDown(this.settings.data.bindings.sprint)||this.isKeyDown("ShiftRight")||this.isGpHeld(10);return this.settings.data.defaultSprint?!e:e}isSlideHeld(){return this.isKeyDown(this.settings.data.bindings.slide)||this.isKeyDown("KeyC")||this.isKeyDown("ControlRight")||this.isGpHeld(1)}wasSlidePressed(){return this.wasKeyPressed(this.settings.data.bindings.slide)||this.wasKeyPressed("KeyC")||this.wasKeyPressed("ControlRight")||this.wasGpPressed(1)}wasDashPressed(){return this.wasKeyPressed(this.settings.data.bindings.dash)||this.wasGpPressed(5)}isGrappleHeld(){return this.settings.data.controlPreset==="rmb_grapple"?this.mouseButtonsDown.has(2)||this.isGpHeld(4):this.isKeyDown(this.settings.data.bindings.grapple)||this.isGpHeld(4)}wasGrapplePressed(){return this.settings.data.controlPreset==="rmb_grapple"?this.mouseButtonsPressed.has(2)||this.wasGpPressed(4):this.wasKeyPressed(this.settings.data.bindings.grapple)||this.wasGpPressed(4)}isPrimaryFireHeld(){return this.mouseButtonsDown.has(0)||this.isGpHeld(7)}wasPrimaryFirePressed(){return this.mouseButtonsPressed.has(0)||this.wasGpPressed(7)}isSecondaryHeld(){return this.settings.data.controlPreset==="rmb_grapple"?this.isKeyDown(this.settings.data.bindings.grapple)||this.isGpHeld(6):this.mouseButtonsDown.has(2)||this.isGpHeld(6)}wasSecondaryPressed(){return this.settings.data.controlPreset==="rmb_grapple"?this.wasKeyPressed(this.settings.data.bindings.grapple)||this.wasGpPressed(6):this.mouseButtonsPressed.has(2)||this.wasGpPressed(6)}wasGrenadePressed(){return this.wasKeyPressed(this.settings.data.bindings.grenade)}wasReloadPressed(){return this.wasKeyPressed(this.settings.data.bindings.reload)||this.wasGpPressed(2)}isVisorHeld(){return this.isKeyDown(this.settings.data.bindings.visor)}consumeWeaponSlotRequest(){for(let e=1;e<=5;e++)if(this.wasKeyPressed(`Digit${e}`))return e;if(this.wasGpPressed(3))return-99;if(this.wheelDelta!==0){const e=Math.sign(this.wheelDelta);return this.wheelDelta=0,e>0?-1:-2}return null}getActiveGamepad(){try{const e=navigator.getGamepads?.();if(!e)return null;for(const t of e)if(t&&t.connected)return t}catch{}return null}isGpHeld(e){return!!this.getActiveGamepad()?.buttons[e]?.pressed}wasGpPressed(e){const t=this.getActiveGamepad();if(!t)return!1;const i=!!t.buttons[e]?.pressed,n=this.prevGpButtons[e]??!1;return i&&!n}endFrame(){this.keysPressed.clear(),this.mouseButtonsPressed.clear(),this.wheelDelta=0;const e=this.getActiveGamepad();e?this.prevGpButtons=e.buttons.map(t=>t.pressed):this.prevGpButtons.length>0&&(this.prevGpButtons.length=0)}dispose(){window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),window.removeEventListener("blur",this.onBlur),document.removeEventListener("pointerlockchange",this.onPointerLockChange),document.removeEventListener("mousemove",this.onMouseMove),window.removeEventListener("mousedown",this.onMouseDown),window.removeEventListener("mouseup",this.onMouseUp),window.removeEventListener("wheel",this.onWheel),window.removeEventListener("contextmenu",this.onContextMenu)}}const Bn={mouseSensitivity:1,fov:90,masterVolume:.75,musicVolume:.3,sfxVolume:.85,cameraShake:!0,showFps:!1,quality:"HIGH",controlPreset:"standard",defaultSprint:!0,adsMode:"hold",language:"en",bindings:{sprint:"ShiftLeft",slide:"ControlLeft",grapple:"KeyE",dash:"KeyQ",grenade:"KeyG",reload:"KeyR",visor:"KeyF"}};class hg{data;records;events;constructor(e){this.events=e,this.data=this.loadSettings(),this.records=this.loadRecords()}loadSettings(){try{const e=localStorage.getItem($e.storageKeys.settings);if(!e)return structuredClone(Bn);const t=JSON.parse(e);return{...Bn,...t,bindings:{...Bn.bindings,...t.bindings??{}}}}catch{return structuredClone(Bn)}}loadRecords(){try{const e=localStorage.getItem($e.storageKeys.records);if(!e)return{bestScore:0,highestWave:0,totalKills:0};const t=JSON.parse(e);return{bestScore:t.bestScore??0,highestWave:t.highestWave??0,totalKills:t.totalKills??0}}catch{return{bestScore:0,highestWave:0,totalKills:0}}}save(){try{localStorage.setItem($e.storageKeys.settings,JSON.stringify(this.data))}catch{}this.events.emit("settings:changed",{})}update(e){Object.assign(this.data,e),this.save()}resetDefaults(){this.data=structuredClone(Bn),this.save()}recordRun(e,t,i){this.records.bestScore=Math.max(this.records.bestScore,e),this.records.highestWave=Math.max(this.records.highestWave,t),this.records.totalKills+=i;try{localStorage.setItem($e.storageKeys.records,JSON.stringify(this.records))}catch{}}}class dg{rawDt=0;dt=0;elapsed=0;fps=60;hitstopTimer=0;slowMoTimer=0;slowMoScale=1;fpsAccum=0;fpsFrames=0;update(e,t){const i=Math.min(Math.max(e-t,0),.05);if(this.rawDt=i,this.fpsAccum+=i,this.fpsFrames+=1,this.fpsAccum>=.4&&(this.fps=Math.round(this.fpsFrames/this.fpsAccum),this.fpsAccum=0,this.fpsFrames=0),this.hitstopTimer>0)this.hitstopTimer=Math.max(0,this.hitstopTimer-i),this.dt=i*.08;else if(this.slowMoTimer>0){this.slowMoTimer=Math.max(0,this.slowMoTimer-i);const n=1-this.slowMoTimer/.25,s=this.slowMoScale+(1-this.slowMoScale)*Math.min(Math.max(n,0),1);this.dt=i*s}else this.dt=i;this.elapsed+=this.dt}triggerHitstop(e){this.hitstopTimer=Math.max(this.hitstopTimer,e)}triggerSlowMo(e,t){this.slowMoScale=e,this.slowMoTimer=Math.max(this.slowMoTimer,t)}reset(){this.hitstopTimer=0,this.slowMoTimer=0,this.slowMoScale=1}}class ug{events=new og;settings=new hg(this.events);time=new dg;audio=new rg(this.settings);renderer;scene;notebookBg;fxCanvas;fxCtx;input;world;particles;projectiles;explosions;damageSystem;modifiers=wa();player;weapons;controller;enemies;waves;hitEffect=new fm;speedLines=new mm;damageEffect=new pm;visor=new gm;hud;menu;perkUI;debugPanel;debugVisible=!1;debugAccumulator=0;state="menu";perkReturnState="playing";pendingPerkPoints=0;perkReminderDismissed=!1;pendingPerkChoices=[];lastPerkWave=0;loop;lastAppliedQuality=this.settings.data.quality;constructor(){const e=document.getElementById("game-canvas");this.fxCanvas=document.getElementById("fx-canvas"),this.fxCtx=this.fxCanvas.getContext("2d");const t=document.getElementById("hud-root"),i=document.getElementById("menu-root");this.debugPanel=document.getElementById("debug-panel"),this.renderer=new sm({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.renderer.setClearColor(Z.paperCream,1),this.scene=new fh,this.scene.background=new et(Z.paperCream),this.notebookBg=new Fm,this.input=new cg(e,this.settings),this.particles=new Nm(this.scene),this.world=new ag(this.scene,this.settings.data.quality),this.projectiles=new om(this.scene,this.particles),this.explosions=new rm(this.scene,this.particles),this.damageSystem=new am(this.events,this.time,this.particles,this.modifiers),this.player=new Um(this.scene,this.settings,this.events,this.particles),this.scene.add(this.player.cameraController.camera),this.weapons=new tg({scene:this.scene,player:this.player,collision:this.world.collision,getEnemies:()=>this.enemies.enemies,particles:this.particles,projectiles:this.projectiles,explosions:this.explosions,damageSystem:this.damageSystem,audio:this.audio,events:this.events,time:this.time,modifiers:this.modifiers}),this.controller=new km(this.player,this.weapons,this.settings),this.enemies=new bm(this.scene,this.particles,this.projectiles,this.explosions,this.damageSystem,this.audio),this.waves=new qm(this.events,this.enemies),this.hud=new Vm(t,this.settings,this.events),this.menu=new Wm(i,this.settings,{onPlay:()=>this.startNewRun(),onResume:()=>this.resumeGame(),onOpenPerks:()=>this.openPerkScreen("paused","perks"),onOpenStats:()=>this.openPerkScreen("paused","stats"),onRestart:()=>this.startNewRun(),onMainMenu:()=>this.returnToMenu()});const n=document.getElementById("app")??document.body;this.perkUI=new Xm(n,{onPick:s=>this.onPerkPicked(s),onKeepResume:()=>this.closePerkScreen(),onDiscard:()=>this.onPerkDiscarded()}),this.wireEvents(),this.applyGraphicsSettings(),this.onResize(),window.addEventListener("resize",this.onResize),window.addEventListener("keydown",this.onPerkShortcut),this.input.setCallbacks(()=>this.handleEsc(),()=>this.toggleDebugPanel(),()=>this.state==="playing"),this.loop=new lg((s,r)=>this.tick(s,r)),this.loop.start()}wireEvents(){this.events.on("settings:changed",()=>{this.audio.syncVolumes(),this.applyGraphicsSettings()}),this.events.on("player:jump",({isDouble:e})=>this.audio.playJump(e)),this.events.on("player:slideStart",()=>this.audio.playSlide()),this.events.on("player:wallJump",()=>this.audio.playWallJump()),this.events.on("player:dash",()=>this.audio.playDash()),this.events.on("player:grappleAttach",()=>this.audio.playGrappleAttach()),this.events.on("player:grappleRelease",()=>this.audio.playGrappleRelease()),this.events.on("player:landed",({impactSpeed:e})=>{e>8&&this.audio.playSlide()}),this.events.on("enemy:hit",({isCrit:e,isKill:t,damage:i,hitPoint:n})=>{this.hitEffect.triggerHitmarker(e,t,i,n),this.audio.playHitmarker(e)}),this.events.on("weapon:slash",({comboIndex:e})=>{this.hitEffect.triggerKatanaSlash(e)}),this.events.on("weapon:spaceSlash",()=>{this.hitEffect.triggerSpaceSlash()}),this.events.on("player:damaged",({sourceDirX:e,sourceDirZ:t})=>{this.damageEffect.triggerDamage(this.player.cameraController.yaw,e,t)}),this.events.on("player:levelUp",()=>{this.audio.playPickup()}),this.events.on("wave:started",()=>this.audio.playWaveStart()),this.events.on("wave:cleared",({wave:e})=>{(e%2===0||e%5===0)&&(this.lastPerkWave=e,this.pendingPerkPoints+=1,this.perkReminderDismissed=!1,this.pendingPerkChoices.length===0&&(this.pendingPerkChoices=Es(3)),this.menu.setPendingPerkPoints(this.pendingPerkPoints))}),this.events.on("player:died",()=>{this.onPlayerDied()})}applyGraphicsSettings(){const e=this.settings.data.quality,t=bl[e];this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,t.maxPixelRatio)),this.particles.setQualityLimits(t.maxParticles,t.maxDecals),_m(t.hatchDensity,t.crossHatchEnabled),e!==this.lastAppliedQuality&&(this.lastAppliedQuality=e,this.world.rebuildDistrict(e))}setState(e,t){const i=this.state;this.state=e,this.hud.setVisible(e==="playing"),this.menu.setState(e,t),this.audio.setMusicActive(e==="playing"),this.events.emit("game:stateChanged",{prev:i,next:e})}startNewRun(){this.audio.unlock(),this.time.reset(),this.enemies.clear(),this.projectiles.clear(),this.explosions.clear(),this.particles.clear(),this.world.resetPickups(),this.damageSystem.reset(),Object.assign(this.modifiers,wa()),this.pendingPerkPoints=0,this.perkReminderDismissed=!1,this.pendingPerkChoices=[],this.lastPerkWave=0,this.perkReturnState="playing",this.menu.setPendingPerkPoints(0),this.perkUI.hide(),this.hitEffect.clearPopups(),this.player.reset(this.world.nav.playerStart),this.player.movement.grapple.cooldownMultiplier=1,this.player.movement.grapple.releaseMultiplier=1,this.controller.reset(),this.visor.reset(),this.enemies.setXrayActive(!1),this.debugVisible&&this.renderDebugPanelStructure(),this.weapons.reset(),this.waves.reset(),this.setState("playing"),this.input.requestPointerLock()}resumeGame(){this.audio.unlock(),this.setState("playing"),this.input.requestPointerLock()}getStatsSnapshot(){const e={};for(const i of Pt){const n=this.weapons.weapons[i];e[i]={mag:n.mag,reserve:n.reserve,effMagCap:n.getEffectiveMagSize(),effReloadSec:El(n.def.reloadTime,this.modifiers)}}const t=Math.max(1,this.waves.currentWave);return{wave:this.waves.currentWave,waveEnemyDamageMult:Sl(t),waveEnemyHpMult:Ml(t),waveEnemyCooldownMult:yl(t),level:this.damageSystem.level,xp:this.damageSystem.xp,xpToNext:this.damageSystem.xpToNext,levelDamageMult:dr(this.damageSystem.level),damageResistance:No(this.modifiers),score:this.damageSystem.score,combo:this.damageSystem.combo,maxCombo:this.damageSystem.maxCombo,hp:this.player.health.hp,maxHp:this.player.health.maxHp,visorBattery:this.visor.battery,visorMaxBattery:this.visor.maxBatterySec,activeWeaponId:this.weapons.activeId,weapons:e,katanaParryCooldownRemain:this.weapons.katanaWeapon.parryCooldown,katanaSpaceCooldownRemain:this.weapons.katanaWeapon.spaceSlashCooldown,modifiers:this.modifiers,totalDamage:this.damageSystem.totalDamage,hitCount:this.damageSystem.hitCount,critHits:this.damageSystem.critHits,kills:this.damageSystem.kills,parryCount:this.damageSystem.parryCount,spaceSlashCount:this.damageSystem.spaceSlashCount,spaceSlashHits:this.damageSystem.spaceSlashHits,totalDamageTaken:this.player.health.totalDamageTaken,totalHealed:this.player.health.totalHealed}}showPerkBoard(e){this.perkUI.show({initialTab:e,pendingPoints:this.pendingPerkPoints,lastWave:Math.max(this.lastPerkWave,this.waves.currentWave),choices:this.pendingPerkChoices,appliedIds:this.modifiers.appliedIds,stats:this.getStatsSnapshot(),lang:this.settings.data.language})}openPerkScreen(e,t){this.perkReturnState=e,this.pendingPerkPoints>0&&this.pendingPerkChoices.length===0&&(this.pendingPerkChoices=Es(3)),this.setState("perk"),this.input.exitPointerLock();const i=t??(this.pendingPerkPoints>0?"perks":"stats");this.showPerkBoard(i)}closePerkScreen(){this.perkUI.hide(),this.pendingPerkPoints>0&&(this.perkReminderDismissed=!0),this.perkReturnState==="paused"?(this.menu.setPendingPerkPoints(this.pendingPerkPoints),this.setState("paused")):this.resumeGame()}onPerkShortcut=e=>{if(e.code==="Tab"&&(this.state==="playing"||this.state==="perk")){if(e.preventDefault(),e.repeat)return;this.state==="playing"?this.openPerkScreen("playing"):this.closePerkScreen();return}if(this.state==="perk"){if(e.code==="ArrowLeft"||e.code==="ArrowRight"||e.code==="KeyA"||e.code==="KeyD"){e.preventDefault(),e.repeat||this.perkUI.toggleTab();return}if(e.code==="Digit1"||e.code==="Digit2"||e.code==="Digit3"){const t=e.code==="Digit1"?0:e.code==="Digit2"?1:2;if(this.perkUI.getActiveTab()==="perks")this.perkUI.pickIndex(t);else{const i=["weapons","character","combat"];this.perkUI.setStatsSubTab(i[t])}}}};onPerkPicked(e){if(this.pendingPerkPoints<=0){this.closePerkScreen();return}if(lm(this.modifiers,e),this.player.movement.grapple.cooldownMultiplier=this.modifiers.grappleCooldownMult,this.player.movement.grapple.releaseMultiplier=this.modifiers.grappleReleaseMult,this.player.health.damageResistance=No(this.modifiers),e==="thin_plating"&&this.player.health.applyMaxHpUpdate(um(this.damageSystem.level,this.modifiers),15),e==="quick_mag"){this.weapons.refillAllAmmo(.25);for(const t of Object.values(this.weapons.weapons)){const i=t.getEffectiveMagSize();i>0&&(t.mag=i)}}this.pendingPerkPoints=Math.max(0,this.pendingPerkPoints-1),this.pendingPerkChoices=this.pendingPerkPoints>0?Es(3):[],this.menu.setPendingPerkPoints(this.pendingPerkPoints),this.audio.playPerkPick(),this.events.emit("perk:selected",{id:e}),this.pendingPerkPoints>0?this.showPerkBoard("perks"):this.closePerkScreen()}onPerkDiscarded(){if(this.pendingPerkPoints<=0){this.closePerkScreen();return}this.pendingPerkPoints=Math.max(0,this.pendingPerkPoints-1),this.pendingPerkChoices=this.pendingPerkPoints>0?Es(3):[],this.menu.setPendingPerkPoints(this.pendingPerkPoints),this.pendingPerkPoints>0?this.showPerkBoard("perks"):this.closePerkScreen()}returnToMenu(){this.input.exitPointerLock(),this.pendingPerkPoints=0,this.perkReminderDismissed=!1,this.pendingPerkChoices=[],this.lastPerkWave=0,this.perkReturnState="playing",this.menu.setPendingPerkPoints(0),this.perkUI.hide(),this.hitEffect.clearPopups(),Object.assign(this.modifiers,wa()),this.player.health.godMode=!1,this.enemies.clear(),this.projectiles.clear(),this.explosions.clear(),this.particles.clear(),this.setState("menu")}handleEsc(){this.state==="playing"?(this.menu.setPendingPerkPoints(this.pendingPerkPoints),this.setState("paused")):this.state==="paused"?this.resumeGame():this.state==="perk"&&this.closePerkScreen()}onPlayerDied(){this.input.exitPointerLock(),this.settings.recordRun(this.damageSystem.score,this.waves.currentWave,this.damageSystem.kills),this.setState("gameover",{wave:this.waves.currentWave,score:this.damageSystem.score,kills:this.damageSystem.kills})}toggleDebugPanel(){this.debugVisible=!this.debugVisible,this.debugPanel.classList.toggle("hidden",!this.debugVisible),this.debugVisible&&this.renderDebugPanelStructure()}renderDebugPanelStructure(){this.debugPanel.innerHTML=`
      <div style="font-weight:900;border-bottom:1px solid #1f3b8c;padding-bottom:3px;">DEBUG (F3)</div>
      <div id="dbg-stats"></div>
      <div class="debug-actions">
        <button id="dbg-god">God Mode: ${this.player.health.godMode?"ON":"OFF"}</button>
        <button id="dbg-clear">Clear Wave</button>
        <button id="dbg-wave">Next Wave</button>
        <button id="dbg-spawn">Spawn Grunt</button>
        <button id="dbg-shooter">Spawn Shooter</button>
        <button id="dbg-col">Colliders</button>
      </div>
    `,this.debugPanel.querySelector("#dbg-god")?.addEventListener("click",()=>{this.player.health.godMode=!this.player.health.godMode,this.renderDebugPanelStructure()}),this.debugPanel.querySelector("#dbg-clear")?.addEventListener("click",()=>{this.state==="playing"&&(this.enemies.clear(),this.waves.completeActiveWave(this.player))}),this.debugPanel.querySelector("#dbg-wave")?.addEventListener("click",()=>{this.state==="playing"&&(this.enemies.clear(),this.waves.triggerNextWave())}),this.debugPanel.querySelector("#dbg-spawn")?.addEventListener("click",()=>{if(this.state==="playing"){const e=new E;this.player.cameraController.getForwardXZ(e);const t=this.player.position.clone().addScaledVector(e,10);this.enemies.spawnEnemy("grunt",t)}}),this.debugPanel.querySelector("#dbg-shooter")?.addEventListener("click",()=>{if(this.state==="playing"){const e=new E;this.player.cameraController.getForwardXZ(e);const t=this.player.position.clone().addScaledVector(e,15);this.enemies.spawnEnemy("shooter",t)}}),this.debugPanel.querySelector("#dbg-col")?.addEventListener("click",()=>{this.world.toggleCollisionDebug()})}updateDebugStats(e){if(!this.debugVisible||(this.debugAccumulator+=e,this.debugAccumulator<.12))return;this.debugAccumulator=0;const t=this.debugPanel.querySelector("#dbg-stats");if(!t)return;const i=this.player.position;t.innerHTML=`
      FPS: ${this.time.fps} | Draw calls: ${this.renderer.info.render.calls}<br/>
      Speed: ${this.player.getHorizontalSpeed().toFixed(1)} m/s (${this.player.movement.stateLabel})<br/>
      Pos: ${i.x.toFixed(1)}, ${i.y.toFixed(1)}, ${i.z.toFixed(1)} | Grounded: ${this.player.movement.grounded}<br/>
      Wave: ${this.waves.currentWave} | Enemies: ${this.enemies.getActiveCount()}
    `}onResize=()=>{const e=window.innerWidth,t=window.innerHeight;this.renderer.setSize(e,t),this.player.cameraController.resize(),this.notebookBg.resize();const i=Math.min(window.devicePixelRatio||1,2);this.fxCanvas.width=Math.floor(e*i),this.fxCanvas.height=Math.floor(t*i),this.fxCtx.setTransform(i,0,0,i,0,0)};tick(e,t){this.time.update(e,t);const i=this.time.dt,n=this.time.elapsed;if(this.state==="playing"){this.controller.update(this.input,this.world.collision,i,n),this.world.update(i,this.player.cameraController.camera),this.projectiles.update(i,this.world.collision),this.explosions.update(i,this.player.cameraController.camera),this.particles.update(i,this.player.cameraController.camera),this.enemies.update(this.player,this.weapons,this.world.collision,this.world.nav,i,n),this.waves.update(this.player,this.world.nav,this.world.collision,i),this.damageSystem.update(i),this.audio.update(i),this.visor.update(this.input.isVisorHeld(),this.audio,i),this.enemies.setXrayActive(this.visor.active),this.hitEffect.setSpaceChargeState(this.weapons.activeId==="katana"?this.weapons.katanaWeapon.getChargeRatio():0,this.weapons.activeId==="katana"&&this.weapons.katanaWeapon.spaceSlashReady),this.hitEffect.update(i),this.speedLines.update(this.player.getSpeed(),this.player.movement.dash.cooldownTimer>.08,this.player.movement.grapple.active,i),this.damageEffect.update(i);const s=this.perkReminderDismissed?0:this.pendingPerkPoints;this.hud.update(this.player,this.weapons,this.enemies,this.waves,this.visor,this.modifiers,this.damageSystem,s,this.time.fps,i),this.renderFxOverlay()}else if(this.state==="menu"){const s=n*.12,r=this.player.cameraController.camera;r.position.set(Math.cos(s)*44,19+Math.sin(n*.4)*2.5,Math.sin(s)*44),r.lookAt(0,8,-6),this.world.update(i,r);const o=window.innerWidth,l=window.innerHeight;this.fxCtx.clearRect(0,0,o,l),this.notebookBg.renderSheet(this.fxCtx,o,l),this.notebookBg.renderMenuDoodles(this.fxCtx,o,l,n)}else{const s=window.innerWidth,r=window.innerHeight;this.fxCtx.clearRect(0,0,s,r),this.notebookBg.renderSheet(this.fxCtx,s,r)}this.updateDebugStats(this.time.rawDt),this.renderer.render(this.scene,this.player.cameraController.camera),this.input.endFrame()}renderFxOverlay(){const e=window.innerWidth,t=window.innerHeight;this.fxCtx.clearRect(0,0,e,t),this.notebookBg.renderSheet(this.fxCtx,e,t),this.player.isSniperAds||this.speedLines.render(this.fxCtx,e,t),this.visor.renderOverlay(this.fxCtx,e,t,this.player.cameraController.camera,this.enemies.enemies),this.damageEffect.render(this.fxCtx,e,t,this.player.health.hp,this.player.health.maxHp),this.hitEffect.render(this.fxCtx,e,t,this.player.cameraController.camera,this.enemies.enemies,this.waves.getRemainingCount(),this.visor.active)}}window.addEventListener("DOMContentLoaded",()=>{new ug});
