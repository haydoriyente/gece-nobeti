(()=>{var ql=0,bc=1,Yl=2;var Sc=1,ya=2,Pn=3,Gn=0,Ye=1,Ze=2,qn=0,Ri=1,Ni=2,Tc=3,wc=4,va=5,Cn=100,Zl=101,Kl=102,Jl=103,$l=104,Ql=200,Fi=201,jl=202,th=203,Zr=204,Kr=205,eh=206,nh=207,ih=208,sh=209,rh=210,ah=211,oh=212,ch=213,lh=214,Ma=0,ba=1,Sa=2,Ci=3,Ta=4,wa=5,Ea=6,Aa=7,Ec=0,hh=1,uh=2,Yn=0,fh=1,dh=2,ph=3,mh=4,gh=5,xh=6,_h=7,dc="attached",yh="detached",Ac=300,zi=301,Oi=302,Ra=303,Ca=304,lr=306,Jr=1e3,li=1001,$r=1002,Qe=1003,vh=1004;var hr=1005;var He=1006,Ia=1007;var Ln=1008;var hn=1009,Rc=1010,Cc=1011,ys=1012,Pa=1013,fi=1014,xn=1015,di=1016,La=1017,Da=1018,vs=1020,Ic=35902,Pc=35899,Lc=1021,Dc=1022,un=1023,us=1026,Ms=1027,ka=1028,Ua=1029,kc=1030,Na=1031;var Fa=1033,ur=33776,fr=33777,dr=33778,pr=33779,za=35840,Oa=35841,Ba=35842,Va=35843,Ha=36196,Ga=37492,Wa=37496,Xa=37808,qa=37809,Ya=37810,Za=37811,Ka=37812,Ja=37813,$a=37814,Qa=37815,ja=37816,to=37817,eo=37818,no=37819,io=37820,so=37821,ro=36492,ao=36494,oo=36495,co=36283,lo=36284,ho=36285,uo=36286;var Gs=2300,Qr=2301,Yr=2302,pc=2400,mc=2401,gc=2402;var Mh=3200,bh=3201;var Sh=0,Th=1,Zn="",cn="srgb",Ii="srgb-linear",Ws="linear",ae="srgb";var Ai=7680;var xc=519,wh=512,Eh=513,Ah=514,Uc=515,Rh=516,Ch=517,Ih=518,Ph=519,_c=35044,Kn=35048;var Nc="300 es",Sn=2e3,Xs=2001;var Wn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ue=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var zo=Math.PI/180,jr=180/Math.PI;function bs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ue[i&255]+Ue[i>>8&255]+Ue[i>>16&255]+Ue[i>>24&255]+"-"+Ue[t&255]+Ue[t>>8&255]+"-"+Ue[t>>16&15|64]+Ue[t>>24&255]+"-"+Ue[e&63|128]+Ue[e>>8&255]+"-"+Ue[e>>16&255]+Ue[e>>24&255]+Ue[n&255]+Ue[n>>8&255]+Ue[n>>16&255]+Ue[n>>24&255]).toLowerCase()}function Yt(i,t,e){return Math.max(t,Math.min(e,i))}function of(i,t){return(i%t+t)%t}function Oo(i,t,e){return(1-e)*i+e*t}function Ns(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function $e(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Kt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ze=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],m=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==m){let g=1-o,p=l*d+c*f+h*m+u*x,T=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let _=Math.sqrt(M),E=Math.atan2(_,p*T);g=Math.sin(g*E)/_,o=Math.sin(o*E)/_}let y=o*T;if(l=l*g+d*y,c=c*g+f*y,h=h*g+m*y,u=u*g+x*y,g===1-o){let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*f-c*d,t[e+1]=l*m+h*d+c*u-o*f,t[e+2]=c*m+h*f+o*d-l*u,t[e+3]=h*m-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Yt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Bo.copy(this).projectOnVector(t),this.sub(Bo)}reflect(t){return this.sub(Bo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bo=new N,yl=new ze,zt=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],x=s[0],g=s[3],p=s[6],T=s[1],M=s[4],y=s[7],_=s[2],E=s[5],A=s[8];return r[0]=a*x+o*T+l*_,r[3]=a*g+o*M+l*E,r[6]=a*p+o*y+l*A,r[1]=c*x+h*T+u*_,r[4]=c*g+h*M+u*E,r[7]=c*p+h*y+u*A,r[2]=d*x+f*T+m*_,r[5]=d*g+f*M+m*E,r[8]=d*p+f*y+m*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,m=e*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Vo.makeScale(t,e)),this}rotate(t){return this.premultiply(Vo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Vo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Vo=new zt;function Fc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function qs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Lh(){let i=qs("canvas");return i.style.display="block",i}var vl={};function fs(i){i in vl||(vl[i]=!0,console.warn(i))}function Dh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ml=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bl=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cf(){let i={enabled:!0,workingColorSpace:Ii,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ae&&(s.r=Hn(s.r),s.g=Hn(s.g),s.b=Hn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ae&&(s.r=hs(s.r),s.g=hs(s.g),s.b=hs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zn?Ws:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return fs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return fs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ii]:{primaries:t,whitePoint:n,transfer:Ws,toXYZ:Ml,fromXYZ:bl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:t,whitePoint:n,transfer:ae,toXYZ:Ml,fromXYZ:bl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),i}var $t=cf();function Hn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function hs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var $i,ta=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{$i===void 0&&($i=qs("canvas")),$i.width=t.width,$i.height=t.height;let s=$i.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=$i}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=qs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Hn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Hn(e[n]/255)*255):e[n]=Hn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},lf=0,ds=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=bs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ho(s[a].image)):r.push(Ho(s[a]))}else r=Ho(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ho(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ta.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var hf=0,Go=new N,Ge=class i extends Wn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=li,s=li,r=He,a=Ln,o=un,l=hn,c=i.DEFAULT_ANISOTROPY,h=Zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=bs(),this.name="",this.source=new ds(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Go).x}get height(){return this.source.getSize(Go).y}get depth(){return this.source.getSize(Go).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ac)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Jr:t.x=t.x-Math.floor(t.x);break;case li:t.x=t.x<0?0:1;break;case $r:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Jr:t.y=t.y-Math.floor(t.y);break;case li:t.y=t.y<0?0:1;break;case $r:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ge.DEFAULT_IMAGE=null;Ge.DEFAULT_MAPPING=Ac;Ge.DEFAULT_ANISOTROPY=1;var Jt=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(f+1)/2,_=(p+1)/2,E=(h+d)/4,A=(u+x)/4,C=(m+g)/4;return M>y&&M>_?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=E/n,r=A/n):y>_?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=E/s,r=C/s):_<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),n=A/r,s=C/r),this.set(n,s,r,e),this}let T=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(T)<.001&&(T=1),this.x=(g-m)/T,this.y=(u-x)/T,this.z=(d-h)/T,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this.w=Yt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this.w=Yt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ea=class extends Wn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:He,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Jt(0,0,t,e),this.scissorTest=!1,this.viewport=new Jt(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Ge(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:He,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ds(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends ea{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ys=class extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var na=class extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var We=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,vn):vn.fromBufferAttribute(r,a),vn.applyMatrix4(t.matrixWorld),this.expandByPoint(vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Er.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Er.copy(n.boundingBox)),Er.applyMatrix4(t.matrixWorld),this.union(Er)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,vn),vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Fs),Ar.subVectors(this.max,Fs),Qi.subVectors(t.a,Fs),ji.subVectors(t.b,Fs),ts.subVectors(t.c,Fs),ni.subVectors(ji,Qi),ii.subVectors(ts,ji),Si.subVectors(Qi,ts);let e=[0,-ni.z,ni.y,0,-ii.z,ii.y,0,-Si.z,Si.y,ni.z,0,-ni.x,ii.z,0,-ii.x,Si.z,0,-Si.x,-ni.y,ni.x,0,-ii.y,ii.x,0,-Si.y,Si.x,0];return!Wo(e,Qi,ji,ts,Ar)||(e=[1,0,0,0,1,0,0,0,1],!Wo(e,Qi,ji,ts,Ar))?!1:(Rr.crossVectors(ni,ii),e=[Rr.x,Rr.y,Rr.z],Wo(e,Qi,ji,ts,Ar))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Fn=[new N,new N,new N,new N,new N,new N,new N,new N],vn=new N,Er=new We,Qi=new N,ji=new N,ts=new N,ni=new N,ii=new N,Si=new N,Fs=new N,Ar=new N,Rr=new N,Ti=new N;function Wo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ti.fromArray(i,r);let o=s.x*Math.abs(Ti.x)+s.y*Math.abs(Ti.y)+s.z*Math.abs(Ti.z),l=t.dot(Ti),c=e.dot(Ti),h=n.dot(Ti);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var uf=new We,zs=new N,Xo=new N,gn=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):uf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zs.subVectors(t,this.center);let e=zs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(zs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zs.copy(t.center).add(Xo)),this.expandByPoint(zs.copy(t.center).sub(Xo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},zn=new N,qo=new N,Cr=new N,si=new N,Yo=new N,Ir=new N,Zo=new N,Zs=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zn.copy(this.origin).addScaledVector(this.direction,e),zn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){qo.copy(t).add(e).multiplyScalar(.5),Cr.copy(e).sub(t).normalize(),si.copy(this.origin).sub(qo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Cr),o=si.dot(this.direction),l=-si.dot(Cr),c=si.lengthSq(),h=Math.abs(1-a*a),u,d,f,m;if(h>0)if(u=a*l-o,d=a*o-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(qo).addScaledVector(Cr,d),f}intersectSphere(t,e){zn.subVectors(t.center,this.origin);let n=zn.dot(this.direction),s=zn.dot(zn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,zn)!==null}intersectTriangle(t,e,n,s,r){Yo.subVectors(e,t),Ir.subVectors(n,t),Zo.crossVectors(Yo,Ir);let a=this.direction.dot(Zo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;si.subVectors(this.origin,t);let l=o*this.direction.dot(Ir.crossVectors(si,Ir));if(l<0)return null;let c=o*this.direction.dot(Yo.cross(si));if(c<0||l+c>a)return null;let h=-o*si.dot(Zo);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ft=class i{constructor(t,e,n,s,r,a,o,l,c,h,u,d,f,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,f,m,x,g)}set(t,e,n,s,r,a,o,l,c,h,u,d,f,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/es.setFromMatrixColumn(t,0).length(),r=1/es.setFromMatrixColumn(t,1).length(),a=1/es.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,m=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+m*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,m=c*h,x=c*u;e[0]=d+x*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,m=c*h,x=c*u;e[0]=d-x*o,e[4]=-a*u,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,m=o*h,x=o*u;e[0]=l*h,e[4]=m*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=x-d*u,e[8]=m*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+m,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*l,f=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=a*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ff,t,df)}lookAt(t,e,n){let s=this.elements;return an.subVectors(t,e),an.lengthSq()===0&&(an.z=1),an.normalize(),ri.crossVectors(n,an),ri.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),ri.crossVectors(n,an)),ri.normalize(),Pr.crossVectors(an,ri),s[0]=ri.x,s[4]=Pr.x,s[8]=an.x,s[1]=ri.y,s[5]=Pr.y,s[9]=an.y,s[2]=ri.z,s[6]=Pr.z,s[10]=an.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],T=n[3],M=n[7],y=n[11],_=n[15],E=s[0],A=s[4],C=s[8],v=s[12],S=s[1],I=s[5],z=s[9],H=s[13],D=s[2],V=s[6],U=s[10],W=s[14],k=s[3],Q=s[7],it=s[11],tt=s[15];return r[0]=a*E+o*S+l*D+c*k,r[4]=a*A+o*I+l*V+c*Q,r[8]=a*C+o*z+l*U+c*it,r[12]=a*v+o*H+l*W+c*tt,r[1]=h*E+u*S+d*D+f*k,r[5]=h*A+u*I+d*V+f*Q,r[9]=h*C+u*z+d*U+f*it,r[13]=h*v+u*H+d*W+f*tt,r[2]=m*E+x*S+g*D+p*k,r[6]=m*A+x*I+g*V+p*Q,r[10]=m*C+x*z+g*U+p*it,r[14]=m*v+x*H+g*W+p*tt,r[3]=T*E+M*S+y*D+_*k,r[7]=T*A+M*I+y*V+_*Q,r[11]=T*C+M*z+y*U+_*it,r[15]=T*v+M*H+y*W+_*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*f-n*l*f)+x*(+e*l*f-e*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+g*(+e*c*u-e*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+p*(-s*o*h-e*l*u+e*o*d+s*a*u-n*a*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],x=t[13],g=t[14],p=t[15],T=u*g*c-x*d*c+x*l*f-o*g*f-u*l*p+o*d*p,M=m*d*c-h*g*c-m*l*f+a*g*f+h*l*p-a*d*p,y=h*x*c-m*u*c+m*o*f-a*x*f-h*o*p+a*u*p,_=m*u*l-h*x*l-m*o*d+a*x*d+h*o*g-a*u*g,E=e*T+n*M+s*y+r*_;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return t[0]=T*A,t[1]=(x*d*r-u*g*r-x*s*f+n*g*f+u*s*p-n*d*p)*A,t[2]=(o*g*r-x*l*r+x*s*c-n*g*c-o*s*p+n*l*p)*A,t[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*f-n*l*f)*A,t[4]=M*A,t[5]=(h*g*r-m*d*r+m*s*f-e*g*f-h*s*p+e*d*p)*A,t[6]=(m*l*r-a*g*r-m*s*c+e*g*c+a*s*p-e*l*p)*A,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*f+e*l*f)*A,t[8]=y*A,t[9]=(m*u*r-h*x*r-m*n*f+e*x*f+h*n*p-e*u*p)*A,t[10]=(a*x*r-m*o*r+m*n*c-e*x*c-a*n*p+e*o*p)*A,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*f-e*o*f)*A,t[12]=_*A,t[13]=(h*x*s-m*u*s+m*n*d-e*x*d-h*n*g+e*u*g)*A,t[14]=(m*o*s-a*x*s-m*n*l+e*x*l+a*n*g-e*o*g)*A,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*d+e*o*d)*A,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,m=r*u,x=a*h,g=a*u,p=o*u,T=l*c,M=l*h,y=l*u,_=n.x,E=n.y,A=n.z;return s[0]=(1-(x+p))*_,s[1]=(f+y)*_,s[2]=(m-M)*_,s[3]=0,s[4]=(f-y)*E,s[5]=(1-(d+p))*E,s[6]=(g+T)*E,s[7]=0,s[8]=(m+M)*A,s[9]=(g-T)*A,s[10]=(1-(d+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=es.set(s[0],s[1],s[2]).length(),a=es.set(s[4],s[5],s[6]).length(),o=es.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Mn.copy(this);let c=1/r,h=1/a,u=1/o;return Mn.elements[0]*=c,Mn.elements[1]*=c,Mn.elements[2]*=c,Mn.elements[4]*=h,Mn.elements[5]*=h,Mn.elements[6]*=h,Mn.elements[8]*=u,Mn.elements[9]*=u,Mn.elements[10]*=u,e.setFromRotationMatrix(Mn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Sn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),m,x;if(l)m=r/(a-r),x=a*r/(a-r);else if(o===Sn)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Xs)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Sn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),m,x;if(l)m=1/(a-r),x=a/(a-r);else if(o===Sn)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===Xs)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},es=new N,Mn=new Ft,ff=new N(0,0,0),df=new N(1,1,1),ri=new N,Pr=new N,an=new N,Sl=new Ft,Tl=new ze,Xe=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Yt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Sl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Sl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Tl.setFromEuler(this),this.setFromQuaternion(Tl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xe.DEFAULT_ORDER="XYZ";var Ks=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},pf=0,wl=new N,ns=new ze,On=new Ft,Lr=new N,Os=new N,mf=new N,gf=new ze,El=new N(1,0,0),Al=new N(0,1,0),Rl=new N(0,0,1),Cl={type:"added"},xf={type:"removed"},is={type:"childadded",child:null},Ko={type:"childremoved",child:null},Oe=class i extends Wn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new Xe,n=new ze,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ft},normalMatrix:{value:new zt}}),this.matrix=new Ft,this.matrixWorld=new Ft,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ks,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ns.setFromAxisAngle(t,e),this.quaternion.multiply(ns),this}rotateOnWorldAxis(t,e){return ns.setFromAxisAngle(t,e),this.quaternion.premultiply(ns),this}rotateX(t){return this.rotateOnAxis(El,t)}rotateY(t){return this.rotateOnAxis(Al,t)}rotateZ(t){return this.rotateOnAxis(Rl,t)}translateOnAxis(t,e){return wl.copy(t).applyQuaternion(this.quaternion),this.position.add(wl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(El,t)}translateY(t){return this.translateOnAxis(Al,t)}translateZ(t){return this.translateOnAxis(Rl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Lr.copy(t):Lr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(Os,Lr,this.up):On.lookAt(Lr,Os,this.up),this.quaternion.setFromRotationMatrix(On),s&&(On.extractRotation(s.matrixWorld),ns.setFromRotationMatrix(On),this.quaternion.premultiply(ns.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Cl),is.child=t,this.dispatchEvent(is),is.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xf),Ko.child=t,this.dispatchEvent(Ko),Ko.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),On.multiply(t.parent.matrixWorld)),t.applyMatrix4(On),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Cl),is.child=t,this.dispatchEvent(is),is.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,t,mf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,gf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Oe.DEFAULT_UP=new N(0,1,0);Oe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bn=new N,Bn=new N,Jo=new N,Vn=new N,ss=new N,rs=new N,Il=new N,$o=new N,Qo=new N,jo=new N,tc=new Jt,ec=new Jt,nc=new Jt,ci=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),bn.subVectors(t,e),s.cross(bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){bn.subVectors(s,e),Bn.subVectors(n,e),Jo.subVectors(t,e);let a=bn.dot(bn),o=bn.dot(Bn),l=bn.dot(Jo),c=Bn.dot(Bn),h=Bn.dot(Jo),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vn.x),l.addScaledVector(a,Vn.y),l.addScaledVector(o,Vn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return tc.setScalar(0),ec.setScalar(0),nc.setScalar(0),tc.fromBufferAttribute(t,e),ec.fromBufferAttribute(t,n),nc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(tc,r.x),a.addScaledVector(ec,r.y),a.addScaledVector(nc,r.z),a}static isFrontFacing(t,e,n,s){return bn.subVectors(n,e),Bn.subVectors(t,e),bn.cross(Bn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bn.subVectors(this.c,this.b),Bn.subVectors(this.a,this.b),bn.cross(Bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ss.subVectors(s,n),rs.subVectors(r,n),$o.subVectors(t,n);let l=ss.dot($o),c=rs.dot($o);if(l<=0&&c<=0)return e.copy(n);Qo.subVectors(t,s);let h=ss.dot(Qo),u=rs.dot(Qo);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(ss,a);jo.subVectors(t,r);let f=ss.dot(jo),m=rs.dot(jo);if(m>=0&&f<=m)return e.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(rs,o);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return Il.subVectors(r,s),o=(u-h)/(u-h+(f-m)),e.copy(s).addScaledVector(Il,o);let p=1/(g+x+d);return a=x*p,o=d*p,e.copy(n).addScaledVector(ss,a).addScaledVector(rs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},kh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},Dr={h:0,s:0,l:0};function ic(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ct=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$t.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=$t.workingColorSpace){return this.r=t,this.g=e,this.b=n,$t.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=$t.workingColorSpace){if(t=of(t,1),e=Yt(e,0,1),n=Yt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ic(a,r,t+1/3),this.g=ic(a,r,t),this.b=ic(a,r,t-1/3)}return $t.colorSpaceToWorking(this,s),this}setStyle(t,e=cn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=cn){let n=kh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hn(t.r),this.g=Hn(t.g),this.b=Hn(t.b),this}copyLinearToSRGB(t){return this.r=hs(t.r),this.g=hs(t.g),this.b=hs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=cn){return $t.workingToColorSpace(Ne.copy(this),t),Math.round(Yt(Ne.r*255,0,255))*65536+Math.round(Yt(Ne.g*255,0,255))*256+Math.round(Yt(Ne.b*255,0,255))}getHexString(t=cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$t.workingColorSpace){$t.workingToColorSpace(Ne.copy(this),e);let n=Ne.r,s=Ne.g,r=Ne.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=$t.workingColorSpace){return $t.workingToColorSpace(Ne.copy(this),e),t.r=Ne.r,t.g=Ne.g,t.b=Ne.b,t}getStyle(t=cn){$t.workingToColorSpace(Ne.copy(this),t);let e=Ne.r,n=Ne.g,s=Ne.b;return t!==cn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ai),this.setHSL(ai.h+t,ai.s+e,ai.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ai),t.getHSL(Dr);let n=Oo(ai.h,Dr.h,e),s=Oo(ai.s,Dr.s,e),r=Oo(ai.l,Dr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ne=new Ct;Ct.NAMES=kh;var _f=0,Pi=class extends Wn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=bs(),this.name="",this.type="Material",this.blending=Ri,this.side=Gn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zr,this.blendDst=Kr,this.blendEquation=Cn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=Ci,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ai,this.stencilZFail=Ai,this.stencilZPass=Ai,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ri&&(n.blending=this.blending),this.side!==Gn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Zr&&(n.blendSrc=this.blendSrc),this.blendDst!==Kr&&(n.blendDst=this.blendDst),this.blendEquation!==Cn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ci&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ai&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ai&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ai&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Js=class extends Pi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xe,this.combine=Ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Se=new N,kr=new Kt,yf=0,le=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=_c,this.updateRanges=[],this.gpuType=xn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)kr.fromBufferAttribute(this,e),kr.applyMatrix3(t),this.setXY(e,kr.x,kr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ns(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=$e(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ns(e,this.array)),e}setX(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ns(e,this.array)),e}setY(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ns(e,this.array)),e}setZ(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ns(e,this.array)),e}setW(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array),s=$e(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array),s=$e(s,this.array),r=$e(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==_c&&(t.usage=this.usage),t}};var $s=class extends le{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Qs=class extends le{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Rn=class extends le{constructor(t,e,n){super(new Float32Array(t),e,n)}},vf=0,pn=new Ft,sc=new Oe,as=new N,on=new We,Bs=new We,Ie=new N,qe=class i extends Wn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vf++}),this.uuid=bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Fc(t)?Qs:$s)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return pn.makeRotationFromQuaternion(t),this.applyMatrix4(pn),this}rotateX(t){return pn.makeRotationX(t),this.applyMatrix4(pn),this}rotateY(t){return pn.makeRotationY(t),this.applyMatrix4(pn),this}rotateZ(t){return pn.makeRotationZ(t),this.applyMatrix4(pn),this}translate(t,e,n){return pn.makeTranslation(t,e,n),this.applyMatrix4(pn),this}scale(t,e,n){return pn.makeScale(t,e,n),this.applyMatrix4(pn),this}lookAt(t){return sc.lookAt(t),sc.updateMatrix(),this.applyMatrix4(sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(as).negate(),this.translate(as.x,as.y,as.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Rn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new We);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];on.setFromBufferAttribute(r),this.morphTargetsRelative?(Ie.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(Ie),Ie.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(Ie)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(on.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Bs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ie.addVectors(on.min,Bs.min),on.expandByPoint(Ie),Ie.addVectors(on.max,Bs.max),on.expandByPoint(Ie)):(on.expandByPoint(Bs.min),on.expandByPoint(Bs.max))}on.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ie.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ie));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ie.fromBufferAttribute(o,c),l&&(as.fromBufferAttribute(t,c),Ie.add(as)),s=Math.max(s,n.distanceToSquared(Ie))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new le(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new N,l[C]=new N;let c=new N,h=new N,u=new N,d=new Kt,f=new Kt,m=new Kt,x=new N,g=new N;function p(C,v,S){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,v),u.fromBufferAttribute(n,S),d.fromBufferAttribute(r,C),f.fromBufferAttribute(r,v),m.fromBufferAttribute(r,S),h.sub(c),u.sub(c),f.sub(d),m.sub(d);let I=1/(f.x*m.y-m.x*f.y);isFinite(I)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(I),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(I),o[C].add(x),o[v].add(x),o[S].add(x),l[C].add(g),l[v].add(g),l[S].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let C=0,v=T.length;C<v;++C){let S=T[C],I=S.start,z=S.count;for(let H=I,D=I+z;H<D;H+=3)p(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let M=new N,y=new N,_=new N,E=new N;function A(C){_.fromBufferAttribute(s,C),E.copy(_);let v=o[C];M.copy(v),M.sub(_.multiplyScalar(_.dot(v))).normalize(),y.crossVectors(E,v);let I=y.dot(l[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,I)}for(let C=0,v=T.length;C<v;++C){let S=T[C],I=S.start,z=S.count;for(let H=I,D=I+z;H<D;H+=3)A(t.getX(H+0)),A(t.getX(H+1)),A(t.getX(H+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new le(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,u=new N;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ie.fromBufferAttribute(t,e),Ie.normalize(),t.setXYZ(e,Ie.x,Ie.y,Ie.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new le(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pl=new Ft,wi=new Zs,Ur=new gn,Ll=new N,Nr=new N,Fr=new N,zr=new N,rc=new N,Or=new N,Dl=new N,Br=new N,he=class extends Oe{constructor(t=new qe,e=new Js){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Or.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(rc.fromBufferAttribute(u,t),a?Or.addScaledVector(rc,h):Or.addScaledVector(rc.sub(e),h))}e.add(Or)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ur.copy(n.boundingSphere),Ur.applyMatrix4(r),wi.copy(t.ray).recast(t.near),!(Ur.containsPoint(wi.origin)===!1&&(wi.intersectSphere(Ur,Ll)===null||wi.origin.distanceToSquared(Ll)>(t.far-t.near)**2))&&(Pl.copy(r).invert(),wi.copy(t.ray).applyMatrix4(Pl),!(n.boundingBox!==null&&wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,wi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=a[g.materialIndex],T=Math.max(g.start,f.start),M=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let y=T,_=M;y<_;y+=3){let E=o.getX(y),A=o.getX(y+1),C=o.getX(y+2);s=Vr(this,p,t,n,c,h,u,E,A,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let T=o.getX(g),M=o.getX(g+1),y=o.getX(g+2);s=Vr(this,a,t,n,c,h,u,T,M,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=a[g.materialIndex],T=Math.max(g.start,f.start),M=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=T,_=M;y<_;y+=3){let E=y,A=y+1,C=y+2;s=Vr(this,p,t,n,c,h,u,E,A,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let T=g,M=g+1,y=g+2;s=Vr(this,a,t,n,c,h,u,T,M,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Mf(i,t,e,n,s,r,a,o){let l;if(t.side===Ye?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Gn,o),l===null)return null;Br.copy(o),Br.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Br);return c<e.near||c>e.far?null:{distance:c,point:Br.clone(),object:i}}function Vr(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Nr),i.getVertexPosition(l,Fr),i.getVertexPosition(c,zr);let h=Mf(i,t,e,n,Nr,Fr,zr,Dl);if(h){let u=new N;ci.getBarycoord(Dl,Nr,Fr,zr,u),s&&(h.uv=ci.getInterpolatedAttribute(s,o,l,c,u,new Kt)),r&&(h.uv1=ci.getInterpolatedAttribute(r,o,l,c,u,new Kt)),a&&(h.normal=ci.getInterpolatedAttribute(a,o,l,c,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new N,materialIndex:0};ci.getNormal(Nr,Fr,zr,d.normal),h.face=d,h.barycoord=u}return h}var ps=class i extends qe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Rn(c,3)),this.setAttribute("normal",new Rn(h,3)),this.setAttribute("uv",new Rn(u,2));function m(x,g,p,T,M,y,_,E,A,C,v){let S=y/A,I=_/C,z=y/2,H=_/2,D=E/2,V=A+1,U=C+1,W=0,k=0,Q=new N;for(let it=0;it<U;it++){let tt=it*I-H;for(let gt=0;gt<V;gt++){let _t=gt*S-z;Q[x]=_t*T,Q[g]=tt*M,Q[p]=D,c.push(Q.x,Q.y,Q.z),Q[x]=0,Q[g]=0,Q[p]=E>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(gt/A),u.push(1-it/C),W+=1}}for(let it=0;it<C;it++)for(let tt=0;tt<A;tt++){let gt=d+tt+V*it,_t=d+tt+V*(it+1),Et=d+(tt+1)+V*(it+1),Lt=d+(tt+1)+V*it;l.push(gt,_t,Lt),l.push(_t,Et,Lt),k+=6}o.addGroup(f,k,v),f+=k,d+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Bi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Be(i){let t={};for(let e=0;e<i.length;e++){let n=Bi(i[e]);for(let s in n)t[s]=n[s]}return t}function bf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function zc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$t.workingColorSpace}var fo={clone:Bi,merge:Be},Sf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,be=class extends Pi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sf,this.fragmentShader=Tf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Bi(t.uniforms),this.uniformsGroups=bf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Li=class extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ft,this.projectionMatrix=new Ft,this.projectionMatrixInverse=new Ft,this.coordinateSystem=Sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},oi=new N,kl=new Kt,Ul=new Kt,Fe=class extends Li{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=jr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(zo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return jr*2*Math.atan(Math.tan(zo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(oi.x,oi.y).multiplyScalar(-t/oi.z),oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(oi.x,oi.y).multiplyScalar(-t/oi.z)}getViewSize(t,e){return this.getViewBounds(t,kl,Ul),e.subVectors(Ul,kl)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(zo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},os=-90,cs=1,ia=class extends Oe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Fe(os,cs,t,e);s.layers=this.layers,this.add(s);let r=new Fe(os,cs,t,e);r.layers=this.layers,this.add(r);let a=new Fe(os,cs,t,e);a.layers=this.layers,this.add(a);let o=new Fe(os,cs,t,e);o.layers=this.layers,this.add(o);let l=new Fe(os,cs,t,e);l.layers=this.layers,this.add(l);let c=new Fe(os,cs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Sn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Xs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},js=class extends Ge{constructor(t=[],e=zi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},sa=class extends mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new js(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ps(5,5,5),r=new be({name:"CubemapFromEquirect",uniforms:Bi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ye,blending:qn});r.uniforms.tEquirect.value=e;let a=new he(s,r),o=e.minFilter;return e.minFilter===Ln&&(e.minFilter=He),new ia(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Tn=class extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}},wf={type:"move"},ms=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(wf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Tn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Di=class extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xe,this.environmentIntensity=1,this.environmentRotation=new Xe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Nl=new N,Fl=new Jt,zl=new Jt,Ef=new N,Ol=new Ft,Hr=new N,ac=new gn,Bl=new Ft,oc=new Zs,tr=class extends he{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=dc,this.bindMatrix=new Ft,this.bindMatrixInverse=new Ft,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new We),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Hr),this.boundingBox.expandByPoint(Hr)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new gn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Hr),this.boundingSphere.expandByPoint(Hr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ac.copy(this.boundingSphere),ac.applyMatrix4(s),t.ray.intersectsSphere(ac)!==!1&&(Bl.copy(s).invert(),oc.copy(t.ray).applyMatrix4(Bl),!(this.boundingBox!==null&&oc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,oc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Jt,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===dc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===yh?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Fl.fromBufferAttribute(s.attributes.skinIndex,t),zl.fromBufferAttribute(s.attributes.skinWeight,t),Nl.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=zl.getComponent(r);if(a!==0){let o=Fl.getComponent(r);Ol.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(Ef.copy(Nl).applyMatrix4(Ol),a)}}return e.applyMatrix4(this.bindMatrixInverse)}},gs=class extends Oe{constructor(){super(),this.isBone=!0,this.type="Bone"}},ki=class extends Ge{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Qe,h=Qe,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Vl=new Ft,Af=new Ft,er=class i{constructor(t=[],e=[]){this.uuid=bs(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ft)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Ft;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Af;Vl.multiplyMatrices(o,e[r]),Vl.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new ki(e,t,t,un,xn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new gs),this.bones.push(a),this.boneInverses.push(new Ft().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},Xn=class extends le{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ls=new Ft,Hl=new Ft,Gr=[],Gl=new We,Rf=new Ft,Vs=new he,Hs=new gn,xs=class extends he{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Xn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Rf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new We),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ls),Gl.copy(t.boundingBox).applyMatrix4(ls),this.boundingBox.union(Gl)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new gn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ls),Hs.copy(t.boundingSphere).applyMatrix4(ls),this.boundingSphere.union(Hs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Vs.geometry=this.geometry,Vs.material=this.material,Vs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hs.copy(this.boundingSphere),Hs.applyMatrix4(n),t.ray.intersectsSphere(Hs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ls),Hl.multiplyMatrices(n,ls),Vs.matrixWorld=Hl,Vs.raycast(t,Gr);for(let a=0,o=Gr.length;a<o;a++){let l=Gr[a];l.instanceId=r,l.object=this,e.push(l)}Gr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Xn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ki(new Float32Array(s*this.count),s,this.count,ka,xn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},cc=new N,Cf=new N,If=new zt,An=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=cc.subVectors(n,e).cross(Cf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(cc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||If.getNormalMatrix(t),s=this.coplanarPoint(cc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ei=new gn,Pf=new Kt(.5,.5),Wr=new N,_s=class{constructor(t=new An,e=new An,n=new An,s=new An,r=new An,a=new An){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Sn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],x=r[9],g=r[10],p=r[11],T=r[12],M=r[13],y=r[14],_=r[15];if(s[0].setComponents(c-a,f-h,p-m,_-T).normalize(),s[1].setComponents(c+a,f+h,p+m,_+T).normalize(),s[2].setComponents(c+o,f+u,p+x,_+M).normalize(),s[3].setComponents(c-o,f-u,p-x,_-M).normalize(),n)s[4].setComponents(l,d,g,y).normalize(),s[5].setComponents(c-l,f-d,p-g,_-y).normalize();else if(s[4].setComponents(c-l,f-d,p-g,_-y).normalize(),e===Sn)s[5].setComponents(c+l,f+d,p+g,_+y).normalize();else if(e===Xs)s[5].setComponents(l,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ei.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ei.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ei)}intersectsSprite(t){Ei.center.set(0,0,0);let e=Pf.distanceTo(t.center);return Ei.radius=.7071067811865476+e,Ei.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ei)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Wr.x=s.normal.x>0?t.max.x:t.min.x,Wr.y=s.normal.y>0?t.max.y:t.min.y,Wr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Wr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var nr=class extends Ge{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ir=class extends Ge{constructor(t,e,n=fi,s,r,a,o=Qe,l=Qe,c,h=us,u=1){if(h!==us&&h!==Ms)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ds(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},sr=class extends Ge{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var ra=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Kt:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,s=[],r=[],a=[],o=new N,l=new Ft;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Yt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Yt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function Oc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Xr=new N,lc=new Oc,hc=new Oc,uc=new Oc,rr=class extends ra{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Xr.subVectors(s[0],s[1]).add(s[0]),c=Xr);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Xr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Xr),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),lc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,x,g),hc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,x,g),uc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(lc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),hc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),uc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(lc.calc(l),hc.calc(l),uc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var In=class i extends qe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let T=p*d-a;for(let M=0;M<c;M++){let y=M*u-r;m.push(y,-T,0),x.push(0,0,1),g.push(M/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let T=0;T<o;T++){let M=T+c*p,y=T+c*(p+1),_=T+1+c*(p+1),E=T+1+c*p;f.push(M,y,E),f.push(y,_,E)}this.setIndex(f),this.setAttribute("position",new Rn(m,3)),this.setAttribute("normal",new Rn(x,3)),this.setAttribute("uv",new Rn(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var aa=class extends Pi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},oa=class extends Pi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function qr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Lf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ui=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ca=class extends Ui{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pc,endingEnd:pc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case mc:r=t,o=2*e-n;break;case gc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case mc:a=t,l=2*n-e;break;case gc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,T=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,M=(-1-f)*g+(1.5+f)*x+.5*m,y=f*g-f*x;for(let _=0;_!==o;++_)r[_]=p*a[h+_]+T*a[c+_]+M*a[l+_]+y*a[u+_];return r}},la=class extends Ui{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},ha=class extends Ui{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ln=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qr(e,this.TimeBufferType),this.values=qr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:qr(t.times,Array),values:qr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ha(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new la(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ca(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Gs:e=this.InterpolantFactoryMethodDiscrete;break;case Qr:e=this.InterpolantFactoryMethodLinear;break;case Yr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gs;case this.InterpolantFactoryMethodLinear:return Qr;case this.InterpolantFactoryMethodSmooth:return Yr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Lf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Yr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let x=e[u+m];if(x!==e[d+m]||x!==e[f+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ln.prototype.ValueTypeName="";ln.prototype.TimeBufferType=Float32Array;ln.prototype.ValueBufferType=Float32Array;ln.prototype.DefaultInterpolation=Qr;var hi=class extends ln{constructor(t,e,n){super(t,e,n)}};hi.prototype.ValueTypeName="bool";hi.prototype.ValueBufferType=Array;hi.prototype.DefaultInterpolation=Gs;hi.prototype.InterpolantFactoryMethodLinear=void 0;hi.prototype.InterpolantFactoryMethodSmooth=void 0;var ua=class extends ln{constructor(t,e,n,s){super(t,e,n,s)}};ua.prototype.ValueTypeName="color";var fa=class extends ln{constructor(t,e,n,s){super(t,e,n,s)}};fa.prototype.ValueTypeName="number";var da=class extends Ui{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)ze.slerpFlat(r,0,a,c-o,a,c,l);return r}},ar=class extends ln{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new da(this.times,this.values,this.getValueSize(),t)}};ar.prototype.ValueTypeName="quaternion";ar.prototype.InterpolantFactoryMethodSmooth=void 0;var ui=class extends ln{constructor(t,e,n){super(t,e,n)}};ui.prototype.ValueTypeName="string";ui.prototype.ValueBufferType=Array;ui.prototype.DefaultInterpolation=Gs;ui.prototype.InterpolantFactoryMethodLinear=void 0;ui.prototype.InterpolantFactoryMethodSmooth=void 0;var pa=class extends ln{constructor(t,e,n,s){super(t,e,n,s)}};pa.prototype.ValueTypeName="vector";var ma=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Uh=new ma,ga=class{constructor(t){this.manager=t!==void 0?t:Uh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};ga.DEFAULT_MATERIAL_NAME="__DEFAULT";var xa=class extends Oe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ct(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var fc=new Ft,Wl=new N,Xl=new N,yc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Kt(512,512),this.mapType=hn,this.map=null,this.mapPass=null,this.matrix=new Ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _s,this._frameExtents=new Kt(1,1),this._viewportCount=1,this._viewports=[new Jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Wl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wl),Xl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xl),e.updateMatrixWorld(),fc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(fc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var or=class extends Li{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},vc=class extends yc{constructor(){super(new or(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},cr=class extends xa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new vc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var _a=class extends Fe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Bc="\\[\\]\\.:\\/",Df=new RegExp("["+Bc+"]","g"),Vc="[^"+Bc+"]",kf="[^"+Bc.replace("\\.","")+"]",Uf=/((?:WC+[\/:])*)/.source.replace("WC",Vc),Nf=/(WCOD+)?/.source.replace("WCOD",kf),Ff=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vc),zf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vc),Of=new RegExp("^"+Uf+Nf+Ff+zf+"$"),Bf=["material","materials","bones","map"],Mc=class{constructor(t,e,n){let s=n||de.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},de=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Df,"")}static parseTrackName(t){let e=Of.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Bf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};de.Composite=Mc;de.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};de.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};de.prototype.GetterByBindingType=[de.prototype._getValue_direct,de.prototype._getValue_array,de.prototype._getValue_arrayElement,de.prototype._getValue_toArray];de.prototype.SetterByBindingTypeAndVersioning=[[de.prototype._setValue_direct,de.prototype._setValue_direct_setNeedsUpdate,de.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[de.prototype._setValue_array,de.prototype._setValue_array_setNeedsUpdate,de.prototype._setValue_array_setMatrixWorldNeedsUpdate],[de.prototype._setValue_arrayElement,de.prototype._setValue_arrayElement_setNeedsUpdate,de.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[de.prototype._setValue_fromArray,de.prototype._setValue_fromArray_setNeedsUpdate,de.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rx=new Float32Array(1);function Hc(i,t,e,n){let s=Vf(n);switch(e){case Lc:return i*t;case ka:return i*t/s.components*s.byteLength;case Ua:return i*t/s.components*s.byteLength;case kc:return i*t*2/s.components*s.byteLength;case Na:return i*t*2/s.components*s.byteLength;case Dc:return i*t*3/s.components*s.byteLength;case un:return i*t*4/s.components*s.byteLength;case Fa:return i*t*4/s.components*s.byteLength;case ur:case fr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case dr:case pr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Oa:case Va:return Math.max(i,16)*Math.max(t,8)/4;case za:case Ba:return Math.max(i,8)*Math.max(t,8)/2;case Ha:case Ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ya:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Za:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ja:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case $a:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Qa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ja:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case to:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case eo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case no:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case io:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case so:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ro:case ao:case oo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case co:case lo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ho:case uo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Vf(i){switch(i){case hn:case Rc:return{byteLength:1,components:1};case ys:case Cc:case di:return{byteLength:2,components:1};case La:case Da:return{byteLength:2,components:4};case fi:case Pa:case xn:return{byteLength:4,components:1};case Ic:case Pc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function ru(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Gf(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],x=u[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let x=u[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Wf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xf=`#ifdef USE_ALPHAHASH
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
#endif`,qf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jf=`#ifdef USE_AOMAP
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
#endif`,$f=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qf=`#ifdef USE_BATCHING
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
#endif`,jf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,td=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ed=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,id=`#ifdef USE_IRIDESCENCE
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
#endif`,sd=`#ifdef USE_BUMPMAP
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
#endif`,rd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ad=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,od=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ld=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ud=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,fd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,dd=`#define PI 3.141592653589793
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
} // validated`,pd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,md=`vec3 transformedNormal = objectNormal;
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
#endif`,gd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_d=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Md=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bd=`#ifdef USE_ENVMAP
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
#endif`,Sd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Td=`#ifdef USE_ENVMAP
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
#endif`,wd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ed=`#ifdef USE_ENVMAP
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
#endif`,Ad=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Id=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pd=`#ifdef USE_GRADIENTMAP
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
}`,Ld=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ud=`uniform bool receiveShadow;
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
#endif`,Nd=`#ifdef USE_ENVMAP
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
#endif`,Fd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Od=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vd=`PhysicalMaterial material;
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
#endif`,Hd=`struct PhysicalMaterial {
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
}`,Gd=`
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
#endif`,Wd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$d=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jd=`#if defined( USE_POINTS_UV )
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
#endif`,tp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ep=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,np=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ip=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rp=`#ifdef USE_MORPHTARGETS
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
#endif`,ap=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,op=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,up=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,fp=`#ifdef USE_NORMALMAP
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
#endif`,dp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_p=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,yp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ep=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ap=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rp=`float getShadowMask() {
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
}`,Cp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ip=`#ifdef USE_SKINNING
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
#endif`,Pp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lp=`#ifdef USE_SKINNING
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
#endif`,Dp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Up=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Np=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fp=`#ifdef USE_TRANSMISSION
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
#endif`,zp=`#ifdef USE_TRANSMISSION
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
#endif`,Op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Gp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wp=`uniform sampler2D t2D;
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
}`,Xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kp=`#include <common>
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
}`,Jp=`#if DEPTH_PACKING == 3200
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
}`,$p=`#define DISTANCE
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
}`,Qp=`#define DISTANCE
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
}`,jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,em=`uniform float scale;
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
}`,nm=`uniform vec3 diffuse;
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
}`,im=`#include <common>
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
}`,sm=`uniform vec3 diffuse;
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
}`,rm=`#define LAMBERT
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
}`,am=`#define LAMBERT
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
}`,om=`#define MATCAP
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
}`,cm=`#define MATCAP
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
}`,lm=`#define NORMAL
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
}`,hm=`#define NORMAL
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
}`,um=`#define PHONG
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
}`,fm=`#define PHONG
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
}`,dm=`#define STANDARD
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
}`,pm=`#define STANDARD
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
}`,mm=`#define TOON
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
}`,gm=`#define TOON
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
}`,xm=`uniform float size;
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
}`,_m=`uniform vec3 diffuse;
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
}`,ym=`#include <common>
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
}`,vm=`uniform vec3 color;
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
}`,Mm=`uniform float rotation;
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
}`,bm=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:Wf,alphahash_pars_fragment:Xf,alphamap_fragment:qf,alphamap_pars_fragment:Yf,alphatest_fragment:Zf,alphatest_pars_fragment:Kf,aomap_fragment:Jf,aomap_pars_fragment:$f,batching_pars_vertex:Qf,batching_vertex:jf,begin_vertex:td,beginnormal_vertex:ed,bsdfs:nd,iridescence_fragment:id,bumpmap_pars_fragment:sd,clipping_planes_fragment:rd,clipping_planes_pars_fragment:ad,clipping_planes_pars_vertex:od,clipping_planes_vertex:cd,color_fragment:ld,color_pars_fragment:hd,color_pars_vertex:ud,color_vertex:fd,common:dd,cube_uv_reflection_fragment:pd,defaultnormal_vertex:md,displacementmap_pars_vertex:gd,displacementmap_vertex:xd,emissivemap_fragment:_d,emissivemap_pars_fragment:yd,colorspace_fragment:vd,colorspace_pars_fragment:Md,envmap_fragment:bd,envmap_common_pars_fragment:Sd,envmap_pars_fragment:Td,envmap_pars_vertex:wd,envmap_physical_pars_fragment:Nd,envmap_vertex:Ed,fog_vertex:Ad,fog_pars_vertex:Rd,fog_fragment:Cd,fog_pars_fragment:Id,gradientmap_pars_fragment:Pd,lightmap_pars_fragment:Ld,lights_lambert_fragment:Dd,lights_lambert_pars_fragment:kd,lights_pars_begin:Ud,lights_toon_fragment:Fd,lights_toon_pars_fragment:zd,lights_phong_fragment:Od,lights_phong_pars_fragment:Bd,lights_physical_fragment:Vd,lights_physical_pars_fragment:Hd,lights_fragment_begin:Gd,lights_fragment_maps:Wd,lights_fragment_end:Xd,logdepthbuf_fragment:qd,logdepthbuf_pars_fragment:Yd,logdepthbuf_pars_vertex:Zd,logdepthbuf_vertex:Kd,map_fragment:Jd,map_pars_fragment:$d,map_particle_fragment:Qd,map_particle_pars_fragment:jd,metalnessmap_fragment:tp,metalnessmap_pars_fragment:ep,morphinstance_vertex:np,morphcolor_vertex:ip,morphnormal_vertex:sp,morphtarget_pars_vertex:rp,morphtarget_vertex:ap,normal_fragment_begin:op,normal_fragment_maps:cp,normal_pars_fragment:lp,normal_pars_vertex:hp,normal_vertex:up,normalmap_pars_fragment:fp,clearcoat_normal_fragment_begin:dp,clearcoat_normal_fragment_maps:pp,clearcoat_pars_fragment:mp,iridescence_pars_fragment:gp,opaque_fragment:xp,packing:_p,premultiplied_alpha_fragment:yp,project_vertex:vp,dithering_fragment:Mp,dithering_pars_fragment:bp,roughnessmap_fragment:Sp,roughnessmap_pars_fragment:Tp,shadowmap_pars_fragment:wp,shadowmap_pars_vertex:Ep,shadowmap_vertex:Ap,shadowmask_pars_fragment:Rp,skinbase_vertex:Cp,skinning_pars_vertex:Ip,skinning_vertex:Pp,skinnormal_vertex:Lp,specularmap_fragment:Dp,specularmap_pars_fragment:kp,tonemapping_fragment:Up,tonemapping_pars_fragment:Np,transmission_fragment:Fp,transmission_pars_fragment:zp,uv_pars_fragment:Op,uv_pars_vertex:Bp,uv_vertex:Vp,worldpos_vertex:Hp,background_vert:Gp,background_frag:Wp,backgroundCube_vert:Xp,backgroundCube_frag:qp,cube_vert:Yp,cube_frag:Zp,depth_vert:Kp,depth_frag:Jp,distanceRGBA_vert:$p,distanceRGBA_frag:Qp,equirect_vert:jp,equirect_frag:tm,linedashed_vert:em,linedashed_frag:nm,meshbasic_vert:im,meshbasic_frag:sm,meshlambert_vert:rm,meshlambert_frag:am,meshmatcap_vert:om,meshmatcap_frag:cm,meshnormal_vert:lm,meshnormal_frag:hm,meshphong_vert:um,meshphong_frag:fm,meshphysical_vert:dm,meshphysical_frag:pm,meshtoon_vert:mm,meshtoon_frag:gm,points_vert:xm,points_frag:_m,shadow_vert:ym,shadow_frag:vm,sprite_vert:Mm,sprite_frag:bm},ct={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},Dn={basic:{uniforms:Be([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:Be([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new Ct(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:Be([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:Be([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:Be([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new Ct(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:Be([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:Be([ct.points,ct.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:Be([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:Be([ct.common,ct.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:Be([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:Be([ct.sprite,ct.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:Be([ct.common,ct.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:Be([ct.lights,ct.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};Dn.physical={uniforms:Be([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var po={r:0,b:0,g:0},Vi=new Xe,Sm=new Ft;function Tm(i,t,e,n,s,r,a){let o=new Ct(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function m(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?e:t).get(y)),y}function x(M){let y=!1,_=m(M);_===null?p(o,l):_&&_.isColor&&(p(_,1),y=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(M,y){let _=m(y);_&&(_.isCubeTexture||_.mapping===lr)?(h===void 0&&(h=new he(new ps(1,1,1),new be({name:"BackgroundCubeMaterial",uniforms:Bi(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Vi.copy(y.backgroundRotation),Vi.x*=-1,Vi.y*=-1,Vi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Vi.y*=-1,Vi.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Sm.makeRotationFromEuler(Vi)),h.material.toneMapped=$t.getTransfer(_.colorSpace)!==ae,(u!==_||d!==_.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new he(new In(2,2),new be({name:"BackgroundMaterial",uniforms:Bi(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=$t.getTransfer(_.colorSpace)!==ae,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,f=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,y){M.getRGB(po,zc(i)),n.buffers.color.setClear(po.r,po.g,po.b,y,a)}function T(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,y=1){o.set(M),l=y,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(o,l)},render:x,addToRenderList:g,dispose:T}}function wm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(S,I,z,H,D){let V=!1,U=u(H,z,I);r!==U&&(r=U,c(r.object)),V=f(S,H,z,D),V&&m(S,H,z,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,y(S,I,z,H),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,I,z){let H=z.wireframe===!0,D=n[S.id];D===void 0&&(D={},n[S.id]=D);let V=D[I.id];V===void 0&&(V={},D[I.id]=V);let U=V[H];return U===void 0&&(U=d(l()),V[H]=U),U}function d(S){let I=[],z=[],H=[];for(let D=0;D<e;D++)I[D]=0,z[D]=0,H[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:z,attributeDivisors:H,object:S,attributes:{},index:null}}function f(S,I,z,H){let D=r.attributes,V=I.attributes,U=0,W=z.getAttributes();for(let k in W)if(W[k].location>=0){let it=D[k],tt=V[k];if(tt===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(tt=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(tt=S.instanceColor)),it===void 0||it.attribute!==tt||tt&&it.data!==tt.data)return!0;U++}return r.attributesNum!==U||r.index!==H}function m(S,I,z,H){let D={},V=I.attributes,U=0,W=z.getAttributes();for(let k in W)if(W[k].location>=0){let it=V[k];it===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(it=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(it=S.instanceColor));let tt={};tt.attribute=it,it&&it.data&&(tt.data=it.data),D[k]=tt,U++}r.attributes=D,r.attributesNum=U,r.index=H}function x(){let S=r.newAttributes;for(let I=0,z=S.length;I<z;I++)S[I]=0}function g(S){p(S,0)}function p(S,I){let z=r.newAttributes,H=r.enabledAttributes,D=r.attributeDivisors;z[S]=1,H[S]===0&&(i.enableVertexAttribArray(S),H[S]=1),D[S]!==I&&(i.vertexAttribDivisor(S,I),D[S]=I)}function T(){let S=r.newAttributes,I=r.enabledAttributes;for(let z=0,H=I.length;z<H;z++)I[z]!==S[z]&&(i.disableVertexAttribArray(z),I[z]=0)}function M(S,I,z,H,D,V,U){U===!0?i.vertexAttribIPointer(S,I,z,D,V):i.vertexAttribPointer(S,I,z,H,D,V)}function y(S,I,z,H){x();let D=H.attributes,V=z.getAttributes(),U=I.defaultAttributeValues;for(let W in V){let k=V[W];if(k.location>=0){let Q=D[W];if(Q===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(Q=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(Q=S.instanceColor)),Q!==void 0){let it=Q.normalized,tt=Q.itemSize,gt=t.get(Q);if(gt===void 0)continue;let _t=gt.buffer,Et=gt.type,Lt=gt.bytesPerElement,Y=Et===i.INT||Et===i.UNSIGNED_INT||Q.gpuType===Pa;if(Q.isInterleavedBufferAttribute){let K=Q.data,ut=K.stride,Rt=Q.offset;if(K.isInstancedInterleavedBuffer){for(let vt=0;vt<k.locationSize;vt++)p(k.location+vt,K.meshPerAttribute);S.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let vt=0;vt<k.locationSize;vt++)g(k.location+vt);i.bindBuffer(i.ARRAY_BUFFER,_t);for(let vt=0;vt<k.locationSize;vt++)M(k.location+vt,tt/k.locationSize,Et,it,ut*Lt,(Rt+tt/k.locationSize*vt)*Lt,Y)}else{if(Q.isInstancedBufferAttribute){for(let K=0;K<k.locationSize;K++)p(k.location+K,Q.meshPerAttribute);S.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let K=0;K<k.locationSize;K++)g(k.location+K);i.bindBuffer(i.ARRAY_BUFFER,_t);for(let K=0;K<k.locationSize;K++)M(k.location+K,tt/k.locationSize,Et,it,tt*Lt,tt/k.locationSize*K*Lt,Y)}}else if(U!==void 0){let it=U[W];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(k.location,it);break;case 3:i.vertexAttrib3fv(k.location,it);break;case 4:i.vertexAttrib4fv(k.location,it);break;default:i.vertexAttrib1fv(k.location,it)}}}}T()}function _(){C();for(let S in n){let I=n[S];for(let z in I){let H=I[z];for(let D in H)h(H[D].object),delete H[D];delete I[z]}delete n[S]}}function E(S){if(n[S.id]===void 0)return;let I=n[S.id];for(let z in I){let H=I[z];for(let D in H)h(H[D].object),delete H[D];delete I[z]}delete n[S.id]}function A(S){for(let I in n){let z=n[I];if(z[S.id]===void 0)continue;let H=z[S.id];for(let D in H)h(H[D].object),delete H[D];delete z[S.id]}}function C(){v(),a=!0,r!==s&&(r=s,c(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:v,dispose:_,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:T}}function Em(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)a(c[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*d[x];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Am(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==un&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let C=A===di&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==hn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==xn&&!C)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=m>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:T,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:_,maxSamples:E}}function Rm(i){let t=this,e=null,n=0,s=!1,r=!1,a=new An,o=new zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let T=r?0:n,M=T*4,y=p.clippingState||null;l.value=y,y=h(m,d,M,f);for(let _=0;_!==M;++_)y[_]=e[_];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=f+x*4,T=d.matrixWorldInverse;o.getNormalMatrix(T),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,y=f;M!==x;++M,y+=4)a.copy(u[M]).applyMatrix4(T,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Cm(i){let t=new WeakMap;function e(a,o){return o===Ra?a.mapping=zi:o===Ca&&(a.mapping=Oi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ra||o===Ca)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new sa(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ts=4,Nh=[.125,.215,.35,.446,.526,.582],Wi=20,Gc=new or,Fh=new Ct,Wc=null,Xc=0,qc=0,Yc=!1,Gi=(1+Math.sqrt(5))/2,Ss=1/Gi,zh=[new N(-Gi,Ss,0),new N(Gi,Ss,0),new N(-Ss,0,Gi),new N(Ss,0,Gi),new N(0,Gi,-Ss),new N(0,Gi,Ss),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],Im=new N,xo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Im}=r;Wc=this._renderer.getRenderTarget(),Xc=this._renderer.getActiveCubeFace(),qc=this._renderer.getActiveMipmapLevel(),Yc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Wc,Xc,qc),this._renderer.xr.enabled=Yc,t.scissorTest=!1,mo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===zi||t.mapping===Oi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Wc=this._renderer.getRenderTarget(),Xc=this._renderer.getActiveCubeFace(),qc=this._renderer.getActiveMipmapLevel(),Yc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:He,minFilter:He,generateMipmaps:!1,type:di,format:un,colorSpace:Ii,depthBuffer:!1},s=Oh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Oh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Pm(r)),this._blurMaterial=Lm(r,t,e)}return s}_compileMaterial(t){let e=new he(this._lodPlanes[0],t);this._renderer.compile(e,Gc)}_sceneToCubeUV(t,e,n,s,r){let l=new Fe(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Fh),u.toneMapping=Yn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new Js({name:"PMREM.Background",side:Ye,depthWrite:!1,depthTest:!1}),g=new he(new ps,x),p=!1,T=t.background;T?T.isColor&&(x.color.copy(T),t.background=null,p=!0):(x.color.copy(Fh),p=!0);for(let M=0;M<6;M++){let y=M%3;y===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[M],r.y,r.z)):y===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[M]));let _=this._cubeSize;mo(s,y*_,M>2?_:0,_,_),u.setRenderTarget(s),p&&u.render(g,l),u.render(t,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=T}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===zi||t.mapping===Oi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new he(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;mo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Gc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=zh[(s-r-1)%zh.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new he(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Wi-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):Wi;g>Wi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Wi}`);let p=[],T=0;for(let A=0;A<Wi;++A){let C=A/x,v=Math.exp(-C*C/2);p.push(v),A===0?T+=v:A<g&&(T+=2*v)}for(let A=0;A<p.length;A++)p[A]=p[A]/T;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:M}=this;d.dTheta.value=m,d.mipInt.value=M-n;let y=this._sizeLods[s],_=3*y*(s>M-Ts?s-M+Ts:0),E=4*(this._cubeSize-y);mo(e,_,E,3*y,2*y),l.setRenderTarget(e),l.render(u,Gc)}};function Pm(i){let t=[],e=[],n=[],s=i,r=i-Ts+1+Nh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Ts?l=Nh[a-i+Ts-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,x=3,g=2,p=1,T=new Float32Array(x*m*f),M=new Float32Array(g*m*f),y=new Float32Array(p*m*f);for(let E=0;E<f;E++){let A=E%3*2/3-1,C=E>2?0:-1,v=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];T.set(v,x*m*E),M.set(d,g*m*E);let S=[E,E,E,E,E,E];y.set(S,p*m*E)}let _=new qe;_.setAttribute("position",new le(T,x)),_.setAttribute("uv",new le(M,g)),_.setAttribute("faceIndex",new le(y,p)),t.push(_),s>Ts&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Oh(i,t,e){let n=new mn(i,t,e);return n.texture.mapping=lr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function mo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Lm(i,t,e){let n=new Float32Array(Wi),s=new N(0,1,0);return new be({name:"SphericalGaussianBlur",defines:{n:Wi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:il(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Bh(){return new be({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:il(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Vh(){return new be({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:il(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function il(){return`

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
	`}function Dm(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Ra||l===Ca,h=l===zi||l===Oi;if(c||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new xo(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new xo(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function km(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&fs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Um(i,t,e,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)t.update(d[f],i.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,m=u.attributes.position,x=0;if(f!==null){let T=f.array;x=f.version;for(let M=0,y=T.length;M<y;M+=3){let _=T[M+0],E=T[M+1],A=T[M+2];d.push(_,E,E,A,A,_)}}else if(m!==void 0){let T=m.array;x=m.version;for(let M=0,y=T.length/3-1;M<y;M+=3){let _=M+0,E=M+1,A=M+2;d.push(_,E,E,A,A,_)}}else return;let g=new(Fc(d)?Qs:$s)(d,1);g.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Nm(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),e.update(f,n,1)}function c(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*a,m),e.update(f,n,m))}function h(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,n,1)}function u(d,f,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,m);let p=0;for(let T=0;T<m;T++)p+=f[T]*x[T];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Fm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function zm(i,t,e){let n=new WeakMap,s=new Jt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let v=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",v)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],M=0;f===!0&&(M=1),m===!0&&(M=2),x===!0&&(M=3);let y=o.attributes.position.count*M,_=1;y>t.maxTextureSize&&(_=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let E=new Float32Array(y*_*4*u),A=new Ys(E,y,_,u);A.type=xn,A.needsUpdate=!0;let C=M*4;for(let S=0;S<u;S++){let I=g[S],z=p[S],H=T[S],D=y*_*4*S;for(let V=0;V<I.count;V++){let U=V*C;f===!0&&(s.fromBufferAttribute(I,V),E[D+U+0]=s.x,E[D+U+1]=s.y,E[D+U+2]=s.z,E[D+U+3]=0),m===!0&&(s.fromBufferAttribute(z,V),E[D+U+4]=s.x,E[D+U+5]=s.y,E[D+U+6]=s.z,E[D+U+7]=0),x===!0&&(s.fromBufferAttribute(H,V),E[D+U+8]=s.x,E[D+U+9]=s.y,E[D+U+10]=s.z,E[D+U+11]=H.itemSize===4?s.w:1)}}d={count:u,texture:A,size:new Kt(y,_)},n.set(o,d),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Om(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var au=new Ge,Hh=new ir(1,1),ou=new Ys,cu=new na,lu=new js,Gh=[],Wh=[],Xh=new Float32Array(16),qh=new Float32Array(9),Yh=new Float32Array(4);function Es(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Gh[s];if(r===void 0&&(r=new Float32Array(s),Gh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ae(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Re(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function yo(i,t){let e=Wh[t];e===void 0&&(e=new Int32Array(t),Wh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Bm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Vm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2fv(this.addr,t),Re(e,t)}}function Hm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ae(e,t))return;i.uniform3fv(this.addr,t),Re(e,t)}}function Gm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4fv(this.addr,t),Re(e,t)}}function Wm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,n))return;Yh.set(n),i.uniformMatrix2fv(this.addr,!1,Yh),Re(e,n)}}function Xm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,n))return;qh.set(n),i.uniformMatrix3fv(this.addr,!1,qh),Re(e,n)}}function qm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,n))return;Xh.set(n),i.uniformMatrix4fv(this.addr,!1,Xh),Re(e,n)}}function Ym(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Zm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2iv(this.addr,t),Re(e,t)}}function Km(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;i.uniform3iv(this.addr,t),Re(e,t)}}function Jm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4iv(this.addr,t),Re(e,t)}}function $m(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Qm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2uiv(this.addr,t),Re(e,t)}}function jm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;i.uniform3uiv(this.addr,t),Re(e,t)}}function t0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4uiv(this.addr,t),Re(e,t)}}function e0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Hh.compareFunction=Uc,r=Hh):r=au,e.setTexture2D(t||r,s)}function n0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||cu,s)}function i0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||lu,s)}function s0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ou,s)}function r0(i){switch(i){case 5126:return Bm;case 35664:return Vm;case 35665:return Hm;case 35666:return Gm;case 35674:return Wm;case 35675:return Xm;case 35676:return qm;case 5124:case 35670:return Ym;case 35667:case 35671:return Zm;case 35668:case 35672:return Km;case 35669:case 35673:return Jm;case 5125:return $m;case 36294:return Qm;case 36295:return jm;case 36296:return t0;case 35678:case 36198:case 36298:case 36306:case 35682:return e0;case 35679:case 36299:case 36307:return n0;case 35680:case 36300:case 36308:case 36293:return i0;case 36289:case 36303:case 36311:case 36292:return s0}}function a0(i,t){i.uniform1fv(this.addr,t)}function o0(i,t){let e=Es(t,this.size,2);i.uniform2fv(this.addr,e)}function c0(i,t){let e=Es(t,this.size,3);i.uniform3fv(this.addr,e)}function l0(i,t){let e=Es(t,this.size,4);i.uniform4fv(this.addr,e)}function h0(i,t){let e=Es(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function u0(i,t){let e=Es(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function f0(i,t){let e=Es(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function d0(i,t){i.uniform1iv(this.addr,t)}function p0(i,t){i.uniform2iv(this.addr,t)}function m0(i,t){i.uniform3iv(this.addr,t)}function g0(i,t){i.uniform4iv(this.addr,t)}function x0(i,t){i.uniform1uiv(this.addr,t)}function _0(i,t){i.uniform2uiv(this.addr,t)}function y0(i,t){i.uniform3uiv(this.addr,t)}function v0(i,t){i.uniform4uiv(this.addr,t)}function M0(i,t,e){let n=this.cache,s=t.length,r=yo(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||au,r[a])}function b0(i,t,e){let n=this.cache,s=t.length,r=yo(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||cu,r[a])}function S0(i,t,e){let n=this.cache,s=t.length,r=yo(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||lu,r[a])}function T0(i,t,e){let n=this.cache,s=t.length,r=yo(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ou,r[a])}function w0(i){switch(i){case 5126:return a0;case 35664:return o0;case 35665:return c0;case 35666:return l0;case 35674:return h0;case 35675:return u0;case 35676:return f0;case 5124:case 35670:return d0;case 35667:case 35671:return p0;case 35668:case 35672:return m0;case 35669:case 35673:return g0;case 5125:return x0;case 36294:return _0;case 36295:return y0;case 36296:return v0;case 35678:case 36198:case 36298:case 36306:case 35682:return M0;case 35679:case 36299:case 36307:return b0;case 35680:case 36300:case 36308:case 36293:return S0;case 36289:case 36303:case 36311:case 36292:return T0}}var Kc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=r0(e.type)}},Jc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=w0(e.type)}},$c=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Zc=/(\w+)(\])?(\[|\.)?/g;function Zh(i,t){i.seq.push(t),i.map[t.id]=t}function E0(i,t,e){let n=i.name,s=n.length;for(Zc.lastIndex=0;;){let r=Zc.exec(n),a=Zc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Zh(e,c===void 0?new Kc(o,i,t):new Jc(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new $c(o),Zh(e,u)),e=u}}}var ws=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);E0(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Kh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var A0=37297,R0=0;function C0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Jh=new zt;function I0(i){$t._getMatrix(Jh,$t.workingColorSpace,i);let t=`mat3( ${Jh.elements.map(e=>e.toFixed(4))} )`;switch($t.getTransfer(i)){case Ws:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function $h(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+C0(i.getShaderSource(t),o)}else return r}function P0(i,t){let e=I0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function L0(i,t){let e;switch(t){case fh:e="Linear";break;case dh:e="Reinhard";break;case ph:e="Cineon";break;case mh:e="ACESFilmic";break;case xh:e="AgX";break;case _h:e="Neutral";break;case gh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var go=new N;function D0(){$t.getLuminanceCoefficients(go);let i=go.x.toFixed(4),t=go.y.toFixed(4),e=go.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function k0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mr).join(`
`)}function U0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function N0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function mr(i){return i!==""}function Qh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function jh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var F0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qc(i){return i.replace(F0,O0)}var z0=new Map;function O0(i,t){let e=Wt[t];if(e===void 0){let n=z0.get(t);if(n!==void 0)e=Wt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Qc(e)}var B0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tu(i){return i.replace(B0,V0)}function V0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function eu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function H0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Sc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ya?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Pn&&(t="SHADOWMAP_TYPE_VSM"),t}function G0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case zi:case Oi:t="ENVMAP_TYPE_CUBE";break;case lr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function W0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Oi:t="ENVMAP_MODE_REFRACTION";break}return t}function X0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ec:t="ENVMAP_BLENDING_MULTIPLY";break;case hh:t="ENVMAP_BLENDING_MIX";break;case uh:t="ENVMAP_BLENDING_ADD";break}return t}function q0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Y0(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=H0(e),c=G0(e),h=W0(e),u=X0(e),d=q0(e),f=k0(e),m=U0(r),x=s.createProgram(),g,p,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(mr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(mr).join(`
`),p.length>0&&(p+=`
`)):(g=[eu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mr).join(`
`),p=[eu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yn?"#define TONE_MAPPING":"",e.toneMapping!==Yn?Wt.tonemapping_pars_fragment:"",e.toneMapping!==Yn?L0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,P0("linearToOutputTexel",e.outputColorSpace),D0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(mr).join(`
`)),a=Qc(a),a=Qh(a,e),a=jh(a,e),o=Qc(o),o=Qh(o,e),o=jh(o,e),a=tu(a),o=tu(o),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Nc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=T+g+a,y=T+p+o,_=Kh(s,s.VERTEX_SHADER,M),E=Kh(s,s.FRAGMENT_SHADER,y);s.attachShader(x,_),s.attachShader(x,E),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(I){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(x)||"",H=s.getShaderInfoLog(_)||"",D=s.getShaderInfoLog(E)||"",V=z.trim(),U=H.trim(),W=D.trim(),k=!0,Q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,_,E);else{let it=$h(s,_,"vertex"),tt=$h(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+V+`
`+it+`
`+tt)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(U===""||W==="")&&(Q=!1);Q&&(I.diagnostics={runnable:k,programLog:V,vertexShader:{log:U,prefix:g},fragmentShader:{log:W,prefix:p}})}s.deleteShader(_),s.deleteShader(E),C=new ws(s,x),v=N0(s,x)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let v;this.getAttributes=function(){return v===void 0&&A(this),v};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,A0)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=R0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=_,this.fragmentShader=E,this}var Z0=0,jc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new tl(t),e.set(t,n)),n}},tl=class{constructor(t){this.id=Z0++,this.code=t,this.usedTimes=0}};function K0(i,t,e,n,s,r,a){let o=new Ks,l=new jc,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return c.add(v),v===0?"uv":`uv${v}`}function g(v,S,I,z,H){let D=z.fog,V=H.geometry,U=v.isMeshStandardMaterial?z.environment:null,W=(v.isMeshStandardMaterial?e:t).get(v.envMap||U),k=W&&W.mapping===lr?W.image.height:null,Q=m[v.type];v.precision!==null&&(f=s.getMaxPrecision(v.precision),f!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",f,"instead."));let it=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,tt=it!==void 0?it.length:0,gt=0;V.morphAttributes.position!==void 0&&(gt=1),V.morphAttributes.normal!==void 0&&(gt=2),V.morphAttributes.color!==void 0&&(gt=3);let _t,Et,Lt,Y;if(Q){let ne=Dn[Q];_t=ne.vertexShader,Et=ne.fragmentShader}else _t=v.vertexShader,Et=v.fragmentShader,l.update(v),Lt=l.getVertexShaderID(v),Y=l.getFragmentShaderID(v);let K=i.getRenderTarget(),ut=i.state.buffers.depth.getReversed(),Rt=H.isInstancedMesh===!0,vt=H.isBatchedMesh===!0,qt=!!v.map,ke=!!v.matcap,P=!!W,pe=!!v.aoMap,Bt=!!v.lightMap,Ut=!!v.bumpMap,Mt=!!v.normalMap,me=!!v.displacementMap,bt=!!v.emissiveMap,Gt=!!v.metalnessMap,Ce=!!v.roughnessMap,Me=v.anisotropy>0,R=v.clearcoat>0,b=v.dispersion>0,G=v.iridescence>0,J=v.sheen>0,j=v.transmission>0,Z=Me&&!!v.anisotropyMap,At=R&&!!v.clearcoatMap,at=R&&!!v.clearcoatNormalMap,St=R&&!!v.clearcoatRoughnessMap,Tt=G&&!!v.iridescenceMap,st=G&&!!v.iridescenceThicknessMap,dt=J&&!!v.sheenColorMap,kt=J&&!!v.sheenRoughnessMap,wt=!!v.specularMap,lt=!!v.specularColorMap,Ht=!!v.specularIntensityMap,L=j&&!!v.transmissionMap,rt=j&&!!v.thicknessMap,ot=!!v.gradientMap,mt=!!v.alphaMap,et=v.alphaTest>0,$=!!v.alphaHash,yt=!!v.extensions,Ot=Yn;v.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Ot=i.toneMapping);let ue={shaderID:Q,shaderType:v.type,shaderName:v.name,vertexShader:_t,fragmentShader:Et,defines:v.defines,customVertexShaderID:Lt,customFragmentShaderID:Y,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:f,batching:vt,batchingColor:vt&&H._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&H.instanceColor!==null,instancingMorph:Rt&&H.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Ii,alphaToCoverage:!!v.alphaToCoverage,map:qt,matcap:ke,envMap:P,envMapMode:P&&W.mapping,envMapCubeUVHeight:k,aoMap:pe,lightMap:Bt,bumpMap:Ut,normalMap:Mt,displacementMap:d&&me,emissiveMap:bt,normalMapObjectSpace:Mt&&v.normalMapType===Th,normalMapTangentSpace:Mt&&v.normalMapType===Sh,metalnessMap:Gt,roughnessMap:Ce,anisotropy:Me,anisotropyMap:Z,clearcoat:R,clearcoatMap:At,clearcoatNormalMap:at,clearcoatRoughnessMap:St,dispersion:b,iridescence:G,iridescenceMap:Tt,iridescenceThicknessMap:st,sheen:J,sheenColorMap:dt,sheenRoughnessMap:kt,specularMap:wt,specularColorMap:lt,specularIntensityMap:Ht,transmission:j,transmissionMap:L,thicknessMap:rt,gradientMap:ot,opaque:v.transparent===!1&&v.blending===Ri&&v.alphaToCoverage===!1,alphaMap:mt,alphaTest:et,alphaHash:$,combine:v.combine,mapUv:qt&&x(v.map.channel),aoMapUv:pe&&x(v.aoMap.channel),lightMapUv:Bt&&x(v.lightMap.channel),bumpMapUv:Ut&&x(v.bumpMap.channel),normalMapUv:Mt&&x(v.normalMap.channel),displacementMapUv:me&&x(v.displacementMap.channel),emissiveMapUv:bt&&x(v.emissiveMap.channel),metalnessMapUv:Gt&&x(v.metalnessMap.channel),roughnessMapUv:Ce&&x(v.roughnessMap.channel),anisotropyMapUv:Z&&x(v.anisotropyMap.channel),clearcoatMapUv:At&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:at&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:St&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:st&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:kt&&x(v.sheenRoughnessMap.channel),specularMapUv:wt&&x(v.specularMap.channel),specularColorMapUv:lt&&x(v.specularColorMap.channel),specularIntensityMapUv:Ht&&x(v.specularIntensityMap.channel),transmissionMapUv:L&&x(v.transmissionMap.channel),thicknessMapUv:rt&&x(v.thicknessMap.channel),alphaMapUv:mt&&x(v.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Mt||Me),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!V.attributes.uv&&(qt||mt),fog:!!D,useFog:v.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ut,skinning:H.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:gt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ot,decodeVideoTexture:qt&&v.map.isVideoTexture===!0&&$t.getTransfer(v.map.colorSpace)===ae,decodeVideoTextureEmissive:bt&&v.emissiveMap.isVideoTexture===!0&&$t.getTransfer(v.emissiveMap.colorSpace)===ae,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ze,flipSided:v.side===Ye,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:yt&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(yt&&v.extensions.multiDraw===!0||vt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ue.vertexUv1s=c.has(1),ue.vertexUv2s=c.has(2),ue.vertexUv3s=c.has(3),c.clear(),ue}function p(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let I in v.defines)S.push(I),S.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(T(S,v),M(S,v),S.push(i.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function T(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapCubeUVHeight),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.morphAttributeCount),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function M(v,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),v.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),v.push(o.mask)}function y(v){let S=m[v.type],I;if(S){let z=Dn[S];I=fo.clone(z.uniforms)}else I=v.uniforms;return I}function _(v,S){let I;for(let z=0,H=h.length;z<H;z++){let D=h[z];if(D.cacheKey===S){I=D,++I.usedTimes;break}}return I===void 0&&(I=new Y0(i,S,v,r),h.push(I)),I}function E(v){if(--v.usedTimes===0){let S=h.indexOf(v);h[S]=h[h.length-1],h.pop(),v.destroy()}}function A(v){l.remove(v)}function C(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:_,releaseProgram:E,releaseShaderCache:A,programs:h,dispose:C}}function J0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function $0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function nu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function iu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,f,m,x,g){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),t++,p}function o(u,d,f,m,x,g){let p=a(u,d,f,m,x,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,m,x,g){let p=a(u,d,f,m,x,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||$0),n.length>1&&n.sort(d||nu),s.length>1&&s.sort(d||nu)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Q0(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new iu,i.set(n,[a])):s>=r.length?(a=new iu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function j0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new Ct};break;case"SpotLight":e={position:new N,direction:new N,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":e={color:new Ct,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function tg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var eg=0;function ng(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ig(i){let t=new j0,e=tg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let s=new N,r=new Ft,a=new Ft;function o(c){let h=0,u=0,d=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,T=0,M=0,y=0,_=0,E=0,A=0;c.sort(ng);for(let v=0,S=c.length;v<S;v++){let I=c[v],z=I.color,H=I.intensity,D=I.distance,V=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=z.r*H,u+=z.g*H,d+=z.b*H;else if(I.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(I.sh.coefficients[U],H);A++}else if(I.isDirectionalLight){let U=t.get(I);if(U.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,k=e.get(I);k.shadowIntensity=W.intensity,k.shadowBias=W.bias,k.shadowNormalBias=W.normalBias,k.shadowRadius=W.radius,k.shadowMapSize=W.mapSize,n.directionalShadow[f]=k,n.directionalShadowMap[f]=V,n.directionalShadowMatrix[f]=I.shadow.matrix,T++}n.directional[f]=U,f++}else if(I.isSpotLight){let U=t.get(I);U.position.setFromMatrixPosition(I.matrixWorld),U.color.copy(z).multiplyScalar(H),U.distance=D,U.coneCos=Math.cos(I.angle),U.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),U.decay=I.decay,n.spot[x]=U;let W=I.shadow;if(I.map&&(n.spotLightMap[_]=I.map,_++,W.updateMatrices(I),I.castShadow&&E++),n.spotLightMatrix[x]=W.matrix,I.castShadow){let k=e.get(I);k.shadowIntensity=W.intensity,k.shadowBias=W.bias,k.shadowNormalBias=W.normalBias,k.shadowRadius=W.radius,k.shadowMapSize=W.mapSize,n.spotShadow[x]=k,n.spotShadowMap[x]=V,y++}x++}else if(I.isRectAreaLight){let U=t.get(I);U.color.copy(z).multiplyScalar(H),U.halfWidth.set(I.width*.5,0,0),U.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=U,g++}else if(I.isPointLight){let U=t.get(I);if(U.color.copy(I.color).multiplyScalar(I.intensity),U.distance=I.distance,U.decay=I.decay,I.castShadow){let W=I.shadow,k=e.get(I);k.shadowIntensity=W.intensity,k.shadowBias=W.bias,k.shadowNormalBias=W.normalBias,k.shadowRadius=W.radius,k.shadowMapSize=W.mapSize,k.shadowCameraNear=W.camera.near,k.shadowCameraFar=W.camera.far,n.pointShadow[m]=k,n.pointShadowMap[m]=V,n.pointShadowMatrix[m]=I.shadow.matrix,M++}n.point[m]=U,m++}else if(I.isHemisphereLight){let U=t.get(I);U.skyColor.copy(I.color).multiplyScalar(H),U.groundColor.copy(I.groundColor).multiplyScalar(H),n.hemi[p]=U,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ct.LTC_FLOAT_1,n.rectAreaLTC2=ct.LTC_FLOAT_2):(n.rectAreaLTC1=ct.LTC_HALF_1,n.rectAreaLTC2=ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let C=n.hash;(C.directionalLength!==f||C.pointLength!==m||C.spotLength!==x||C.rectAreaLength!==g||C.hemiLength!==p||C.numDirectionalShadows!==T||C.numPointShadows!==M||C.numSpotShadows!==y||C.numSpotMaps!==_||C.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+_-E,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,C.directionalLength=f,C.pointLength=m,C.spotLength=x,C.rectAreaLength=g,C.hemiLength=p,C.numDirectionalShadows=T,C.numPointShadows=M,C.numSpotShadows=y,C.numSpotMaps=_,C.numLightProbes=A,n.version=eg++)}function l(c,h){let u=0,d=0,f=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,T=c.length;p<T;p++){let M=c[p];if(M.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(M.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(M.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),m++}else if(M.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:n}}function su(i){let t=new ig(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function sg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new su(i),t.set(s,[o])):r>=a.length?(o=new su(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var rg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ag=`uniform sampler2D shadow_pass;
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
}`;function og(i,t,e){let n=new _s,s=new Kt,r=new Kt,a=new Jt,o=new aa({depthPacking:bh}),l=new oa,c={},h=e.maxTextureSize,u={[Gn]:Ye,[Ye]:Gn,[Ze]:Ze},d=new be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:rg,fragmentShader:ag}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new qe;m.setAttribute("position",new le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new he(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sc;let p=this.type;this.render=function(E,A,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let v=i.getRenderTarget(),S=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),z=i.state;z.setBlending(qn),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let H=p!==Pn&&this.type===Pn,D=p===Pn&&this.type!==Pn;for(let V=0,U=E.length;V<U;V++){let W=E[V],k=W.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let Q=k.getFrameExtents();if(s.multiply(Q),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,k.mapSize.y=r.y)),k.map===null||H===!0||D===!0){let tt=this.type!==Pn?{minFilter:Qe,magFilter:Qe}:{};k.map!==null&&k.map.dispose(),k.map=new mn(s.x,s.y,tt),k.map.texture.name=W.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let it=k.getViewportCount();for(let tt=0;tt<it;tt++){let gt=k.getViewport(tt);a.set(r.x*gt.x,r.y*gt.y,r.x*gt.z,r.y*gt.w),z.viewport(a),k.updateMatrices(W,tt),n=k.getFrustum(),y(A,C,k.camera,W,this.type)}k.isPointLightShadow!==!0&&this.type===Pn&&T(k,C),k.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(v,S,I)};function T(E,A){let C=t.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new mn(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(A,null,C,d,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(A,null,C,f,x,null)}function M(E,A,C,v){let S=null,I=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)S=I;else if(S=C.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let z=S.uuid,H=A.uuid,D=c[z];D===void 0&&(D={},c[z]=D);let V=D[H];V===void 0&&(V=S.clone(),D[H]=V,A.addEventListener("dispose",_)),S=V}if(S.visible=A.visible,S.wireframe=A.wireframe,v===Pn?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:u[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let z=i.properties.get(S);z.light=C}return S}function y(E,A,C,v,S){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===Pn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);let H=t.update(E),D=E.material;if(Array.isArray(D)){let V=H.groups;for(let U=0,W=V.length;U<W;U++){let k=V[U],Q=D[k.materialIndex];if(Q&&Q.visible){let it=M(E,Q,v,S);E.onBeforeShadow(i,E,A,C,H,it,k),i.renderBufferDirect(C,null,H,it,E,k),E.onAfterShadow(i,E,A,C,H,it,k)}}}else if(D.visible){let V=M(E,D,v,S);E.onBeforeShadow(i,E,A,C,H,V,null),i.renderBufferDirect(C,null,H,V,E,null),E.onAfterShadow(i,E,A,C,H,V,null)}}let z=E.children;for(let H=0,D=z.length;H<D;H++)y(z[H],A,C,v,S)}function _(E){E.target.removeEventListener("dispose",_);for(let C in c){let v=c[C],S=E.target.uuid;S in v&&(v[S].dispose(),delete v[S])}}}var cg={[Ma]:ba,[Sa]:Ea,[Ta]:Aa,[Ci]:wa,[ba]:Ma,[Ea]:Sa,[Aa]:Ta,[wa]:Ci};function lg(i,t){function e(){let L=!1,rt=new Jt,ot=null,mt=new Jt(0,0,0,0);return{setMask:function(et){ot!==et&&!L&&(i.colorMask(et,et,et,et),ot=et)},setLocked:function(et){L=et},setClear:function(et,$,yt,Ot,ue){ue===!0&&(et*=Ot,$*=Ot,yt*=Ot),rt.set(et,$,yt,Ot),mt.equals(rt)===!1&&(i.clearColor(et,$,yt,Ot),mt.copy(rt))},reset:function(){L=!1,ot=null,mt.set(-1,0,0,0)}}}function n(){let L=!1,rt=!1,ot=null,mt=null,et=null;return{setReversed:function($){if(rt!==$){let yt=t.get("EXT_clip_control");$?yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.ZERO_TO_ONE_EXT):yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.NEGATIVE_ONE_TO_ONE_EXT),rt=$;let Ot=et;et=null,this.setClear(Ot)}},getReversed:function(){return rt},setTest:function($){$?K(i.DEPTH_TEST):ut(i.DEPTH_TEST)},setMask:function($){ot!==$&&!L&&(i.depthMask($),ot=$)},setFunc:function($){if(rt&&($=cg[$]),mt!==$){switch($){case Ma:i.depthFunc(i.NEVER);break;case ba:i.depthFunc(i.ALWAYS);break;case Sa:i.depthFunc(i.LESS);break;case Ci:i.depthFunc(i.LEQUAL);break;case Ta:i.depthFunc(i.EQUAL);break;case wa:i.depthFunc(i.GEQUAL);break;case Ea:i.depthFunc(i.GREATER);break;case Aa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}mt=$}},setLocked:function($){L=$},setClear:function($){et!==$&&(rt&&($=1-$),i.clearDepth($),et=$)},reset:function(){L=!1,ot=null,mt=null,et=null,rt=!1}}}function s(){let L=!1,rt=null,ot=null,mt=null,et=null,$=null,yt=null,Ot=null,ue=null;return{setTest:function(ne){L||(ne?K(i.STENCIL_TEST):ut(i.STENCIL_TEST))},setMask:function(ne){rt!==ne&&!L&&(i.stencilMask(ne),rt=ne)},setFunc:function(ne,Nn,En){(ot!==ne||mt!==Nn||et!==En)&&(i.stencilFunc(ne,Nn,En),ot=ne,mt=Nn,et=En)},setOp:function(ne,Nn,En){($!==ne||yt!==Nn||Ot!==En)&&(i.stencilOp(ne,Nn,En),$=ne,yt=Nn,Ot=En)},setLocked:function(ne){L=ne},setClear:function(ne){ue!==ne&&(i.clearStencil(ne),ue=ne)},reset:function(){L=!1,rt=null,ot=null,mt=null,et=null,$=null,yt=null,Ot=null,ue=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,T=null,M=null,y=null,_=null,E=null,A=new Ct(0,0,0),C=0,v=!1,S=null,I=null,z=null,H=null,D=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,W=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(k)[1]),U=W>=1):k.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),U=W>=2);let Q=null,it={},tt=i.getParameter(i.SCISSOR_BOX),gt=i.getParameter(i.VIEWPORT),_t=new Jt().fromArray(tt),Et=new Jt().fromArray(gt);function Lt(L,rt,ot,mt){let et=new Uint8Array(4),$=i.createTexture();i.bindTexture(L,$),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let yt=0;yt<ot;yt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,mt,0,i.RGBA,i.UNSIGNED_BYTE,et):i.texImage2D(rt+yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,et);return $}let Y={};Y[i.TEXTURE_2D]=Lt(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=Lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=Lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=Lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),K(i.DEPTH_TEST),a.setFunc(Ci),Ut(!1),Mt(bc),K(i.CULL_FACE),pe(qn);function K(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function ut(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Rt(L,rt){return u[L]!==rt?(i.bindFramebuffer(L,rt),u[L]=rt,L===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=rt),L===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=rt),!0):!1}function vt(L,rt){let ot=f,mt=!1;if(L){ot=d.get(rt),ot===void 0&&(ot=[],d.set(rt,ot));let et=L.textures;if(ot.length!==et.length||ot[0]!==i.COLOR_ATTACHMENT0){for(let $=0,yt=et.length;$<yt;$++)ot[$]=i.COLOR_ATTACHMENT0+$;ot.length=et.length,mt=!0}}else ot[0]!==i.BACK&&(ot[0]=i.BACK,mt=!0);mt&&i.drawBuffers(ot)}function qt(L){return m!==L?(i.useProgram(L),m=L,!0):!1}let ke={[Cn]:i.FUNC_ADD,[Zl]:i.FUNC_SUBTRACT,[Kl]:i.FUNC_REVERSE_SUBTRACT};ke[Jl]=i.MIN,ke[$l]=i.MAX;let P={[Ql]:i.ZERO,[Fi]:i.ONE,[jl]:i.SRC_COLOR,[Zr]:i.SRC_ALPHA,[rh]:i.SRC_ALPHA_SATURATE,[ih]:i.DST_COLOR,[eh]:i.DST_ALPHA,[th]:i.ONE_MINUS_SRC_COLOR,[Kr]:i.ONE_MINUS_SRC_ALPHA,[sh]:i.ONE_MINUS_DST_COLOR,[nh]:i.ONE_MINUS_DST_ALPHA,[ah]:i.CONSTANT_COLOR,[oh]:i.ONE_MINUS_CONSTANT_COLOR,[ch]:i.CONSTANT_ALPHA,[lh]:i.ONE_MINUS_CONSTANT_ALPHA};function pe(L,rt,ot,mt,et,$,yt,Ot,ue,ne){if(L===qn){x===!0&&(ut(i.BLEND),x=!1);return}if(x===!1&&(K(i.BLEND),x=!0),L!==va){if(L!==g||ne!==v){if((p!==Cn||y!==Cn)&&(i.blendEquation(i.FUNC_ADD),p=Cn,y=Cn),ne)switch(L){case Ri:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ni:i.blendFunc(i.ONE,i.ONE);break;case Tc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Ri:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ni:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Tc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}T=null,M=null,_=null,E=null,A.set(0,0,0),C=0,g=L,v=ne}return}et=et||rt,$=$||ot,yt=yt||mt,(rt!==p||et!==y)&&(i.blendEquationSeparate(ke[rt],ke[et]),p=rt,y=et),(ot!==T||mt!==M||$!==_||yt!==E)&&(i.blendFuncSeparate(P[ot],P[mt],P[$],P[yt]),T=ot,M=mt,_=$,E=yt),(Ot.equals(A)===!1||ue!==C)&&(i.blendColor(Ot.r,Ot.g,Ot.b,ue),A.copy(Ot),C=ue),g=L,v=!1}function Bt(L,rt){L.side===Ze?ut(i.CULL_FACE):K(i.CULL_FACE);let ot=L.side===Ye;rt&&(ot=!ot),Ut(ot),L.blending===Ri&&L.transparent===!1?pe(qn):pe(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let mt=L.stencilWrite;o.setTest(mt),mt&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),bt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ut(L){S!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),S=L)}function Mt(L){L!==ql?(K(i.CULL_FACE),L!==I&&(L===bc?i.cullFace(i.BACK):L===Yl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ut(i.CULL_FACE),I=L}function me(L){L!==z&&(U&&i.lineWidth(L),z=L)}function bt(L,rt,ot){L?(K(i.POLYGON_OFFSET_FILL),(H!==rt||D!==ot)&&(i.polygonOffset(rt,ot),H=rt,D=ot)):ut(i.POLYGON_OFFSET_FILL)}function Gt(L){L?K(i.SCISSOR_TEST):ut(i.SCISSOR_TEST)}function Ce(L){L===void 0&&(L=i.TEXTURE0+V-1),Q!==L&&(i.activeTexture(L),Q=L)}function Me(L,rt,ot){ot===void 0&&(Q===null?ot=i.TEXTURE0+V-1:ot=Q);let mt=it[ot];mt===void 0&&(mt={type:void 0,texture:void 0},it[ot]=mt),(mt.type!==L||mt.texture!==rt)&&(Q!==ot&&(i.activeTexture(ot),Q=ot),i.bindTexture(L,rt||Y[L]),mt.type=L,mt.texture=rt)}function R(){let L=it[Q];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function J(){try{i.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function j(){try{i.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Z(){try{i.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function At(){try{i.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function at(){try{i.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function St(){try{i.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Tt(){try{i.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function st(){try{i.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function dt(L){_t.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),_t.copy(L))}function kt(L){Et.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),Et.copy(L))}function wt(L,rt){let ot=c.get(rt);ot===void 0&&(ot=new WeakMap,c.set(rt,ot));let mt=ot.get(L);mt===void 0&&(mt=i.getUniformBlockIndex(rt,L.name),ot.set(L,mt))}function lt(L,rt){let mt=c.get(rt).get(L);l.get(rt)!==mt&&(i.uniformBlockBinding(rt,mt,L.__bindingPointIndex),l.set(rt,mt))}function Ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Q=null,it={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,T=null,M=null,y=null,_=null,E=null,A=new Ct(0,0,0),C=0,v=!1,S=null,I=null,z=null,H=null,D=null,_t.set(0,0,i.canvas.width,i.canvas.height),Et.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:K,disable:ut,bindFramebuffer:Rt,drawBuffers:vt,useProgram:qt,setBlending:pe,setMaterial:Bt,setFlipSided:Ut,setCullFace:Mt,setLineWidth:me,setPolygonOffset:bt,setScissorTest:Gt,activeTexture:Ce,bindTexture:Me,unbindTexture:R,compressedTexImage2D:b,compressedTexImage3D:G,texImage2D:Tt,texImage3D:st,updateUBOMapping:wt,uniformBlockBinding:lt,texStorage2D:at,texStorage3D:St,texSubImage2D:J,texSubImage3D:j,compressedTexSubImage2D:Z,compressedTexSubImage3D:At,scissor:dt,viewport:kt,reset:Ht}}function hg(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Kt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,b){return f?new OffscreenCanvas(R,b):qs("canvas")}function x(R,b,G){let J=1,j=Me(R);if((j.width>G||j.height>G)&&(J=G/Math.max(j.width,j.height)),J<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Z=Math.floor(J*j.width),At=Math.floor(J*j.height);u===void 0&&(u=m(Z,At));let at=b?m(Z,At):u;return at.width=Z,at.height=At,at.getContext("2d").drawImage(R,0,0,Z,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+Z+"x"+At+")."),at}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),R;return R}function g(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(R,b,G,J,j=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Z=b;if(b===i.RED&&(G===i.FLOAT&&(Z=i.R32F),G===i.HALF_FLOAT&&(Z=i.R16F),G===i.UNSIGNED_BYTE&&(Z=i.R8)),b===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.R8UI),G===i.UNSIGNED_SHORT&&(Z=i.R16UI),G===i.UNSIGNED_INT&&(Z=i.R32UI),G===i.BYTE&&(Z=i.R8I),G===i.SHORT&&(Z=i.R16I),G===i.INT&&(Z=i.R32I)),b===i.RG&&(G===i.FLOAT&&(Z=i.RG32F),G===i.HALF_FLOAT&&(Z=i.RG16F),G===i.UNSIGNED_BYTE&&(Z=i.RG8)),b===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.RG8UI),G===i.UNSIGNED_SHORT&&(Z=i.RG16UI),G===i.UNSIGNED_INT&&(Z=i.RG32UI),G===i.BYTE&&(Z=i.RG8I),G===i.SHORT&&(Z=i.RG16I),G===i.INT&&(Z=i.RG32I)),b===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),G===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),G===i.UNSIGNED_INT&&(Z=i.RGB32UI),G===i.BYTE&&(Z=i.RGB8I),G===i.SHORT&&(Z=i.RGB16I),G===i.INT&&(Z=i.RGB32I)),b===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),G===i.UNSIGNED_INT&&(Z=i.RGBA32UI),G===i.BYTE&&(Z=i.RGBA8I),G===i.SHORT&&(Z=i.RGBA16I),G===i.INT&&(Z=i.RGBA32I)),b===i.RGB&&(G===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),b===i.RGBA){let At=j?Ws:$t.getTransfer(J);G===i.FLOAT&&(Z=i.RGBA32F),G===i.HALF_FLOAT&&(Z=i.RGBA16F),G===i.UNSIGNED_BYTE&&(Z=At===ae?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function y(R,b){let G;return R?b===null||b===fi||b===vs?G=i.DEPTH24_STENCIL8:b===xn?G=i.DEPTH32F_STENCIL8:b===ys&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===fi||b===vs?G=i.DEPTH_COMPONENT24:b===xn?G=i.DEPTH_COMPONENT32F:b===ys&&(G=i.DEPTH_COMPONENT16),G}function _(R,b){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==Qe&&R.minFilter!==He?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function E(R){let b=R.target;b.removeEventListener("dispose",E),C(b),b.isVideoTexture&&h.delete(b)}function A(R){let b=R.target;b.removeEventListener("dispose",A),S(b)}function C(R){let b=n.get(R);if(b.__webglInit===void 0)return;let G=R.source,J=d.get(G);if(J){let j=J[b.__cacheKey];j.usedTimes--,j.usedTimes===0&&v(R),Object.keys(J).length===0&&d.delete(G)}n.remove(R)}function v(R){let b=n.get(R);i.deleteTexture(b.__webglTexture);let G=R.source,J=d.get(G);delete J[b.__cacheKey],a.memory.textures--}function S(R){let b=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(b.__webglFramebuffer[J]))for(let j=0;j<b.__webglFramebuffer[J].length;j++)i.deleteFramebuffer(b.__webglFramebuffer[J][j]);else i.deleteFramebuffer(b.__webglFramebuffer[J]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[J])}else{if(Array.isArray(b.__webglFramebuffer))for(let J=0;J<b.__webglFramebuffer.length;J++)i.deleteFramebuffer(b.__webglFramebuffer[J]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let J=0;J<b.__webglColorRenderbuffer.length;J++)b.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[J]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let G=R.textures;for(let J=0,j=G.length;J<j;J++){let Z=n.get(G[J]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(G[J])}n.remove(R)}let I=0;function z(){I=0}function H(){let R=I;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),I+=1,R}function D(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function V(R,b){let G=n.get(R);if(R.isVideoTexture&&Gt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){let J=R.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(G,R,b);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+b)}function U(R,b){let G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){Y(G,R,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+b)}function W(R,b){let G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){Y(G,R,b);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+b)}function k(R,b){let G=n.get(R);if(R.version>0&&G.__version!==R.version){K(G,R,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+b)}let Q={[Jr]:i.REPEAT,[li]:i.CLAMP_TO_EDGE,[$r]:i.MIRRORED_REPEAT},it={[Qe]:i.NEAREST,[vh]:i.NEAREST_MIPMAP_NEAREST,[hr]:i.NEAREST_MIPMAP_LINEAR,[He]:i.LINEAR,[Ia]:i.LINEAR_MIPMAP_NEAREST,[Ln]:i.LINEAR_MIPMAP_LINEAR},tt={[wh]:i.NEVER,[Ph]:i.ALWAYS,[Eh]:i.LESS,[Uc]:i.LEQUAL,[Ah]:i.EQUAL,[Ih]:i.GEQUAL,[Rh]:i.GREATER,[Ch]:i.NOTEQUAL};function gt(R,b){if(b.type===xn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===He||b.magFilter===Ia||b.magFilter===hr||b.magFilter===Ln||b.minFilter===He||b.minFilter===Ia||b.minFilter===hr||b.minFilter===Ln)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Q[b.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Q[b.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Q[b.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,it[b.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,it[b.minFilter]),b.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,tt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Qe||b.minFilter!==hr&&b.minFilter!==Ln||b.type===xn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function _t(R,b){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",E));let J=b.source,j=d.get(J);j===void 0&&(j={},d.set(J,j));let Z=D(b);if(Z!==R.__cacheKey){j[Z]===void 0&&(j[Z]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),j[Z].usedTimes++;let At=j[R.__cacheKey];At!==void 0&&(j[R.__cacheKey].usedTimes--,At.usedTimes===0&&v(b)),R.__cacheKey=Z,R.__webglTexture=j[Z].texture}return G}function Et(R,b,G){return Math.floor(Math.floor(R/G)/b)}function Lt(R,b,G,J){let Z=R.updateRanges;if(Z.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,G,J,b.data);else{Z.sort((st,dt)=>st.start-dt.start);let At=0;for(let st=1;st<Z.length;st++){let dt=Z[At],kt=Z[st],wt=dt.start+dt.count,lt=Et(kt.start,b.width,4),Ht=Et(dt.start,b.width,4);kt.start<=wt+1&&lt===Ht&&Et(kt.start+kt.count-1,b.width,4)===lt?dt.count=Math.max(dt.count,kt.start+kt.count-dt.start):(++At,Z[At]=kt)}Z.length=At+1;let at=i.getParameter(i.UNPACK_ROW_LENGTH),St=i.getParameter(i.UNPACK_SKIP_PIXELS),Tt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let st=0,dt=Z.length;st<dt;st++){let kt=Z[st],wt=Math.floor(kt.start/4),lt=Math.ceil(kt.count/4),Ht=wt%b.width,L=Math.floor(wt/b.width),rt=lt,ot=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ht),i.pixelStorei(i.UNPACK_SKIP_ROWS,L),e.texSubImage2D(i.TEXTURE_2D,0,Ht,L,rt,ot,G,J,b.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,at),i.pixelStorei(i.UNPACK_SKIP_PIXELS,St),i.pixelStorei(i.UNPACK_SKIP_ROWS,Tt)}}function Y(R,b,G){let J=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(J=i.TEXTURE_3D);let j=_t(R,b),Z=b.source;e.bindTexture(J,R.__webglTexture,i.TEXTURE0+G);let At=n.get(Z);if(Z.version!==At.__version||j===!0){e.activeTexture(i.TEXTURE0+G);let at=$t.getPrimaries($t.workingColorSpace),St=b.colorSpace===Zn?null:$t.getPrimaries(b.colorSpace),Tt=b.colorSpace===Zn||at===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let st=x(b.image,!1,s.maxTextureSize);st=Ce(b,st);let dt=r.convert(b.format,b.colorSpace),kt=r.convert(b.type),wt=M(b.internalFormat,dt,kt,b.colorSpace,b.isVideoTexture);gt(J,b);let lt,Ht=b.mipmaps,L=b.isVideoTexture!==!0,rt=At.__version===void 0||j===!0,ot=Z.dataReady,mt=_(b,st);if(b.isDepthTexture)wt=y(b.format===Ms,b.type),rt&&(L?e.texStorage2D(i.TEXTURE_2D,1,wt,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,wt,st.width,st.height,0,dt,kt,null));else if(b.isDataTexture)if(Ht.length>0){L&&rt&&e.texStorage2D(i.TEXTURE_2D,mt,wt,Ht[0].width,Ht[0].height);for(let et=0,$=Ht.length;et<$;et++)lt=Ht[et],L?ot&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,lt.width,lt.height,dt,kt,lt.data):e.texImage2D(i.TEXTURE_2D,et,wt,lt.width,lt.height,0,dt,kt,lt.data);b.generateMipmaps=!1}else L?(rt&&e.texStorage2D(i.TEXTURE_2D,mt,wt,st.width,st.height),ot&&Lt(b,st,dt,kt)):e.texImage2D(i.TEXTURE_2D,0,wt,st.width,st.height,0,dt,kt,st.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){L&&rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,wt,Ht[0].width,Ht[0].height,st.depth);for(let et=0,$=Ht.length;et<$;et++)if(lt=Ht[et],b.format!==un)if(dt!==null)if(L){if(ot)if(b.layerUpdates.size>0){let yt=Hc(lt.width,lt.height,b.format,b.type);for(let Ot of b.layerUpdates){let ue=lt.data.subarray(Ot*yt/lt.data.BYTES_PER_ELEMENT,(Ot+1)*yt/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,Ot,lt.width,lt.height,1,dt,ue)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,lt.width,lt.height,st.depth,dt,lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,wt,lt.width,lt.height,st.depth,0,lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?ot&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,lt.width,lt.height,st.depth,dt,kt,lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,wt,lt.width,lt.height,st.depth,0,dt,kt,lt.data)}else{L&&rt&&e.texStorage2D(i.TEXTURE_2D,mt,wt,Ht[0].width,Ht[0].height);for(let et=0,$=Ht.length;et<$;et++)lt=Ht[et],b.format!==un?dt!==null?L?ot&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,lt.width,lt.height,dt,lt.data):e.compressedTexImage2D(i.TEXTURE_2D,et,wt,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?ot&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,lt.width,lt.height,dt,kt,lt.data):e.texImage2D(i.TEXTURE_2D,et,wt,lt.width,lt.height,0,dt,kt,lt.data)}else if(b.isDataArrayTexture)if(L){if(rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,wt,st.width,st.height,st.depth),ot)if(b.layerUpdates.size>0){let et=Hc(st.width,st.height,b.format,b.type);for(let $ of b.layerUpdates){let yt=st.data.subarray($*et/st.data.BYTES_PER_ELEMENT,($+1)*et/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$,st.width,st.height,1,dt,kt,yt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,dt,kt,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,wt,st.width,st.height,st.depth,0,dt,kt,st.data);else if(b.isData3DTexture)L?(rt&&e.texStorage3D(i.TEXTURE_3D,mt,wt,st.width,st.height,st.depth),ot&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,dt,kt,st.data)):e.texImage3D(i.TEXTURE_3D,0,wt,st.width,st.height,st.depth,0,dt,kt,st.data);else if(b.isFramebufferTexture){if(rt)if(L)e.texStorage2D(i.TEXTURE_2D,mt,wt,st.width,st.height);else{let et=st.width,$=st.height;for(let yt=0;yt<mt;yt++)e.texImage2D(i.TEXTURE_2D,yt,wt,et,$,0,dt,kt,null),et>>=1,$>>=1}}else if(Ht.length>0){if(L&&rt){let et=Me(Ht[0]);e.texStorage2D(i.TEXTURE_2D,mt,wt,et.width,et.height)}for(let et=0,$=Ht.length;et<$;et++)lt=Ht[et],L?ot&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,dt,kt,lt):e.texImage2D(i.TEXTURE_2D,et,wt,dt,kt,lt);b.generateMipmaps=!1}else if(L){if(rt){let et=Me(st);e.texStorage2D(i.TEXTURE_2D,mt,wt,et.width,et.height)}ot&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,kt,st)}else e.texImage2D(i.TEXTURE_2D,0,wt,dt,kt,st);g(b)&&p(J),At.__version=Z.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function K(R,b,G){if(b.image.length!==6)return;let J=_t(R,b),j=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+G);let Z=n.get(j);if(j.version!==Z.__version||J===!0){e.activeTexture(i.TEXTURE0+G);let At=$t.getPrimaries($t.workingColorSpace),at=b.colorSpace===Zn?null:$t.getPrimaries(b.colorSpace),St=b.colorSpace===Zn||At===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let Tt=b.isCompressedTexture||b.image[0].isCompressedTexture,st=b.image[0]&&b.image[0].isDataTexture,dt=[];for(let $=0;$<6;$++)!Tt&&!st?dt[$]=x(b.image[$],!0,s.maxCubemapSize):dt[$]=st?b.image[$].image:b.image[$],dt[$]=Ce(b,dt[$]);let kt=dt[0],wt=r.convert(b.format,b.colorSpace),lt=r.convert(b.type),Ht=M(b.internalFormat,wt,lt,b.colorSpace),L=b.isVideoTexture!==!0,rt=Z.__version===void 0||J===!0,ot=j.dataReady,mt=_(b,kt);gt(i.TEXTURE_CUBE_MAP,b);let et;if(Tt){L&&rt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,Ht,kt.width,kt.height);for(let $=0;$<6;$++){et=dt[$].mipmaps;for(let yt=0;yt<et.length;yt++){let Ot=et[yt];b.format!==un?wt!==null?L?ot&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,yt,0,0,Ot.width,Ot.height,wt,Ot.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,yt,Ht,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,yt,0,0,Ot.width,Ot.height,wt,lt,Ot.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,yt,Ht,Ot.width,Ot.height,0,wt,lt,Ot.data)}}}else{if(et=b.mipmaps,L&&rt){et.length>0&&mt++;let $=Me(dt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,Ht,$.width,$.height)}for(let $=0;$<6;$++)if(st){L?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,dt[$].width,dt[$].height,wt,lt,dt[$].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ht,dt[$].width,dt[$].height,0,wt,lt,dt[$].data);for(let yt=0;yt<et.length;yt++){let ue=et[yt].image[$].image;L?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,yt+1,0,0,ue.width,ue.height,wt,lt,ue.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,yt+1,Ht,ue.width,ue.height,0,wt,lt,ue.data)}}else{L?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,wt,lt,dt[$]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ht,wt,lt,dt[$]);for(let yt=0;yt<et.length;yt++){let Ot=et[yt];L?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,yt+1,0,0,wt,lt,Ot.image[$]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,yt+1,Ht,wt,lt,Ot.image[$])}}}g(b)&&p(i.TEXTURE_CUBE_MAP),Z.__version=j.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function ut(R,b,G,J,j,Z){let At=r.convert(G.format,G.colorSpace),at=r.convert(G.type),St=M(G.internalFormat,At,at,G.colorSpace),Tt=n.get(b),st=n.get(G);if(st.__renderTarget=b,!Tt.__hasExternalTextures){let dt=Math.max(1,b.width>>Z),kt=Math.max(1,b.height>>Z);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,Z,St,dt,kt,b.depth,0,At,at,null):e.texImage2D(j,Z,St,dt,kt,0,At,at,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),bt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,j,st.__webglTexture,0,me(b)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,j,st.__webglTexture,Z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Rt(R,b,G){if(i.bindRenderbuffer(i.RENDERBUFFER,R),b.depthBuffer){let J=b.depthTexture,j=J&&J.isDepthTexture?J.type:null,Z=y(b.stencilBuffer,j),At=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=me(b);bt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at,Z,b.width,b.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,at,Z,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Z,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,R)}else{let J=b.textures;for(let j=0;j<J.length;j++){let Z=J[j],At=r.convert(Z.format,Z.colorSpace),at=r.convert(Z.type),St=M(Z.internalFormat,At,at,Z.colorSpace),Tt=me(b);G&&bt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt,St,b.width,b.height):bt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt,St,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,St,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function vt(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(b.depthTexture);J.__renderTarget=b,(!J.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),V(b.depthTexture,0);let j=J.__webglTexture,Z=me(b);if(b.depthTexture.format===us)bt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0);else if(b.depthTexture.format===Ms)bt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function qt(R){let b=n.get(R),G=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let J=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),J){let j=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,J.removeEventListener("dispose",j)};J.addEventListener("dispose",j),b.__depthDisposeCallback=j}b.__boundDepthTexture=J}if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let J=R.texture.mipmaps;J&&J.length>0?vt(b.__webglFramebuffer[0],R):vt(b.__webglFramebuffer,R)}else if(G){b.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[J]),b.__webglDepthbuffer[J]===void 0)b.__webglDepthbuffer[J]=i.createRenderbuffer(),Rt(b.__webglDepthbuffer[J],R,!1);else{let j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=b.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,Z)}}else{let J=R.texture.mipmaps;if(J&&J.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Rt(b.__webglDepthbuffer,R,!1);else{let j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,Z)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ke(R,b,G){let J=n.get(R);b!==void 0&&ut(J.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&qt(R)}function P(R){let b=R.texture,G=n.get(R),J=n.get(b);R.addEventListener("dispose",A);let j=R.textures,Z=R.isWebGLCubeRenderTarget===!0,At=j.length>1;if(At||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=b.version,a.memory.textures++),Z){G.__webglFramebuffer=[];for(let at=0;at<6;at++)if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer[at]=[];for(let St=0;St<b.mipmaps.length;St++)G.__webglFramebuffer[at][St]=i.createFramebuffer()}else G.__webglFramebuffer[at]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer=[];for(let at=0;at<b.mipmaps.length;at++)G.__webglFramebuffer[at]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(At)for(let at=0,St=j.length;at<St;at++){let Tt=n.get(j[at]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&bt(R)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let at=0;at<j.length;at++){let St=j[at];G.__webglColorRenderbuffer[at]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[at]);let Tt=r.convert(St.format,St.colorSpace),st=r.convert(St.type),dt=M(St.internalFormat,Tt,st,St.colorSpace,R.isXRRenderTarget===!0),kt=me(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,kt,dt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,G.__webglColorRenderbuffer[at])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Rt(G.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),gt(i.TEXTURE_CUBE_MAP,b);for(let at=0;at<6;at++)if(b.mipmaps&&b.mipmaps.length>0)for(let St=0;St<b.mipmaps.length;St++)ut(G.__webglFramebuffer[at][St],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,St);else ut(G.__webglFramebuffer[at],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);g(b)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let at=0,St=j.length;at<St;at++){let Tt=j[at],st=n.get(Tt),dt=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(dt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,st.__webglTexture),gt(dt,Tt),ut(G.__webglFramebuffer,R,Tt,i.COLOR_ATTACHMENT0+at,dt,0),g(Tt)&&p(dt)}e.unbindTexture()}else{let at=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(at=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,J.__webglTexture),gt(at,b),b.mipmaps&&b.mipmaps.length>0)for(let St=0;St<b.mipmaps.length;St++)ut(G.__webglFramebuffer[St],R,b,i.COLOR_ATTACHMENT0,at,St);else ut(G.__webglFramebuffer,R,b,i.COLOR_ATTACHMENT0,at,0);g(b)&&p(at),e.unbindTexture()}R.depthBuffer&&qt(R)}function pe(R){let b=R.textures;for(let G=0,J=b.length;G<J;G++){let j=b[G];if(g(j)){let Z=T(R),At=n.get(j).__webglTexture;e.bindTexture(Z,At),p(Z),e.unbindTexture()}}}let Bt=[],Ut=[];function Mt(R){if(R.samples>0){if(bt(R)===!1){let b=R.textures,G=R.width,J=R.height,j=i.COLOR_BUFFER_BIT,Z=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(R),at=b.length>1;if(at)for(let Tt=0;Tt<b.length;Tt++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer);let St=R.texture.mipmaps;St&&St.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Tt=0;Tt<b.length;Tt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),at){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[Tt]);let st=n.get(b[Tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,st,0)}i.blitFramebuffer(0,0,G,J,0,0,G,J,j,i.NEAREST),l===!0&&(Bt.length=0,Ut.length=0,Bt.push(i.COLOR_ATTACHMENT0+Tt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Bt.push(Z),Ut.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ut)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Bt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),at)for(let Tt=0;Tt<b.length;Tt++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,At.__webglColorRenderbuffer[Tt]);let st=n.get(b[Tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,st,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let b=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function me(R){return Math.min(s.maxSamples,R.samples)}function bt(R){let b=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Gt(R){let b=a.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function Ce(R,b){let G=R.colorSpace,J=R.format,j=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==Ii&&G!==Zn&&($t.getTransfer(G)===ae?(J!==un||j!==hn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),b}function Me(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=z,this.setTexture2D=V,this.setTexture2DArray=U,this.setTexture3D=W,this.setTextureCube=k,this.rebindTextures=ke,this.setupRenderTarget=P,this.updateRenderTargetMipmap=pe,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=qt,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=bt}function ug(i,t){function e(n,s=Zn){let r,a=$t.getTransfer(s);if(n===hn)return i.UNSIGNED_BYTE;if(n===La)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Da)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ic)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Pc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Rc)return i.BYTE;if(n===Cc)return i.SHORT;if(n===ys)return i.UNSIGNED_SHORT;if(n===Pa)return i.INT;if(n===fi)return i.UNSIGNED_INT;if(n===xn)return i.FLOAT;if(n===di)return i.HALF_FLOAT;if(n===Lc)return i.ALPHA;if(n===Dc)return i.RGB;if(n===un)return i.RGBA;if(n===us)return i.DEPTH_COMPONENT;if(n===Ms)return i.DEPTH_STENCIL;if(n===ka)return i.RED;if(n===Ua)return i.RED_INTEGER;if(n===kc)return i.RG;if(n===Na)return i.RG_INTEGER;if(n===Fa)return i.RGBA_INTEGER;if(n===ur||n===fr||n===dr||n===pr)if(a===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ur)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ur)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===pr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===za||n===Oa||n===Ba||n===Va)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===za)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Oa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ba)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Va)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ha||n===Ga||n===Wa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ha||n===Ga)return a===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wa)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Xa||n===qa||n===Ya||n===Za||n===Ka||n===Ja||n===$a||n===Qa||n===ja||n===to||n===eo||n===no||n===io||n===so)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Xa)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===qa)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ya)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Za)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ka)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ja)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$a)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qa)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ja)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===to)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===eo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===no)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===io)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===so)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ro||n===ao||n===oo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ro)return a===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ao)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===oo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===co||n===lo||n===ho||n===uo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===co)return r.COMPRESSED_RED_RGTC1_EXT;if(n===lo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ho)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===uo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var fg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dg=`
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

}`,el=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new sr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new be({vertexShader:fg,fragmentShader:dg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new he(new In(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nl=class extends Wn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,x=typeof XRWebGLBinding<"u",g=new el,p={},T=e.getContextAttributes(),M=null,y=null,_=[],E=[],A=new Kt,C=null,v=new Fe;v.viewport=new Jt;let S=new Fe;S.viewport=new Jt;let I=[v,S],z=new _a,H=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let K=_[Y];return K===void 0&&(K=new ms,_[Y]=K),K.getTargetRaySpace()},this.getControllerGrip=function(Y){let K=_[Y];return K===void 0&&(K=new ms,_[Y]=K),K.getGripSpace()},this.getHand=function(Y){let K=_[Y];return K===void 0&&(K=new ms,_[Y]=K),K.getHandSpace()};function V(Y){let K=E.indexOf(Y.inputSource);if(K===-1)return;let ut=_[K];ut!==void 0&&(ut.update(Y.inputSource,Y.frame,c||a),ut.dispatchEvent({type:Y.type,data:Y.inputSource}))}function U(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",W);for(let Y=0;Y<_.length;Y++){let K=E[Y];K!==null&&(E[Y]=null,_[Y].disconnect(K))}H=null,D=null,g.reset();for(let Y in p)delete p[Y];t.setRenderTarget(M),f=null,d=null,u=null,s=null,y=null,Lt.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",U),s.addEventListener("inputsourceschange",W),T.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ut=null,Rt=null,vt=null;T.depth&&(vt=T.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=T.stencil?Ms:us,Rt=T.stencil?vs:fi);let qt={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(qt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new mn(d.textureWidth,d.textureHeight,{format:un,type:hn,depthTexture:new ir(d.textureWidth,d.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:T.stencil,colorSpace:t.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ut={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ut),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new mn(f.framebufferWidth,f.framebufferHeight,{format:un,type:hn,colorSpace:t.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Lt.setContext(s),Lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function W(Y){for(let K=0;K<Y.removed.length;K++){let ut=Y.removed[K],Rt=E.indexOf(ut);Rt>=0&&(E[Rt]=null,_[Rt].disconnect(ut))}for(let K=0;K<Y.added.length;K++){let ut=Y.added[K],Rt=E.indexOf(ut);if(Rt===-1){for(let qt=0;qt<_.length;qt++)if(qt>=E.length){E.push(ut),Rt=qt;break}else if(E[qt]===null){E[qt]=ut,Rt=qt;break}if(Rt===-1)break}let vt=_[Rt];vt&&vt.connect(ut)}}let k=new N,Q=new N;function it(Y,K,ut){k.setFromMatrixPosition(K.matrixWorld),Q.setFromMatrixPosition(ut.matrixWorld);let Rt=k.distanceTo(Q),vt=K.projectionMatrix.elements,qt=ut.projectionMatrix.elements,ke=vt[14]/(vt[10]-1),P=vt[14]/(vt[10]+1),pe=(vt[9]+1)/vt[5],Bt=(vt[9]-1)/vt[5],Ut=(vt[8]-1)/vt[0],Mt=(qt[8]+1)/qt[0],me=ke*Ut,bt=ke*Mt,Gt=Rt/(-Ut+Mt),Ce=Gt*-Ut;if(K.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Ce),Y.translateZ(Gt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),vt[10]===-1)Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let Me=ke+Gt,R=P+Gt,b=me-Ce,G=bt+(Rt-Ce),J=pe*P/R*Me,j=Bt*P/R*Me;Y.projectionMatrix.makePerspective(b,G,J,j,Me,R),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function tt(Y,K){K===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(K.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let K=Y.near,ut=Y.far;g.texture!==null&&(g.depthNear>0&&(K=g.depthNear),g.depthFar>0&&(ut=g.depthFar)),z.near=S.near=v.near=K,z.far=S.far=v.far=ut,(H!==z.near||D!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),H=z.near,D=z.far),z.layers.mask=Y.layers.mask|6,v.layers.mask=z.layers.mask&3,S.layers.mask=z.layers.mask&5;let Rt=Y.parent,vt=z.cameras;tt(z,Rt);for(let qt=0;qt<vt.length;qt++)tt(vt[qt],Rt);vt.length===2?it(z,v,S):z.projectionMatrix.copy(v.projectionMatrix),gt(Y,z,Rt)};function gt(Y,K,ut){ut===null?Y.matrix.copy(K.matrixWorld):(Y.matrix.copy(ut.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(K.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=jr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(z)},this.getCameraTexture=function(Y){return p[Y]};let _t=null;function Et(Y,K){if(h=K.getViewerPose(c||a),m=K,h!==null){let ut=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Rt=!1;ut.length!==z.cameras.length&&(z.cameras.length=0,Rt=!0);for(let P=0;P<ut.length;P++){let pe=ut[P],Bt=null;if(f!==null)Bt=f.getViewport(pe);else{let Mt=u.getViewSubImage(d,pe);Bt=Mt.viewport,P===0&&(t.setRenderTargetTextures(y,Mt.colorTexture,Mt.depthStencilTexture),t.setRenderTarget(y))}let Ut=I[P];Ut===void 0&&(Ut=new Fe,Ut.layers.enable(P),Ut.viewport=new Jt,I[P]=Ut),Ut.matrix.fromArray(pe.transform.matrix),Ut.matrix.decompose(Ut.position,Ut.quaternion,Ut.scale),Ut.projectionMatrix.fromArray(pe.projectionMatrix),Ut.projectionMatrixInverse.copy(Ut.projectionMatrix).invert(),Ut.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),P===0&&(z.matrix.copy(Ut.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Rt===!0&&z.cameras.push(Ut)}let vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let P=u.getDepthInformation(ut[0]);P&&P.isValid&&P.texture&&g.init(P,s.renderState)}if(vt&&vt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let P=0;P<ut.length;P++){let pe=ut[P].camera;if(pe){let Bt=p[pe];Bt||(Bt=new sr,p[pe]=Bt);let Ut=u.getCameraImage(pe);Bt.sourceTexture=Ut}}}}for(let ut=0;ut<_.length;ut++){let Rt=E[ut],vt=_[ut];Rt!==null&&vt!==void 0&&vt.update(Rt,K,c||a)}_t&&_t(Y,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),m=null}let Lt=new ru;Lt.setAnimationLoop(Et),this.setAnimationLoop=function(Y){_t=Y},this.dispose=function(){}}},Hi=new Xe,pg=new Ft;function mg(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,zc(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,T,M,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,T,M):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ye&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ye&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let T=t.get(p),M=T.envMap,y=T.envMapRotation;M&&(g.envMap.value=M,Hi.copy(y),Hi.x*=-1,Hi.y*=-1,Hi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Hi.y*=-1,Hi.z*=-1),g.envMapRotation.value.setFromMatrix4(pg.makeRotationFromEuler(Hi)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,T,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*T,g.scale.value=M*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,T){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ye&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=T.texture,g.transmissionSamplerSize.value.set(T.width,T.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let T=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(T.matrixWorld),g.nearDistance.value=T.shadow.camera.near,g.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function gg(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,M){let y=M.program;n.uniformBlockBinding(T,y)}function c(T,M){let y=s[T.id];y===void 0&&(m(T),y=h(T),s[T.id]=y,T.addEventListener("dispose",g));let _=M.program;n.updateUBOMapping(T,_);let E=t.render.frame;r[T.id]!==E&&(d(T),r[T.id]=E)}function h(T){let M=u();T.__bindingPointIndex=M;let y=i.createBuffer(),_=T.__size,E=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,_,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,y),y}function u(){for(let T=0;T<o;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(T){let M=s[T.id],y=T.uniforms,_=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let E=0,A=y.length;E<A;E++){let C=Array.isArray(y[E])?y[E]:[y[E]];for(let v=0,S=C.length;v<S;v++){let I=C[v];if(f(I,E,v,_)===!0){let z=I.__offset,H=Array.isArray(I.value)?I.value:[I.value],D=0;for(let V=0;V<H.length;V++){let U=H[V],W=x(U);typeof U=="number"||typeof U=="boolean"?(I.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,z+D,I.__data)):U.isMatrix3?(I.__data[0]=U.elements[0],I.__data[1]=U.elements[1],I.__data[2]=U.elements[2],I.__data[3]=0,I.__data[4]=U.elements[3],I.__data[5]=U.elements[4],I.__data[6]=U.elements[5],I.__data[7]=0,I.__data[8]=U.elements[6],I.__data[9]=U.elements[7],I.__data[10]=U.elements[8],I.__data[11]=0):(U.toArray(I.__data,D),D+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(T,M,y,_){let E=T.value,A=M+"_"+y;if(_[A]===void 0)return typeof E=="number"||typeof E=="boolean"?_[A]=E:_[A]=E.clone(),!0;{let C=_[A];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return _[A]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function m(T){let M=T.uniforms,y=0,_=16;for(let A=0,C=M.length;A<C;A++){let v=Array.isArray(M[A])?M[A]:[M[A]];for(let S=0,I=v.length;S<I;S++){let z=v[S],H=Array.isArray(z.value)?z.value:[z.value];for(let D=0,V=H.length;D<V;D++){let U=H[D],W=x(U),k=y%_,Q=k%W.boundary,it=k+Q;y+=Q,it!==0&&_-it<W.storage&&(y+=_-it),z.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=y,y+=W.storage}}}let E=y%_;return E>0&&(y+=_-E),T.__size=y,T.__cache={},this}function x(T){let M={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(M.boundary=4,M.storage=4):T.isVector2?(M.boundary=8,M.storage=8):T.isVector3||T.isColor?(M.boundary=16,M.storage=12):T.isVector4?(M.boundary=16,M.storage=16):T.isMatrix3?(M.boundary=48,M.storage=48):T.isMatrix4?(M.boundary=64,M.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),M}function g(T){let M=T.target;M.removeEventListener("dispose",g);let y=a.indexOf(M.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let T in s)i.deleteBuffer(s[T]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var _o=class{constructor(t={}){let{canvas:e=Lh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,T=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,_=!1;this._outputColorSpace=cn;let E=0,A=0,C=null,v=-1,S=null,I=new Jt,z=new Jt,H=null,D=new Ct(0),V=0,U=e.width,W=e.height,k=1,Q=null,it=null,tt=new Jt(0,0,U,W),gt=new Jt(0,0,U,W),_t=!1,Et=new _s,Lt=!1,Y=!1,K=new Ft,ut=new N,Rt=new Jt,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qt=!1;function ke(){return C===null?k:1}let P=n;function pe(w,F){return e.getContext(w,F)}try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",et,!1),P===null){let F="webgl2";if(P=pe(F,w),P===null)throw pe(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Bt,Ut,Mt,me,bt,Gt,Ce,Me,R,b,G,J,j,Z,At,at,St,Tt,st,dt,kt,wt,lt,Ht;function L(){Bt=new km(P),Bt.init(),wt=new ug(P,Bt),Ut=new Am(P,Bt,t,wt),Mt=new lg(P,Bt),Ut.reversedDepthBuffer&&d&&Mt.buffers.depth.setReversed(!0),me=new Fm(P),bt=new J0,Gt=new hg(P,Bt,Mt,bt,Ut,wt,me),Ce=new Cm(y),Me=new Dm(y),R=new Gf(P),lt=new wm(P,R),b=new Um(P,R,me,lt),G=new Om(P,b,R,me),st=new zm(P,Ut,Gt),at=new Rm(bt),J=new K0(y,Ce,Me,Bt,Ut,lt,at),j=new mg(y,bt),Z=new Q0,At=new sg(Bt),Tt=new Tm(y,Ce,Me,Mt,G,f,l),St=new og(y,G,Ut),Ht=new gg(P,me,Ut,Mt),dt=new Em(P,Bt,me),kt=new Nm(P,Bt,me),me.programs=J.programs,y.capabilities=Ut,y.extensions=Bt,y.properties=bt,y.renderLists=Z,y.shadowMap=St,y.state=Mt,y.info=me}L();let rt=new nl(y,P);this.xr=rt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let w=Bt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Bt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(w){w!==void 0&&(k=w,this.setSize(U,W,!1))},this.getSize=function(w){return w.set(U,W)},this.setSize=function(w,F,X=!0){if(rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=w,W=F,e.width=Math.floor(w*k),e.height=Math.floor(F*k),X===!0&&(e.style.width=w+"px",e.style.height=F+"px"),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(U*k,W*k).floor()},this.setDrawingBufferSize=function(w,F,X){U=w,W=F,k=X,e.width=Math.floor(w*X),e.height=Math.floor(F*X),this.setViewport(0,0,w,F)},this.getCurrentViewport=function(w){return w.copy(I)},this.getViewport=function(w){return w.copy(tt)},this.setViewport=function(w,F,X,q){w.isVector4?tt.set(w.x,w.y,w.z,w.w):tt.set(w,F,X,q),Mt.viewport(I.copy(tt).multiplyScalar(k).round())},this.getScissor=function(w){return w.copy(gt)},this.setScissor=function(w,F,X,q){w.isVector4?gt.set(w.x,w.y,w.z,w.w):gt.set(w,F,X,q),Mt.scissor(z.copy(gt).multiplyScalar(k).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(w){Mt.setScissorTest(_t=w)},this.setOpaqueSort=function(w){Q=w},this.setTransparentSort=function(w){it=w},this.getClearColor=function(w){return w.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(w=!0,F=!0,X=!0){let q=0;if(w){let B=!1;if(C!==null){let nt=C.texture.format;B=nt===Fa||nt===Na||nt===Ua}if(B){let nt=C.texture.type,ft=nt===hn||nt===fi||nt===ys||nt===vs||nt===La||nt===Da,xt=Tt.getClearColor(),pt=Tt.getClearAlpha(),Dt=xt.r,Nt=xt.g,It=xt.b;ft?(m[0]=Dt,m[1]=Nt,m[2]=It,m[3]=pt,P.clearBufferuiv(P.COLOR,0,m)):(x[0]=Dt,x[1]=Nt,x[2]=It,x[3]=pt,P.clearBufferiv(P.COLOR,0,x))}else q|=P.COLOR_BUFFER_BIT}F&&(q|=P.DEPTH_BUFFER_BIT),X&&(q|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",et,!1),Tt.dispose(),Z.dispose(),At.dispose(),bt.dispose(),Ce.dispose(),Me.dispose(),G.dispose(),lt.dispose(),Ht.dispose(),J.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",En),rt.removeEventListener("sessionend",dl),Mi.stop()};function ot(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let w=me.autoReset,F=St.enabled,X=St.autoUpdate,q=St.needsUpdate,B=St.type;L(),me.autoReset=w,St.enabled=F,St.autoUpdate=X,St.needsUpdate=q,St.type=B}function et(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function $(w){let F=w.target;F.removeEventListener("dispose",$),yt(F)}function yt(w){Ot(w),bt.remove(w)}function Ot(w){let F=bt.get(w).programs;F!==void 0&&(F.forEach(function(X){J.releaseProgram(X)}),w.isShaderMaterial&&J.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,X,q,B,nt){F===null&&(F=vt);let ft=B.isMesh&&B.matrixWorld.determinant()<0,xt=tf(w,F,X,q,B);Mt.setMaterial(q,ft);let pt=X.index,Dt=1;if(q.wireframe===!0){if(pt=b.getWireframeAttribute(X),pt===void 0)return;Dt=2}let Nt=X.drawRange,It=X.attributes.position,Zt=Nt.start*Dt,oe=(Nt.start+Nt.count)*Dt;nt!==null&&(Zt=Math.max(Zt,nt.start*Dt),oe=Math.min(oe,(nt.start+nt.count)*Dt)),pt!==null?(Zt=Math.max(Zt,0),oe=Math.min(oe,pt.count)):It!=null&&(Zt=Math.max(Zt,0),oe=Math.min(oe,It.count));let ye=oe-Zt;if(ye<0||ye===1/0)return;lt.setup(B,q,xt,X,pt);let fe,ce=dt;if(pt!==null&&(fe=R.get(pt),ce=kt,ce.setIndex(fe)),B.isMesh)q.wireframe===!0?(Mt.setLineWidth(q.wireframeLinewidth*ke()),ce.setMode(P.LINES)):ce.setMode(P.TRIANGLES);else if(B.isLine){let Pt=q.linewidth;Pt===void 0&&(Pt=1),Mt.setLineWidth(Pt*ke()),B.isLineSegments?ce.setMode(P.LINES):B.isLineLoop?ce.setMode(P.LINE_LOOP):ce.setMode(P.LINE_STRIP)}else B.isPoints?ce.setMode(P.POINTS):B.isSprite&&ce.setMode(P.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)fs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ce.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Bt.get("WEBGL_multi_draw"))ce.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Pt=B._multiDrawStarts,ge=B._multiDrawCounts,te=B._multiDrawCount,sn=pt?R.get(pt).bytesPerElement:1,Ji=bt.get(q).currentProgram.getUniforms();for(let rn=0;rn<te;rn++)Ji.setValue(P,"_gl_DrawID",rn),ce.render(Pt[rn]/sn,ge[rn])}else if(B.isInstancedMesh)ce.renderInstances(Zt,ye,B.count);else if(X.isInstancedBufferGeometry){let Pt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,ge=Math.min(X.instanceCount,Pt);ce.renderInstances(Zt,ye,ge)}else ce.render(Zt,ye)};function ue(w,F,X){w.transparent===!0&&w.side===Ze&&w.forceSinglePass===!1?(w.side=Ye,w.needsUpdate=!0,wr(w,F,X),w.side=Gn,w.needsUpdate=!0,wr(w,F,X),w.side=Ze):wr(w,F,X)}this.compile=function(w,F,X=null){X===null&&(X=w),p=At.get(X),p.init(F),M.push(p),X.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),w!==X&&w.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let q=new Set;return w.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let nt=B.material;if(nt)if(Array.isArray(nt))for(let ft=0;ft<nt.length;ft++){let xt=nt[ft];ue(xt,X,B),q.add(xt)}else ue(nt,X,B),q.add(nt)}),p=M.pop(),q},this.compileAsync=function(w,F,X=null){let q=this.compile(w,F,X);return new Promise(B=>{function nt(){if(q.forEach(function(ft){bt.get(ft).currentProgram.isReady()&&q.delete(ft)}),q.size===0){B(w);return}setTimeout(nt,10)}Bt.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let ne=null;function Nn(w){ne&&ne(w)}function En(){Mi.stop()}function dl(){Mi.start()}let Mi=new ru;Mi.setAnimationLoop(Nn),typeof self<"u"&&Mi.setContext(self),this.setAnimationLoop=function(w){ne=w,rt.setAnimationLoop(w),w===null?Mi.stop():Mi.start()},rt.addEventListener("sessionstart",En),rt.addEventListener("sessionend",dl),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(F),F=rt.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,F,C),p=At.get(w,M.length),p.init(F),M.push(p),K.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Et.setFromProjectionMatrix(K,Sn,F.reversedDepth),Y=this.localClippingEnabled,Lt=at.init(this.clippingPlanes,Y),g=Z.get(w,T.length),g.init(),T.push(g),rt.enabled===!0&&rt.isPresenting===!0){let nt=y.xr.getDepthSensingMesh();nt!==null&&No(nt,F,-1/0,y.sortObjects)}No(w,F,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(Q,it),qt=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,qt&&Tt.addToRenderList(g,w),this.info.render.frame++,Lt===!0&&at.beginShadows();let X=p.state.shadowsArray;St.render(X,w,F),Lt===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=g.opaque,B=g.transmissive;if(p.setupLights(),F.isArrayCamera){let nt=F.cameras;if(B.length>0)for(let ft=0,xt=nt.length;ft<xt;ft++){let pt=nt[ft];ml(q,B,w,pt)}qt&&Tt.render(w);for(let ft=0,xt=nt.length;ft<xt;ft++){let pt=nt[ft];pl(g,w,pt,pt.viewport)}}else B.length>0&&ml(q,B,w,F),qt&&Tt.render(w),pl(g,w,F);C!==null&&A===0&&(Gt.updateMultisampleRenderTarget(C),Gt.updateRenderTargetMipmap(C)),w.isScene===!0&&w.onAfterRender(y,w,F),lt.resetDefaultState(),v=-1,S=null,M.pop(),M.length>0?(p=M[M.length-1],Lt===!0&&at.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,T.pop(),T.length>0?g=T[T.length-1]:g=null};function No(w,F,X,q){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)X=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Et.intersectsSprite(w)){q&&Rt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(K);let ft=G.update(w),xt=w.material;xt.visible&&g.push(w,ft,xt,X,Rt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Et.intersectsObject(w))){let ft=G.update(w),xt=w.material;if(q&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Rt.copy(w.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Rt.copy(ft.boundingSphere.center)),Rt.applyMatrix4(w.matrixWorld).applyMatrix4(K)),Array.isArray(xt)){let pt=ft.groups;for(let Dt=0,Nt=pt.length;Dt<Nt;Dt++){let It=pt[Dt],Zt=xt[It.materialIndex];Zt&&Zt.visible&&g.push(w,ft,Zt,X,Rt.z,It)}}else xt.visible&&g.push(w,ft,xt,X,Rt.z,null)}}let nt=w.children;for(let ft=0,xt=nt.length;ft<xt;ft++)No(nt[ft],F,X,q)}function pl(w,F,X,q){let B=w.opaque,nt=w.transmissive,ft=w.transparent;p.setupLightsView(X),Lt===!0&&at.setGlobalState(y.clippingPlanes,X),q&&Mt.viewport(I.copy(q)),B.length>0&&Tr(B,F,X),nt.length>0&&Tr(nt,F,X),ft.length>0&&Tr(ft,F,X),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function ml(w,F,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new mn(1,1,{generateMipmaps:!0,type:Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float")?di:hn,minFilter:Ln,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$t.workingColorSpace}));let nt=p.state.transmissionRenderTarget[q.id],ft=q.viewport||I;nt.setSize(ft.z*y.transmissionResolutionScale,ft.w*y.transmissionResolutionScale);let xt=y.getRenderTarget(),pt=y.getActiveCubeFace(),Dt=y.getActiveMipmapLevel();y.setRenderTarget(nt),y.getClearColor(D),V=y.getClearAlpha(),V<1&&y.setClearColor(16777215,.5),y.clear(),qt&&Tt.render(X);let Nt=y.toneMapping;y.toneMapping=Yn;let It=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),Lt===!0&&at.setGlobalState(y.clippingPlanes,q),Tr(w,X,q),Gt.updateMultisampleRenderTarget(nt),Gt.updateRenderTargetMipmap(nt),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let oe=0,ye=F.length;oe<ye;oe++){let fe=F[oe],ce=fe.object,Pt=fe.geometry,ge=fe.material,te=fe.group;if(ge.side===Ze&&ce.layers.test(q.layers)){let sn=ge.side;ge.side=Ye,ge.needsUpdate=!0,gl(ce,X,q,Pt,ge,te),ge.side=sn,ge.needsUpdate=!0,Zt=!0}}Zt===!0&&(Gt.updateMultisampleRenderTarget(nt),Gt.updateRenderTargetMipmap(nt))}y.setRenderTarget(xt,pt,Dt),y.setClearColor(D,V),It!==void 0&&(q.viewport=It),y.toneMapping=Nt}function Tr(w,F,X){let q=F.isScene===!0?F.overrideMaterial:null;for(let B=0,nt=w.length;B<nt;B++){let ft=w[B],xt=ft.object,pt=ft.geometry,Dt=ft.group,Nt=ft.material;Nt.allowOverride===!0&&q!==null&&(Nt=q),xt.layers.test(X.layers)&&gl(xt,F,X,pt,Nt,Dt)}}function gl(w,F,X,q,B,nt){w.onBeforeRender(y,F,X,q,B,nt),w.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),B.onBeforeRender(y,F,X,q,w,nt),B.transparent===!0&&B.side===Ze&&B.forceSinglePass===!1?(B.side=Ye,B.needsUpdate=!0,y.renderBufferDirect(X,F,q,B,w,nt),B.side=Gn,B.needsUpdate=!0,y.renderBufferDirect(X,F,q,B,w,nt),B.side=Ze):y.renderBufferDirect(X,F,q,B,w,nt),w.onAfterRender(y,F,X,q,B,nt)}function wr(w,F,X){F.isScene!==!0&&(F=vt);let q=bt.get(w),B=p.state.lights,nt=p.state.shadowsArray,ft=B.state.version,xt=J.getParameters(w,B.state,nt,F,X),pt=J.getProgramCacheKey(xt),Dt=q.programs;q.environment=w.isMeshStandardMaterial?F.environment:null,q.fog=F.fog,q.envMap=(w.isMeshStandardMaterial?Me:Ce).get(w.envMap||q.environment),q.envMapRotation=q.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,Dt===void 0&&(w.addEventListener("dispose",$),Dt=new Map,q.programs=Dt);let Nt=Dt.get(pt);if(Nt!==void 0){if(q.currentProgram===Nt&&q.lightsStateVersion===ft)return _l(w,xt),Nt}else xt.uniforms=J.getUniforms(w),w.onBeforeCompile(xt,y),Nt=J.acquireProgram(xt,pt),Dt.set(pt,Nt),q.uniforms=xt.uniforms;let It=q.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(It.clippingPlanes=at.uniform),_l(w,xt),q.needsLights=nf(w),q.lightsStateVersion=ft,q.needsLights&&(It.ambientLightColor.value=B.state.ambient,It.lightProbe.value=B.state.probe,It.directionalLights.value=B.state.directional,It.directionalLightShadows.value=B.state.directionalShadow,It.spotLights.value=B.state.spot,It.spotLightShadows.value=B.state.spotShadow,It.rectAreaLights.value=B.state.rectArea,It.ltc_1.value=B.state.rectAreaLTC1,It.ltc_2.value=B.state.rectAreaLTC2,It.pointLights.value=B.state.point,It.pointLightShadows.value=B.state.pointShadow,It.hemisphereLights.value=B.state.hemi,It.directionalShadowMap.value=B.state.directionalShadowMap,It.directionalShadowMatrix.value=B.state.directionalShadowMatrix,It.spotShadowMap.value=B.state.spotShadowMap,It.spotLightMatrix.value=B.state.spotLightMatrix,It.spotLightMap.value=B.state.spotLightMap,It.pointShadowMap.value=B.state.pointShadowMap,It.pointShadowMatrix.value=B.state.pointShadowMatrix),q.currentProgram=Nt,q.uniformsList=null,Nt}function xl(w){if(w.uniformsList===null){let F=w.currentProgram.getUniforms();w.uniformsList=ws.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function _l(w,F){let X=bt.get(w);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function tf(w,F,X,q,B){F.isScene!==!0&&(F=vt),Gt.resetTextureUnits();let nt=F.fog,ft=q.isMeshStandardMaterial?F.environment:null,xt=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ii,pt=(q.isMeshStandardMaterial?Me:Ce).get(q.envMap||ft),Dt=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Nt=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),It=!!X.morphAttributes.position,Zt=!!X.morphAttributes.normal,oe=!!X.morphAttributes.color,ye=Yn;q.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ye=y.toneMapping);let fe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ce=fe!==void 0?fe.length:0,Pt=bt.get(q),ge=p.state.lights;if(Lt===!0&&(Y===!0||w!==S)){let Ve=w===S&&q.id===v;at.setState(q,w,Ve)}let te=!1;q.version===Pt.__version?(Pt.needsLights&&Pt.lightsStateVersion!==ge.state.version||Pt.outputColorSpace!==xt||B.isBatchedMesh&&Pt.batching===!1||!B.isBatchedMesh&&Pt.batching===!0||B.isBatchedMesh&&Pt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Pt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Pt.instancing===!1||!B.isInstancedMesh&&Pt.instancing===!0||B.isSkinnedMesh&&Pt.skinning===!1||!B.isSkinnedMesh&&Pt.skinning===!0||B.isInstancedMesh&&Pt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Pt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Pt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Pt.instancingMorph===!1&&B.morphTexture!==null||Pt.envMap!==pt||q.fog===!0&&Pt.fog!==nt||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==at.numPlanes||Pt.numIntersection!==at.numIntersection)||Pt.vertexAlphas!==Dt||Pt.vertexTangents!==Nt||Pt.morphTargets!==It||Pt.morphNormals!==Zt||Pt.morphColors!==oe||Pt.toneMapping!==ye||Pt.morphTargetsCount!==ce)&&(te=!0):(te=!0,Pt.__version=q.version);let sn=Pt.currentProgram;te===!0&&(sn=wr(q,F,B));let Ji=!1,rn=!1,Us=!1,xe=sn.getUniforms(),fn=Pt.uniforms;if(Mt.useProgram(sn.program)&&(Ji=!0,rn=!0,Us=!0),q.id!==v&&(v=q.id,rn=!0),Ji||S!==w){Mt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),xe.setValue(P,"projectionMatrix",w.projectionMatrix),xe.setValue(P,"viewMatrix",w.matrixWorldInverse);let Je=xe.map.cameraPosition;Je!==void 0&&Je.setValue(P,ut.setFromMatrixPosition(w.matrixWorld)),Ut.logarithmicDepthBuffer&&xe.setValue(P,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&xe.setValue(P,"isOrthographic",w.isOrthographicCamera===!0),S!==w&&(S=w,rn=!0,Us=!0)}if(B.isSkinnedMesh){xe.setOptional(P,B,"bindMatrix"),xe.setOptional(P,B,"bindMatrixInverse");let Ve=B.skeleton;Ve&&(Ve.boneTexture===null&&Ve.computeBoneTexture(),xe.setValue(P,"boneTexture",Ve.boneTexture,Gt))}B.isBatchedMesh&&(xe.setOptional(P,B,"batchingTexture"),xe.setValue(P,"batchingTexture",B._matricesTexture,Gt),xe.setOptional(P,B,"batchingIdTexture"),xe.setValue(P,"batchingIdTexture",B._indirectTexture,Gt),xe.setOptional(P,B,"batchingColorTexture"),B._colorsTexture!==null&&xe.setValue(P,"batchingColorTexture",B._colorsTexture,Gt));let dn=X.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&st.update(B,X,sn),(rn||Pt.receiveShadow!==B.receiveShadow)&&(Pt.receiveShadow=B.receiveShadow,xe.setValue(P,"receiveShadow",B.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(fn.envMap.value=pt,fn.flipEnvMap.value=pt.isCubeTexture&&pt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&F.environment!==null&&(fn.envMapIntensity.value=F.environmentIntensity),rn&&(xe.setValue(P,"toneMappingExposure",y.toneMappingExposure),Pt.needsLights&&ef(fn,Us),nt&&q.fog===!0&&j.refreshFogUniforms(fn,nt),j.refreshMaterialUniforms(fn,q,k,W,p.state.transmissionRenderTarget[w.id]),ws.upload(P,xl(Pt),fn,Gt)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(ws.upload(P,xl(Pt),fn,Gt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&xe.setValue(P,"center",B.center),xe.setValue(P,"modelViewMatrix",B.modelViewMatrix),xe.setValue(P,"normalMatrix",B.normalMatrix),xe.setValue(P,"modelMatrix",B.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let Ve=q.uniformsGroups;for(let Je=0,Fo=Ve.length;Je<Fo;Je++){let bi=Ve[Je];Ht.update(bi,sn),Ht.bind(bi,sn)}}return sn}function ef(w,F){w.ambientLightColor.needsUpdate=F,w.lightProbe.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function nf(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(w,F,X){let q=bt.get(w);q.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),bt.get(w.texture).__webglTexture=F,bt.get(w.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:X,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,F){let X=bt.get(w);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0};let sf=P.createFramebuffer();this.setRenderTarget=function(w,F=0,X=0){C=w,E=F,A=X;let q=!0,B=null,nt=!1,ft=!1;if(w){let pt=bt.get(w);if(pt.__useDefaultFramebuffer!==void 0)Mt.bindFramebuffer(P.FRAMEBUFFER,null),q=!1;else if(pt.__webglFramebuffer===void 0)Gt.setupRenderTarget(w);else if(pt.__hasExternalTextures)Gt.rebindTextures(w,bt.get(w.texture).__webglTexture,bt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let It=w.depthTexture;if(pt.__boundDepthTexture!==It){if(It!==null&&bt.has(It)&&(w.width!==It.image.width||w.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(w)}}let Dt=w.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(ft=!0);let Nt=bt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Nt[F])?B=Nt[F][X]:B=Nt[F],nt=!0):w.samples>0&&Gt.useMultisampledRTT(w)===!1?B=bt.get(w).__webglMultisampledFramebuffer:Array.isArray(Nt)?B=Nt[X]:B=Nt,I.copy(w.viewport),z.copy(w.scissor),H=w.scissorTest}else I.copy(tt).multiplyScalar(k).floor(),z.copy(gt).multiplyScalar(k).floor(),H=_t;if(X!==0&&(B=sf),Mt.bindFramebuffer(P.FRAMEBUFFER,B)&&q&&Mt.drawBuffers(w,B),Mt.viewport(I),Mt.scissor(z),Mt.setScissorTest(H),nt){let pt=bt.get(w.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+F,pt.__webglTexture,X)}else if(ft){let pt=F;for(let Dt=0;Dt<w.textures.length;Dt++){let Nt=bt.get(w.textures[Dt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Dt,Nt.__webglTexture,X,pt)}}else if(w!==null&&X!==0){let pt=bt.get(w.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,pt.__webglTexture,X)}v=-1},this.readRenderTargetPixels=function(w,F,X,q,B,nt,ft,xt=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pt=bt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ft!==void 0&&(pt=pt[ft]),pt){Mt.bindFramebuffer(P.FRAMEBUFFER,pt);try{let Dt=w.textures[xt],Nt=Dt.format,It=Dt.type;if(!Ut.textureFormatReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ut.textureTypeReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-q&&X>=0&&X<=w.height-B&&(w.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+xt),P.readPixels(F,X,q,B,wt.convert(Nt),wt.convert(It),nt))}finally{let Dt=C!==null?bt.get(C).__webglFramebuffer:null;Mt.bindFramebuffer(P.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(w,F,X,q,B,nt,ft,xt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pt=bt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ft!==void 0&&(pt=pt[ft]),pt)if(F>=0&&F<=w.width-q&&X>=0&&X<=w.height-B){Mt.bindFramebuffer(P.FRAMEBUFFER,pt);let Dt=w.textures[xt],Nt=Dt.format,It=Dt.type;if(!Ut.textureFormatReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ut.textureTypeReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Zt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Zt),P.bufferData(P.PIXEL_PACK_BUFFER,nt.byteLength,P.STREAM_READ),w.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+xt),P.readPixels(F,X,q,B,wt.convert(Nt),wt.convert(It),0);let oe=C!==null?bt.get(C).__webglFramebuffer:null;Mt.bindFramebuffer(P.FRAMEBUFFER,oe);let ye=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Dh(P,ye,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Zt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,nt),P.deleteBuffer(Zt),P.deleteSync(ye),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,F=null,X=0){let q=Math.pow(2,-X),B=Math.floor(w.image.width*q),nt=Math.floor(w.image.height*q),ft=F!==null?F.x:0,xt=F!==null?F.y:0;Gt.setTexture2D(w,0),P.copyTexSubImage2D(P.TEXTURE_2D,X,0,0,ft,xt,B,nt),Mt.unbindTexture()};let rf=P.createFramebuffer(),af=P.createFramebuffer();this.copyTextureToTexture=function(w,F,X=null,q=null,B=0,nt=null){nt===null&&(B!==0?(fs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),nt=B,B=0):nt=0);let ft,xt,pt,Dt,Nt,It,Zt,oe,ye,fe=w.isCompressedTexture?w.mipmaps[nt]:w.image;if(X!==null)ft=X.max.x-X.min.x,xt=X.max.y-X.min.y,pt=X.isBox3?X.max.z-X.min.z:1,Dt=X.min.x,Nt=X.min.y,It=X.isBox3?X.min.z:0;else{let dn=Math.pow(2,-B);ft=Math.floor(fe.width*dn),xt=Math.floor(fe.height*dn),w.isDataArrayTexture?pt=fe.depth:w.isData3DTexture?pt=Math.floor(fe.depth*dn):pt=1,Dt=0,Nt=0,It=0}q!==null?(Zt=q.x,oe=q.y,ye=q.z):(Zt=0,oe=0,ye=0);let ce=wt.convert(F.format),Pt=wt.convert(F.type),ge;F.isData3DTexture?(Gt.setTexture3D(F,0),ge=P.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Gt.setTexture2DArray(F,0),ge=P.TEXTURE_2D_ARRAY):(Gt.setTexture2D(F,0),ge=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,F.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,F.unpackAlignment);let te=P.getParameter(P.UNPACK_ROW_LENGTH),sn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Ji=P.getParameter(P.UNPACK_SKIP_PIXELS),rn=P.getParameter(P.UNPACK_SKIP_ROWS),Us=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,fe.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,fe.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Dt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Nt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,It);let xe=w.isDataArrayTexture||w.isData3DTexture,fn=F.isDataArrayTexture||F.isData3DTexture;if(w.isDepthTexture){let dn=bt.get(w),Ve=bt.get(F),Je=bt.get(dn.__renderTarget),Fo=bt.get(Ve.__renderTarget);Mt.bindFramebuffer(P.READ_FRAMEBUFFER,Je.__webglFramebuffer),Mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,Fo.__webglFramebuffer);for(let bi=0;bi<pt;bi++)xe&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,bt.get(w).__webglTexture,B,It+bi),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,bt.get(F).__webglTexture,nt,ye+bi)),P.blitFramebuffer(Dt,Nt,ft,xt,Zt,oe,ft,xt,P.DEPTH_BUFFER_BIT,P.NEAREST);Mt.bindFramebuffer(P.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(B!==0||w.isRenderTargetTexture||bt.has(w)){let dn=bt.get(w),Ve=bt.get(F);Mt.bindFramebuffer(P.READ_FRAMEBUFFER,rf),Mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,af);for(let Je=0;Je<pt;Je++)xe?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,dn.__webglTexture,B,It+Je):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,dn.__webglTexture,B),fn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ve.__webglTexture,nt,ye+Je):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ve.__webglTexture,nt),B!==0?P.blitFramebuffer(Dt,Nt,ft,xt,Zt,oe,ft,xt,P.COLOR_BUFFER_BIT,P.NEAREST):fn?P.copyTexSubImage3D(ge,nt,Zt,oe,ye+Je,Dt,Nt,ft,xt):P.copyTexSubImage2D(ge,nt,Zt,oe,Dt,Nt,ft,xt);Mt.bindFramebuffer(P.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else fn?w.isDataTexture||w.isData3DTexture?P.texSubImage3D(ge,nt,Zt,oe,ye,ft,xt,pt,ce,Pt,fe.data):F.isCompressedArrayTexture?P.compressedTexSubImage3D(ge,nt,Zt,oe,ye,ft,xt,pt,ce,fe.data):P.texSubImage3D(ge,nt,Zt,oe,ye,ft,xt,pt,ce,Pt,fe):w.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,nt,Zt,oe,ft,xt,ce,Pt,fe.data):w.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,nt,Zt,oe,fe.width,fe.height,ce,fe.data):P.texSubImage2D(P.TEXTURE_2D,nt,Zt,oe,ft,xt,ce,Pt,fe);P.pixelStorei(P.UNPACK_ROW_LENGTH,te),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,sn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ji),P.pixelStorei(P.UNPACK_SKIP_ROWS,rn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Us),nt===0&&F.generateMipmaps&&P.generateMipmap(ge),Mt.unbindTexture()},this.initRenderTarget=function(w){bt.get(w).__webglFramebuffer===void 0&&Gt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Gt.setTextureCube(w,0):w.isData3DTexture?Gt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Gt.setTexture2DArray(w,0):Gt.setTexture2D(w,0),Mt.unbindTexture()},this.resetState=function(){E=0,A=0,C=null,Mt.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=$t._getDrawingBufferColorSpace(t),e.unpackColorSpace=$t._getUnpackColorSpace()}};var hu=window.NobetSim,{WALLS:Jn,FURN:Te,SPOTS:uu,HOMES:fu,PHONE:As,CAB:du,TEA:Av,PUDDLE:Xi}=hu,Rs=hu.FENER||{r:340,aci:.6,yakin:120},je={x:0,z:40,w:1280,h:720},gr={x0:32,x1:1248,z0:108,z1:692},pu=41,qi=35,xr=96,ie=(i,t=0,e=1)=>i<t?t:i>e?e:i,Ke=(i,t,e)=>i+(t-i)*e,$n=(i,t,e)=>{let n=ie((e-i)/(t-i));return n*n*(3-2*n)},De=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),Cs=(i,t)=>{let e=(t-i)%6.28318530718;return e>Math.PI&&(e-=6.28318530718),e<-Math.PI&&(e+=6.28318530718),e};var we={tIsik:{value:null},tDip:{value:null},uHar:{value:new Jt(je.x,je.z,1/je.w,1/je.h)},uGok:{value:new Ct},uYer:{value:new Ct},uAy:{value:new Ct},uAyYon:{value:new N(-.5,1,-.42).normalize()},uFener:{value:new Ct("#ffe7bd")},uKar:{value:0},uEkr:{value:new Kt(1,1)},uVin:{value:.5},uZaman:{value:0},uKimlik:{value:0},uSafak:{value:0}},mu=`
#include <common>
#include <packing>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
uniform sampler2D tIsik, tDip; uniform vec4 uHar; uniform vec3 uGok, uYer, uAy, uAyYon, uFener; uniform float uKar, uVin, uZaman, uKimlik, uSafak; uniform vec2 uEkr;
varying vec3 vN, vW;
vec4 isikAl(vec2 xz){ return texture2D(tIsik, (xz - uHar.xy) * uHar.zw); }
vec3 bitir(vec3 c){
  vec2 q = gl_FragCoord.xy / uEkr - .5; c *= 1. - uVin * smoothstep(.12, .75, dot(q, q) * 1.9);
  vec3 t = max(c - .62, 0.); c = min(c, .62) + t / (1. + t * 2.1);            // yumu\u015Fak omuz: beyaz patlamaz
  return c;
}`,gu=`
#include <common>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
varying vec3 vN, vW;
`,xu=`
  #include <skinbase_vertex>
  #include <beginnormal_vertex>
  #include <skinnormal_vertex>
  #include <defaultnormal_vertex>
  #include <begin_vertex>
`,_u=`
  #include <skinning_vertex>
  #include <project_vertex>
  vec4 dunya = vec4(transformed, 1.);
  #ifdef USE_INSTANCING
    dunya = instanceMatrix * dunya;
  #endif
  dunya = modelMatrix * dunya; vW = dunya.xyz; vN = inverseTransformDirection(transformedNormal, viewMatrix);
  #ifdef USE_SHADOWMAP
    vec4 worldPosition = dunya;
  #endif
  #include <shadowmap_vertex>
`,yu=(i,t,e,n={})=>new be({uniforms:{...fo.clone(ct.lights),...we,...i},vertexShader:t,fragmentShader:e,lights:!0,...n}),xg=gu+`
attribute vec4 renk; varying vec3 vR; varying vec2 vM;
#ifdef KIP_RENK
  attribute vec3 kipRenk;
#endif
void main(){
  vR = renk.rgb * renk.rgb; float q = floor(renk.a * 255. + .5); vM = vec2(mod(q, 16.) / 15., floor(q / 16.) / 15. * 4.);
  #ifdef KIP_RENK
    vR *= kipRenk;
  #endif
`+xu+_u+"}",_g=mu+`
varying vec3 vR; varying vec2 vM; uniform float uIsima, uEsya; uniform vec3 uVurgu;
void main(){
  vec3 N = normalize(vN), V = normalize(cameraPosition - vW), c = vR;
  float g = getShadowMask();
  float nl = saturate(dot(N, uAyYon)), dip, ys = saturate(vW.y / 34.);
  vec2 dg = texture2D(tDip, (vW.xz + vec2(-.5, 1.) * vW.y * .8 - uHar.xy) * uHar.zw).rg; dip = texture2D(tDip, (vW.xz - uHar.xy) * uHar.zw).r; float ao = mix(dip, 1., ys);
  vec4 L = isikAl(vW.xz + N.xz * 13.);                                         // yan y\xFCzler \xF6n\xFCndeki \u0131\u015F\u0131\u011F\u0131 al\u0131r
  float yuk = mix(1., .62, saturate((vW.y - 8.) / 90.)) * (.62 + .38 * saturate(N.y + .35 + length(N.xz) * .5));
  vec3 isik = mix(uYer, uGok, N.y * .5 + .5) * ao + uAy * nl * g * mix(.75, 1., ao);
  isik += mix(uAy * vec3(.72, .90, 1.22) * .42, vec3(1.25, .62, .34), uSafak) * dg.y * saturate(N.y * 1.4 - .2); // pencereden d\xFC\u015Fen ay, son perdede \u015Fafak
  isik += L.rgb * yuk + uFener * L.a * yuk;
  vec3 r = c * isik;
  vec3 H = normalize(uAyYon + V); float s = pow(saturate(dot(N, H)), mix(12., 90., vM.x)) * vM.x;
  s *= mix(1., .22, step(.98, N.y) * step(vW.y, 3.));                           // zemin parlay\u0131p ton bozmas\u0131n
  r += s * (uAy * .55 * g + L.rgb * .3 + uFener * L.a * .3);
  if (N.y > .98 && vW.y < 2.5 && vM.x > .1) { vec4 Y = isikAl(vW.xz + vec2(0., -26.)); r += vM.x * (Y.rgb * .16 + uFener * Y.a * .10) * smoothstep(.0, .5, max(Y.a, max(Y.r, Y.b))); } // cilal\u0131 zeminde \u0131\u015F\u0131\u011F\u0131n yans\u0131s\u0131
  float f = pow(1. - saturate(dot(N, V)), 4.); r += f * uGok * .22 * (.3 + vM.x) * ao;
  float cam = step(vW.z, 114.) * step(40., vW.y); vec3 ci = mix(c, vec3(1., .56, .30), uSafak * cam * step(.9, vM.y));
  r += ci * vM.y * max(uIsima, cam * .55) + uVurgu * (.25 + f); // elektrik gidince pencereler yan\u0131k kal\u0131r
  if (uKimlik > .5) { gl_FragColor = vec4(0., uEsya, 0., 1.); return; }
  gl_FragColor = vec4(bitir(r), 1.);
  #include <colorspace_fragment>
}`,Qn=(i={})=>yu({uEsya:{value:1},uIsima:{value:1},uVurgu:{value:new Ct(0,0,0)}},xg,_g,i),yg=gu+`
attribute vec4 bolge; attribute vec2 yuz; varying vec4 vB; varying vec2 vY; varying float vYuk;
void main(){ vB = bolge * .25; vY = yuz * 2.; vYuk = position.y;
`+xu+_u+"}",vg=mu+`
varying vec4 vB; varying vec2 vY; varying float vYuk;
uniform vec3 uA, uB, uC, uD, uE, uKimlikR; uniform sampler2D tYuz; uniform vec4 uGoz, uAgiz, uBakis; uniform float uAl, uKizar, uTuy, uParla, uTaban, uSol;
float bol(float d){ float w = fwidth(d) * .75 + 1e-5; return smoothstep(-w, w, d); }
vec4 parca(vec2 p, vec2 mer, vec2 boy, vec4 h){ vec2 q = (p - mer) / boy + .5; vec2 k = step(vec2(0.), q) * step(q, vec2(1.)); vec4 t = texture2D(tYuz, h.xy + clamp(q, .004, .996) * h.zw); return t * k.x * k.y; }
void main(){
  vec3 N = normalize(vN), V = normalize(cameraPosition - vW), c = uA;
  c = mix(c, uB, bol(vB.x)); c = mix(c, uE, bol(vB.w)); c = mix(c, uC, bol(vB.y)); float ten = bol(vB.z); c = mix(c, uD, ten); c = mix(c, vec3(.90, .075, .045), uKizar * uKizar * ten * .90); float parlak = 0., gozM = 0.;
  if (vY.x > -1.5) { // y\xFCz: g\xF6z ve a\u011F\u0131z ayr\u0131 h\xFCcre, bak\u0131\u015F kayd\u0131r\u0131r
    vec2 p = vY;
    vec2 yk = vec2(abs(p.x) - .60, p.y + .26); c = mix(c, c * vec3(1.06, .52, .50) + vec3(.10, 0., .02), uAl * exp(-dot(yk, yk) * 26.) * .85);
    
    vec4 z = parca(p, vec2(0., .06) + uBakis.xy, vec2(1.80, .90), uGoz); vec3 zr = z.rgb / max(z.a, .001); c = mix(c, zr * zr, z.a); parlak += z.a * .5; gozM = z.a * step(p.y - uBakis.y, .29); gozM *= smoothstep(.052, .074, length(vec2(abs(p.x - uBakis.x) - .39, (p.y - .05 - uBakis.y) * .85))); // karanl\u0131kta parlayan g\xF6z: ortada bebek kal\u0131r, sevimli durur

    vec4 a = parca(p, vec2(0., -.46) + uBakis.xy * .8, vec2(.90, .90), uAgiz); zr = a.rgb / max(a.a, .001); c = mix(c, zr * zr, a.a);
  }
  float g = getShadowMask(), nl = dot(N, uAyYon), sar = saturate((nl + .42) / 1.42); sar *= mix(1., g, saturate(nl * 3. + .4));
  vec4 L = isikAl(vW.xz + N.xz * 12.); float kapan = smoothstep(-.1, .55, vYuk) * .28 + .72;
  float on = saturate(dot(N, normalize(vec3(.18, .55, .82))));                // kar\u015F\u0131dan dolgu: y\xFCz hep okunur
  vec3 ort = mix(uYer, uGok, N.y * .5 + .5);
  vec3 isik = ort * 1.25 * kapan + uAy * sar * 1.0 + (uGok * .75 + .10) * on;
  float ob = max(max(L.r, L.g), L.b); isik += mix(vec3(ob), L.rgb, .45) * .30 + uFener * min(L.a, 1.5) * (.35 + .65 * on) * .85;
  isik = max(isik * uParla, vec3(.24, .25, .32) * (uTaban > 1.5 ? uTaban : mix(1., .80, uKar)));                                       // karanl\u0131kta bile se\xE7ilir
  float dolu = saturate(1. - max(isik.r, max(isik.g, isik.b)) * .7);
  vec3 r = c * isik; r = mix(r, r * (c * 1.25 + .25), dolu * .55);             // g\xF6lge griye de\u011Fil kendi doygununa d\xFC\u015Fer
  float fr = 1. - saturate(dot(N, V)), ay = saturate(dot(N, normalize(vec3(-.35, .55, -.75))) * .8 + .35);
  r += pow(fr, 2.6) * ay * (vec3(.50, .62, 1.) * (.42 + uKar * .50)) + pow(fr, 1.6) * c * uTuy * .22 * (ort + uAy * .3);
  vec3 H = normalize(uAyYon + V); r += pow(saturate(dot(N, H)), 36.) * mix(.10, .20, ten) * uAy * g + pow(saturate(dot(N, normalize(vec3(-.2, .7, .7) + V))), 60.) * (parlak * .5 + .06);
  r += L.rgb * pow(fr, 2.) * .35;
  r = mix(r, r * vec3(1.06, .74, .72) + vec3(.08, 0., 0.), uKizar * (1. - ten) * .30);
  if (uTaban < 1.5) r = mix(r, vec3(.78, .96, 1.) * 1.2, gozM * uKar * (1. - saturate(L.a * 2.5 - .2))); // karanl\u0131kta g\xF6zler parlar
  r = mix(vec3(.012, .014, .028), r, uSol);                                    // karanl\u0131ktan belirme
  if (uKimlik > .5) { gl_FragColor = vec4(uKimlikR, 1.); return; }
  gl_FragColor = vec4(bitir(r), 1.);
  #include <colorspace_fragment>
}`,vu=(i,t)=>{let e=n=>({value:new Ct(n)});return yu({uA:e(i.A),uB:e(i.B),uC:e(i.C),uD:e(i.D),uE:e(i.E),uKimlikR:{value:new N},tYuz:{value:t},uGoz:{value:new Jt},uAgiz:{value:new Jt},uBakis:{value:new Jt},uAl:{value:1},uKizar:{value:0},uTuy:{value:i.tuy??1},uParla:{value:i.parla??1},uTaban:{value:i.taban??1},uSol:{value:1}},yg,vg)};var Mu=24,pi=3,Mg=[{x:-200,y:gr.z1,w:2e3,h:60},{x:-200,y:gr.z0-60,w:2e3,h:60},{x:gr.x0-60,y:0,w:60,h:900},{x:gr.x1,y:0,w:60,h:900}],bg=Jn.concat(Mg);function sl(i,t,e,n,s,r){let a=s;for(let o of bg){let l=-1e9,c=1e9;if(Math.abs(e)>1e-6){let h=(o.x-i)/e,u=(o.x+o.w-i)/e;l=Math.max(l,Math.min(h,u)),c=Math.min(c,Math.max(h,u))}else if(i<o.x||i>o.x+o.w)continue;if(Math.abs(n)>1e-6){let h=(o.y-t)/n,u=(o.y+o.h-t)/n;l=Math.max(l,Math.min(h,u)),c=Math.min(c,Math.max(h,u))}else if(t<o.y||t>o.y+o.h)continue;c>=l&&c>0&&l<a&&(a=Math.max(0,l))}if(r)for(let o of r){let l=o.x-i,c=o.y-t,h=l*e+c*n;if(h<8||h>a)continue;l*l+c*c-h*h<o.r*o.r&&(a=Math.min(a,h+4))}return a}var vo=class{constructor(t){let e=di;!t.extensions.has("EXT_color_buffer_half_float")&&!t.extensions.has("EXT_color_buffer_float")&&(e=hn),this.hedef=new mn(320,180,{type:e,minFilter:He,magFilter:He,depthBuffer:!1,generateMipmaps:!1}),this.isik=[],this.renk=Array.from({length:Mu},()=>new Jt),this.P=[],this.M=[],this.I=[],this.malz=new be({uniforms:{uR:{value:this.renk},uH:{value:new Jt(je.x,je.z,1/je.w,1/je.h)},uYon:{value:new Jt(0,1,.8,.95)},uYak:{value:new Kt(3,.3)}},depthTest:!1,depthWrite:!1,transparent:!0,blending:va,blendEquation:Cn,blendSrc:Fi,blendDst:Fi,blendSrcAlpha:Fi,blendDstAlpha:Fi,vertexShader:`attribute vec4 mer; varying vec3 vD; varying vec4 vR; uniform vec4 uR[${Mu}]; uniform vec4 uH; void main(){ vR = uR[int(mer.w + .5)]; vD = vec3((position.xy - mer.xy) / mer.z, mer.w); gl_Position = max(max(vR.r, vR.g), max(vR.b, vR.a)) <= 0. ? vec4(3., 3., 3., 1.) : vec4((position.xy - uH.xy) * uH.zw * 2. - 1., 0., 1.); }`,fragmentShader:"varying vec3 vD; varying vec4 vR; uniform vec4 uYon; uniform vec2 uYak; void main(){ float d = length(vD.xy), f = max(0., 1. - d * d); f *= f; f = f * (.35 + .65 / (1. + d * d * 7.)); if (vD.z < .5) { float c = dot(vD.xy / max(d, .001), uYon.xy); f = (.26 + .74 * pow(max(0., 1. - d), 1.2)) * (1. - smoothstep(.90, 1., d)) * smoothstep(uYon.z, uYon.w, c) * smoothstep(.0, .10, d) + uYak.y * (1. - smoothstep(.45, 1., d * uYak.x)); } gl_FragColor = vR * f; }"}),this.sahne=new Di,this.kam=new Li,this.kurulu=!1,this.fN=96*pi,this.fener={x:625,y:300,r:380}}ekle(t,e,n,s,r,a=0){let o={ad:t,x:e,y:n,r:s,renk:new Ct(r),guc:a,no:this.isik.length+1};return this.isik.push(o),o}kur(){let t=[],e=[],n=[],s=[[0,0],[5,3],[-4,5]];for(let o=0;o<this.fN+pi;o++)t.push(0,0,0),e.push(0,0,1,0);let r=this.fN/pi+1;for(let o=0;o<pi;o++)for(let l=1;l<r-1;l++)n.push(o*r,o*r+l,o*r+l+1);for(let o of this.isik)for(let[l,c]of s){let h=o.x+l,u=o.y+c,d=[];for(let m=0;m<28;m++)d.push(-Math.PI+m/28*2*Math.PI);for(let m of Jn)for(let[x,g]of[[m.x,m.y],[m.x+m.w,m.y],[m.x,m.y+m.h],[m.x+m.w,m.y+m.h]])if(Math.hypot(x-h,g-u)<o.r){let p=Math.atan2(g-u,x-h);d.push(p-3e-4,p+3e-4)}d.sort((m,x)=>m-x);let f=t.length/3;t.push(h,u,0),e.push(o.x,o.y,o.r,o.no);for(let m of d){let x=sl(h,u,Math.cos(m),Math.sin(m),o.r*1.12);t.push(h+Math.cos(m)*x,u+Math.sin(m)*x,0),e.push(o.x,o.y,o.r,o.no)}for(let m=0;m<d.length;m++)n.push(f,f+1+m,f+1+(m+1)%d.length)}let a=new qe;this.pos=new le(new Float32Array(t),3),this.mer=new le(new Float32Array(e),4),this.pos.setUsage(Kn),this.mer.setUsage(Kn),a.setAttribute("position",this.pos),a.setAttribute("mer",this.mer),a.setIndex(n),this.ag=new he(a,this.malz),this.malz.side=Ze,this.ag.frustumCulled=!1,this.sahne.add(this.ag),this.kurulu=!0}fenerKur(t,e,n,s,r,a,o,l,c){let h=this.pos.array,u=this.mer.array,d=this.fN/pi+1,f=r*1.06,m=Math.cos(n),x=Math.sin(n),g=this.aci||(this.aci=[]),p=0;for(let T=0;T<pi;T++){let M=(T-1)*4.5,y=t-x*M,_=e+m*M,E=T<2?c:null;g.length=0;for(let S=0;S<=26;S++)g.push((S/13-1)*f);let A=(S,I,z)=>{let H=Math.atan2(I-_,S-y)-n;H-=Math.round(H/6.28318530718)*6.28318530718;for(let D of z){let V=H+D;Math.abs(V)<f&&g.length<78&&g.push(V)}};if(E)for(let S of E){let I=Math.hypot(S.x-y,S.y-_);if(I>S.r+4&&I<s){let z=Math.asin(S.r/I);A(S.x,S.y,[-z-.004,-z+.004,z-.004,z+.004])}}for(let S of Jn)for(let I of[S.x,S.x+S.w])for(let z of[S.y,S.y+S.h])Math.hypot(I-y,z-_)<s&&A(I,z,[-.002,.002]);g.sort((S,I)=>S-I);let C=g.length,v=d-1-C;for(let S=0;S<d;S++,p++){let I=y,z=_;if(S){let H=S<=C,D=n+(H?g[S-1]:f+(S-C)/v*(2*Math.PI-2*f)),V=Math.cos(D),U=Math.sin(D),W=sl(y,_,V,U,H?s:a*1.02,H?E:null);I+=V*W,z+=U*W}h[p*3]=I,h[p*3+1]=z,u[p*4]=t,u[p*4+1]=e,u[p*4+2]=s,u[p*4+3]=0}}this.pos.clearUpdateRanges(),this.mer.clearUpdateRanges(),this.pos.addUpdateRange(0,p*3),this.mer.addUpdateRange(0,p*4),this.pos.needsUpdate=this.mer.needsUpdate=!0,this.renk[0].set(0,0,0,o/pi),this.malz.uniforms.uYon.value.set(m,x,Math.cos(r*1.03),Math.cos(r*.84)),this.malz.uniforms.uYak.value.set(s/a,l)}ciz(t){for(let n of this.isik)this.renk[n.no].set(n.renk.r,n.renk.g,n.renk.b,0).multiplyScalar(Math.max(0,n.guc)/pi);let e=t.getRenderTarget();t.setRenderTarget(this.hedef),t.setClearColor(0,0),t.clear(!0,!1,!1),t.render(this.sahne,this.kam),t.setRenderTarget(e)}},Mo=class{constructor(t,e=10){this.n=e;let n=new qe,s=[],r=[];for(let a=0;a<=e;a++)if(r.push(0,a/e*2-1,1,a/e*2-1),a<e){let o=a*2;s.push(o,o+1,o+3,o,o+3,o+2)}this.pos=new le(new Float32Array((e+1)*6),3),this.pos.setUsage(Kn),this.uv=new le(new Float32Array(r),2),this.uv.setUsage(Kn),n.setAttribute("position",this.pos),n.setAttribute("uv",this.uv),n.setIndex(s),this.malz=new be({transparent:!0,depthWrite:!1,side:Ze,blending:Ni,uniforms:{uR:{value:new Ct},uG:{value:0}},vertexShader:"varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"varying vec2 vU; uniform vec3 uR; uniform float uG; void main(){ float u = clamp(vU.x, 0., 1.), k = max(0., 1. - vU.y * vU.y); gl_FragColor = vec4(uR * uG * pow(1. - u, 1.7) * k * k * smoothstep(0., .04, u), 1.); }"}),this.ag=new he(n,this.malz),this.ag.frustumCulled=!1,this.ag.renderOrder=5,t.add(this.ag)}kur(t,e,n,s,r,a,o,l){let c=this.pos.array,h=this.uv.array,u=-Math.sin(s),d=Math.cos(s);if(this.ag.visible=o>.01,!!this.ag.visible){for(let f=0;f<=this.n;f++){let m=f/this.n*2-1,x=s+m*r*.92,g=Math.min(sl(e,n,Math.cos(x),Math.sin(x),a),a),p=f*6;c[p]=t.x+u*m*4,c[p+1]=t.y,c[p+2]=t.z+d*m*4,c[p+3]=e+Math.cos(x)*g,c[p+4]=Math.max(4,t.y*(1-g/a)),c[p+5]=n+Math.sin(x)*g,h[f*4+2]=g/a}this.pos.needsUpdate=this.uv.needsUpdate=!0,this.malz.uniforms.uR.value.copy(l),this.malz.uniforms.uG.value=o}}};function bu(i,t=[]){let s=new Uint8Array(518400);for(let a=0;a<270;a++)for(let o=0;o<480;o++){let l=je.x+(o+.5)*je.w/480,c=je.z+(a+.5)*je.h/270,h=1;for(let f of i){let m=Math.max(f.x-l,0,l-f.x-f.w),x=Math.max(f.y-c,0,c-f.y-f.h),g=Math.sqrt(m*m+x*x);if(g<(f.g||40)){let p=1-g/(f.g||40);h*=1-(f.k||.5)*p*p}}let u=0;for(let[f,m]of t){let x=(c-138)/128,g=(l-f-(c-108)*.5)/m;if(x<-.12||x>1.12||Math.abs(g)>.62)continue;let p=(T,M)=>{let y=Math.min(1,Math.max(0,T/M));return y*y*(3-2*y)};u=Math.max(u,p(.5-Math.abs(g)+.05,.1)*p(.5-Math.abs(x-.5)+.03,.06)*(.25+.75*p(Math.abs(g)-.012,.05))*(.25+.75*p(Math.abs(x-.48)-.012,.05))*(1-x*.35))}let d=(a*480+o)*4;s[d]=Math.round(Math.max(.25,h)*255),s[d+1]=Math.round(u*255),s[d+2]=0,s[d+3]=255}let r=new ki(s,480,270);return r.minFilter=r.magFilter=He,r.needsUpdate=!0,r}var Sg=new Ft,_r=new N,bo=new N,yr=new Ct,Su=new zt;function Tg(i,t,e,n){n=Math.min(n,i/2.01,t/2.01,e/2.01);let s=[],r=[],a=[],o=i/2,l=t/2,c=e/2,h=[[0,1,2],[1,2,0],[2,0,1]],u=[o,l,c],d={},f=(g,p,T,M)=>{let y=g+""+p+T+M;if(d[y]!=null)return d[y];let _=[p,T,M],E=[0,0,0],A=[0,0,0];for(let C=0;C<3;C++)E[C]=_[C]*(C===g?u[C]:u[C]-n);return A[g]=_[g],s.push(...E),r.push(...A),d[y]=s.length/3-1},m=(g,p,T)=>{let M=[s[g*3],s[g*3+1],s[g*3+2]],y=[s[p*3],s[p*3+1],s[p*3+2]],_=[s[T*3],s[T*3+1],s[T*3+2]],E=y.map((S,I)=>S-M[I]),A=_.map((S,I)=>S-M[I]),C=[E[1]*A[2]-E[2]*A[1],E[2]*A[0]-E[0]*A[2],E[0]*A[1]-E[1]*A[0]],v=[M[0]+y[0]+_[0],M[1]+y[1]+_[1],M[2]+y[2]+_[2]];C[0]*v[0]+C[1]*v[1]+C[2]*v[2]>=0?a.push(g,p,T):a.push(g,T,p)},x=(g,p,T,M)=>{m(g,p,T),m(g,T,M)};for(let[g,p,T]of h)for(let M of[-1,1]){let y=(_,E)=>{let A=[0,0,0];return A[g]=M,A[p]=_,A[T]=E,f(g,...A)};x(y(-1,-1),y(1,-1),y(1,1),y(-1,1))}for(let[g,p,T]of h)for(let M of[-1,1])for(let y of[-1,1]){let _=(E,A)=>{let C=[0,0,0];return C[g]=A,C[p]=M,C[T]=y,f(E,...C)};x(_(p,-1),_(p,1),_(T,1),_(T,-1))}for(let g of[-1,1])for(let p of[-1,1])for(let T of[-1,1])m(f(0,g,p,T),f(1,g,p,T),f(2,g,p,T));return{P:s,N:r,I:a}}function Tu(i,t,e,n=.5,s=.5,r=16,a=10){let o=[],l=[],c=[],h=(u,d)=>Math.sign(u)*Math.pow(Math.abs(u),d);for(let u=0;u<=a;u++)for(let d=0;d<=r;d++){let f=-Math.PI/2+Math.PI*u/a,m=2*Math.PI*d/r,x=Math.cos(f),g=Math.sin(f),p=Math.cos(m),T=Math.sin(m);o.push(i/2*h(x,n)*h(p,s),t/2*h(g,n),e/2*h(x,n)*h(T,s));let M=h(x,2-n)*h(p,2-s)/i,y=h(g,2-n)/t,_=h(x,2-n)*h(T,2-s)/e,E=Math.hypot(M,y,_)||1;E<1e-6&&(M=0,y=Math.sign(g),_=0),l.push(M/E,y/E,_/E)}for(let u=0;u<a;u++)for(let d=0;d<r;d++){let f=u*(r+1)+d,m=f+1,x=f+r+1,g=x+1;c.push(f,x,m,m,x,g)}return{P:o,N:l,I:c}}function wg(i,t=16){let e=[],n=[],s=[],r=i.length;for(let a=0;a<r;a++){let o=i[Math.max(0,a-1)],l=i[Math.min(r-1,a+1)],c=i[a],h=l[0]-o[0],u=l[1]-o[1];a&&o[0]===c[0]&&o[1]===c[1]?(h=l[0]-c[0],u=l[1]-c[1]):a<r-1&&l[0]===c[0]&&l[1]===c[1]&&(h=c[0]-o[0],u=c[1]-o[1]);let d=Math.hypot(h,u)||1,f=u/d,m=-h/d;for(let x=0;x<=t;x++){let g=x/t*Math.PI*2,p=Math.cos(g),T=Math.sin(g);e.push(c[0]*p,c[1],c[0]*T),n.push(f*p,m,f*T)}}for(let a=0;a<r-1;a++)for(let o=0;o<t;o++){let l=a*(t+1)+o,c=l+1,h=l+t+1,u=h+1;s.push(l,h,c,c,h,u)}return{P:e,N:n,I:s}}function Eg(i,t,e=24,n=8,s=!1){let r=new rr(i.map(h=>new N(...h)),s),a=r.computeFrenetFrames(e,s),o=[],l=[],c=[];for(let h=0;h<=e;h++){let u=r.getPointAt(h/e),d=typeof t=="function"?t(h/e):t;for(let f=0;f<=n;f++){let m=f/n*2*Math.PI,x=Math.cos(m),g=Math.sin(m),p=a.normals[h],T=a.binormals[h],M=p.x*x+T.x*g,y=p.y*x+T.y*g,_=p.z*x+T.z*g;o.push(u.x+M*d,u.y+y*d,u.z+_*d),l.push(M,y,_)}}for(let h=0;h<e;h++)for(let u=0;u<n;u++){let d=h*(n+1)+u,f=d+1,m=d+n+1,x=m+1;c.push(d,f,m,f,x,m)}if(!s)for(let[h,u]of[[0,-1],[e,1]]){let d=r.getTangentAt(h/e),f=r.getPointAt(h/e),m=o.length/3;o.push(f.x,f.y,f.z),l.push(d.x*u,d.y*u,d.z*u);for(let x=0;x<=n;x++){let g=(h*(n+1)+x)*3;o.push(o[g],o[g+1],o[g+2]),l.push(d.x*u,d.y*u,d.z*u)}for(let x=0;x<n;x++)u>0?c.push(m,m+1+x,m+2+x):c.push(m,m+2+x,m+1+x)}return{P:o,N:l,I:c}}function Ag(i,t,e=0,n=5){let s=[0,0,0],r=[0,1,0],a=[];e=Math.min(e,i/2,t/2);let o=[];for(let[l,c,h]of[[1,1,0],[-1,1,90],[-1,-1,180],[1,-1,270]])for(let u=0;u<=(e?n:0);u++){let d=(h+(e?90*u/n:45))*Math.PI/180;o.push([l*(i/2-e)+Math.cos(d)*e,c*(t/2-e)+Math.sin(d)*e])}for(let[l,c]of o)s.push(l,0,c),r.push(0,1,0);for(let l=0;l<o.length;l++)a.push(0,1+(l+1)%o.length,1+l);return{P:s,N:r,I:a}}function Rg(i,t,e,n=0,s=14,r=16){let a=[],o=[],l=[],c=(f,m)=>Math.sign(f)*(1-Math.pow(1-Math.min(1,Math.abs(f)),m)),h=(f,m)=>{let x=Math.pow(Math.max(0,1-Math.pow(Math.abs(f),5)),.55),g=m<0?1:Math.pow(Math.max(0,1-Math.pow(m,6)),.6),p=Math.sin(f*3.1+m*4.2+n)*.1+Math.sin(f*6.3-m*7.1+n*2.3)*.055+Math.sin(m*11+f*2+n)*.035+Math.max(0,.5-Math.abs(f+.1*Math.sin(n))*1.1)*.22;return t*(.12+.88*x*g*(.74+p))},u=f=>i/2*f,d=f=>e/2*f;for(let f=0;f<=r;f++)for(let m=0;m<=s;m++){let x=c(m/s*2-1,1.5),g=c(f/r*2-1,1.4),p=.015,T=(h(Math.min(1,x+p),g)-h(Math.max(-1,x-p),g))/(i*p),M=(h(x,Math.min(1,g+p))-h(x,Math.max(-1,g-p)))/(e*p),y=Math.hypot(T,1,M);a.push(u(x),h(x,g),d(g)),o.push(-T/y,1/y,-M/y)}for(let f=0;f<r;f++)for(let m=0;m<s;m++){let x=f*(s+1)+m,g=x+1,p=x+s+1,T=p+1;l.push(x,p,g,g,p,T)}return{P:a,N:o,I:l}}var _n=class{constructor(){this.p=[],this.n=[],this.c=[],this.m=[],this.i=[],this.M=new Ft,this.son=[],this.renkler={color:"#ffffff",g:0,e:0}}it(t=0,e=0,n=0,s=0,r=1,a=0,o=0){return this.son.push(this.M.clone()),this.M.multiply(Sg.compose(_r.set(t,e,n),new ze().setFromEuler(new Xe(a,s,o,"YXZ")),new N().setScalar(r).multiply(r.isVector3?r:new N(1,1,1)))),this}cek(){return this.M=this.son.pop(),this}veri(t,e,n,s,r={}){let a=new Ft().compose(new N(e,n,s),new ze().setFromEuler(new Xe(r.rx||0,r.ry||0,r.rz||0,"YXZ")),new N(...r.s?Array.isArray(r.s)?r.s:[r.s,r.s,r.s]:[1,1,1])).premultiply(this.M);Su.getNormalMatrix(a);let o=this.p.length/3,l=new Ct(r.c||"#ffffff"),c=r.alt&&new Ct(r.alt),h=a.determinant()<0,u=1e9,d=-1e9;if(c)for(let f=1;f<t.P.length;f+=3)u=Math.min(u,t.P[f]),d=Math.max(d,t.P[f]);for(let f=0;f<t.P.length;f+=3)_r.set(t.P[f],t.P[f+1],t.P[f+2]).applyMatrix4(a),bo.set(t.N[f],t.N[f+1],t.N[f+2]).applyMatrix3(Su).normalize(),this.p.push(_r.x,_r.y,_r.z),this.n.push(bo.x,bo.y,bo.z),yr.copy(l),c&&yr.lerpColors(c,l,(t.P[f+1]-u)/(d-u||1)),this.c.push(yr.r,yr.g,yr.b),this.m.push(r.g||0,r.e||0);for(let f=0;f<t.I.length;f+=3)h?this.i.push(o+t.I[f],o+t.I[f+2],o+t.I[f+1]):this.i.push(o+t.I[f],o+t.I[f+1],o+t.I[f+2]);return this}kutu(t,e,n,s,r,a,o={}){return this.veri(Tg(s,r,a,o.b??3),t,e+r/2,n,o)}dik(t,e,n,s,r,a,o){return this.kutu(t+s/2,e,n+a/2,s,r,a,o)}sis(t,e,n,s,r,a,o={}){return this.veri(Tu(s,r,a,o.e1??.5,o.e2??.5,o.u||14,o.v||8),t,e,n,o)}kure(t,e,n,s,r={}){return this.veri(Tu(2*s,2*s,2*s,1,1,r.u||14,r.v||10),t,e,n,r)}donel(t,e,n,s,r={}){return this.veri(wg(s,r.seg||14),t,e,n,r)}boru(t,e,n={}){return this.veri(Eg(t,e,n.seg||16,n.yan||7,n.kapali),0,0,0,n)}dort(t,e,n,s,r,a={}){let o=s/2,l=r/2;return this.veri({P:[-o,0,-l,o,0,-l,o,0,l,-o,0,l],N:[0,1,0,0,1,0,0,1,0,0,1,0],I:[0,2,1,0,3,2]},t,e,n,a)}yorgan(t,e,n,s,r,a,o={}){return this.veri(Rg(s,r,a,o.t||0),t,e,n,o)}levha(t,e,n,s,r,a={}){return this.veri(Ag(s,r,a.r||0),t,e,n,a)}bitir(){let t=new qe,e=this.p.length/3;t.setAttribute("position",new le(new Float32Array(this.p),3));let n=new Int8Array(e*4),s=new Uint8Array(e*4);for(let r=0;r<e;r++){for(let a=0;a<3;a++)n[r*4+a]=Math.round(this.n[r*3+a]*127),s[r*4+a]=Math.round(Math.sqrt(Math.min(1,Math.max(0,this.c[r*3+a])))*255);s[r*4+3]=Math.round(Math.min(1,this.m[r*2+1]/4)*15)*16+Math.round(Math.min(1,this.m[r*2])*15)}return t.setAttribute("normal",new le(n,4,!0)),t.setAttribute("renk",new le(s,4,!0)),t.setIndex(new le(e>65535?new Uint32Array(this.i):new Uint16Array(this.i),1)),t.computeBoundingSphere(),t}};var Vt={duvar:"#6a7090",ust:"#80869f",supur:"#4c5272",kuzey:"#636882",kuzeyA:"#524f68",ahsap:"#80717c",ahsapK:"#5d5164",masa:"#96776c",kumas:"#5d6a86",yatak:"#8d94b4",carsaf:"#a9adc0",yastik:"#bfc3d2",metal:"#7f88a8",koyu:"#2b2f4c",kaide:"#23263f"};var Ee={x:572,z:206,y:62},vr={x:625,y:66};function wu(i,t,e,n,s=1){i.it(t,e,n,.3,s),i.donel(0,0,0,[[0,2],[17,0],[18,1],[21.4,27],[18.6,28],[17,8],[0,7]],{c:"#b98f62",alt:"#8a6748",seg:18});for(let r=0;r<5;r++){let a=4+r*5.2;i.boru(Array.from({length:12},(o,l)=>{let c=l/12*Math.PI*2,h=18.4+a*.125;return[Math.cos(c)*h,a,Math.sin(c)*h]}),r===4?2.7:2.1,{c:r%2?"#d3a873":"#e9c998",seg:18,yan:5,kapali:!0})}i.cek()}function rl(i,t,e,n=!0,s=0){let r=t.x+t.w/2,a=t.y,o=t.y+t.h/2,l=t.w;i.kutu(r,5,o+1,l,11,t.h,{c:Vt.ahsap,alt:Vt.ahsapK,b:4});for(let c of[-1,1])i.kutu(r+c*(l/2-5),0,a+t.h-6,6,7,6,{c:Vt.ahsapK,b:1.5});for(let c of[-1,1])i.kutu(r+c*(l/2-3),0,a+1,7,43,7,{c:"#8f7f88",alt:Vt.ahsapK,b:2.6}),i.kure(r+c*(l/2-3),44,a+1,4.2,{c:"#9b8b92",u:8,v:6});i.kutu(r,33,a+1,l-6,7.5,5,{c:"#8f7f88",b:2.4});for(let c of[-18,-6,6,18])i.kutu(r+c,8,a+1,6.5,27,3,{c:Vt.ahsap,b:1.4});i.kutu(r,0,a+t.h,l,20,5.5,{c:"#8f7f88",alt:Vt.ahsapK,b:3.4}),i.kutu(r,6,a+t.h+2.6,l-14,9,1.4,{c:Vt.ahsapK,b:.6}),n&&(i.kutu(r,15,o,l-8,9,t.h-9,{c:Vt.carsaf,b:4}),i.sis(r,27,a+17,43,12,20,{c:Vt.yastik,e1:.8,e2:.5,g:.1,rx:.1}),i.yorgan(r,17,o+14,l-1,17,t.h-30,{c:e,t:s*1.7+.4}),i.sis(r,31,a+33,l-4,6,11,{c:Vt.carsaf,e1:.8,e2:.3,v:6,u:12}))}var Is=["#8b7678","#857488","#728079","#697b8d","#8c8271","#777a92"];function Eu(){let i=new _n;i.kutu(640,-26,396,1266,25,632,{c:Vt.kaide,b:7}),i.kutu(640,-60,396,1238,40,604,{c:"#191b33",alt:"#11142a",b:7});let t=7,e=()=>(t=t*16807%2147483647)/2147483647,n=(c,h)=>"#"+new Ct(c).multiplyScalar(1+h).getHexString(),s=(c,h,u,d)=>{i.dort(c+u/2,0,h+d/2,u,d,{c:"#4c4656"});let f=22;for(let m=0;m*f<d;m++){let x=-e()*90,g=Math.min(f,d-m*f);for(;x<u;){let p=90+e()*70,T=Math.max(0,x),M=Math.min(u,x+p);M-T>3&&i.dort(c+(T+M)/2,.25,h+m*f+g/2,M-T-1.1,g-1.1,{c:n("#5b5263",(e()-.5)*.13),g:.12}),x+=p}}},r=(c,h,u,d,f,m,x,g)=>{i.dort(c+u/2,0,h+d/2,u,d,{c:m,g});let p=Math.round(u/f),T=Math.round(d/f);for(let M=0;M<T;M++)for(let y=0;y<p;y++)(y+M)%2&&i.dort(c+(y+.5)*u/p,.25,h+(M+.5)*d/T,u/p,d/T,{c:n(m,x),g})};s(32,108,368,242),s(32,480,368,212),r(400,108,440,242,48,"#4b566a",.07,.35),i.dort(1044,0,229,408,242,{c:"#4d4860"}),i.levha(1054,.4,246,356,176,{c:"#544d65",r:26}),i.levha(1054,.7,246,340,160,{c:"#575068",r:20}),i.dort(640,0,415,1216,130,{c:"#465068",g:.6});for(let c=1;c<10;c++)i.dort(32+c*121.6,.25,415,1.2,130,{c:"#404a60",g:.5});for(let c of[366,464])i.dort(640,.4,c,1216,5,{c:"#5a6580",g:.6});i.dort(620,0,586,440,212,{c:"#51475a"}),r(840,480,408,212,42,"#48546c",.08,.45);for(let c of[240,620,1040])for(let h of[350,480])i.dort(c,.6,h,c===620?160:120,17,{c:"#6b6472",g:.3});for(let c of[400,840])for(let[h,u]of[[200,300],[540,640]])i.dort(c,.6,(h+u)/2,17,u-h,{c:"#6b6472",g:.3});for(let c of Jn){let h=c.x+c.w/2,u=c.y+c.h/2;i.kutu(h,0,u,c.w,qi-3,c.h,{c:Vt.duvar,alt:"#4f5474",b:3}),i.kutu(h,qi-5,u,c.w+2.5,5.5,c.h+2.5,{c:Vt.ust,b:2.4,g:.15}),i.kutu(h,0,u,c.w+2,6,c.h+2,{c:Vt.supur,b:1.2})}for(let c of Jn)if(c.w>c.h&&c.y<400){let h=c.x+14,u=c.x+c.w-14,d=c.y+c.h+5.5;i.boru([[h-4,18,d-5],[h,18,d],[(h+u)/2,18,d],[u,18,d],[u+4,18,d-5]],2.6,{c:"#8d7a68",seg:12,yan:6,g:.4})}i.kutu(640,0,100,1240,xr,15,{c:Vt.kuzey,b:3}),i.kutu(640,0,107,1216,36,3,{c:Vt.kuzeyA,b:1}),i.kutu(640,35,107,1216,3.5,5,{c:"#77758c",b:1.4});for(let c of[400,840])i.kutu(c,0,107,17,xr-4,8,{c:"#6d728e",alt:"#565b78",b:2.5});i.kutu(640,xr-2,100,1246,6,19,{c:Vt.ust,b:2.4,g:.15});for(let c of[25,1255])i.kutu(c,0,400,13,qi-3,600,{c:Vt.duvar,alt:"#4f5474",b:3}),i.kutu(c,qi-5,400,15.5,5.5,602,{c:Vt.ust,b:2.4,g:.15});i.kutu(640,0,699,1243,17,13,{c:Vt.duvar,alt:"#4f5474",b:3}),i.kutu(640,14.5,699,1245.5,5,15.5,{c:Vt.ust,b:2.4,g:.15});for(let[c,h]of So)i.kutu(c,42,108,h+10,48,4,{c:"#858799",b:2}),i.kutu(c,46,109.5,h,40,3,{c:"#9fbcee",alt:"#5f7dc0",e:1.2,b:1}),i.kutu(c,46,111,2.6,40,3,{c:"#8f91a3",b:.8}),i.kutu(c,66,111,h,2.6,3,{c:"#8f91a3",b:.8}),i.kutu(c,40,111,h+16,4,9,{c:"#8f91a3",b:1.5});{i.it(vr.x,vr.y,107,0,1,Math.PI/2),i.donel(0,0,0,[[0,0],[17,0],[17.5,3],[15.5,4.6],[14.8,3.4],[0,3.4]],{c:"#7c8096",seg:24,g:.4}),i.donel(0,3.3,0,[[0,.2],[14.6,.2]].reverse(),{c:"#cfd2de",seg:24,e:.12});for(let c=0;c<12;c++){let h=c*Math.PI/6;i.kutu(Math.sin(h)*12,3.2,-Math.cos(h)*12,c%3?1.2:2,.7,c%3?2:3.4,{c:"#4a4d66",b:.2,ry:-h})}i.cek()}for(let c=0;c<5;c++)rl(i,Te[c],Is[c],!0,c);{let c=Te[7],h=c.x+c.w/2,u=c.y+c.h/2,d=u+c.h/2;for(let f of[-1,1]){i.kutu(h+f*(c.w/2-25),0,u,46,28,c.h-6,{c:"#7c6466",alt:"#5c4c58",b:3});for(let m of[4,12,20])i.kutu(h+f*(c.w/2-25),m,d-3,39,6.6,2.4,{c:"#8c7270",b:1}),i.kutu(h+f*(c.w/2-25),m+2.4,d-1.4,11,1.8,2,{c:"#c0a98f",b:.7,g:.7})}i.kutu(h,4,u-8,c.w-60,24,24,{c:"#54455a",b:2}),i.kutu(h,27,u,c.w+3,6,c.h+3,{c:Vt.masa,alt:"#7c6260",b:2.6,g:.45}),i.donel(Ee.x,33,Ee.z,[[0,0],[10,0],[10,2],[2.2,4],[1.8,22],[0,22]],{c:"#4a4058",g:.6}),i.donel(Ee.x,51,Ee.z,[[15.5,0],[16,1],[9,17],[8,17.5],[0,17.5]],{c:"#ffc978",alt:"#ffdf9e",e:1.6,seg:18}),i.it(h+6,33,u-8,-.06),i.kutu(0,0,0,20,2.5,12,{c:Vt.koyu,b:1}),i.kutu(0,2,-2,4,8,3,{c:Vt.koyu,b:1}),i.kutu(0,8,0,42,27,4,{c:"#3b3f5e",b:2}),i.kutu(0,10.5,2,36.5,21.5,1,{c:"#5f8fbe",alt:"#476f9e",e:.7,b:.4});for(let[f,m,x]of[[-7,25,16],[-4,20.5,22],[-9,16,12]])i.kutu(f,m,2.8,x,1.8,.6,{c:"#c9e2f5",e:.6,b:.2});i.cek(),i.kutu(h+9,33,u+13,36,2,11,{c:"#9a9cb0",b:1});for(let f=0;f<3;f++)i.kutu(h+9,34.6,u+10+f*3,32,1,2,{c:"#b9bac8",b:.3});for(let f=0;f<4;f++)i.kutu(h+62+f%2*1.5,33+f*2.6,u+1,24,2.4,31,{c:["#8a7f88","#a59a96","#7f8698","#cfd0da"][f],b:.7,ry:[.1,-.05,.13,.04][f]})}{let c=Te[8],h=c.x+c.w/2,u=c.y+c.h/2;i.kutu(h,0,u,c.w-4,26,c.h-4,{c:Vt.ahsap,alt:Vt.ahsapK,b:4}),i.kutu(h,25,u,c.w+1,5,c.h+1,{c:"#8d86a4",b:2.2,g:.25}),i.kutu(h,7,u+c.h/2-2,c.w-16,13,2,{c:"#827a98",b:1});let d="#a7aec9";i.donel(h-12,30,u-3,[[0,0],[10,0],[12.5,4],[12.5,11],[8.5,15],[8.5,15.5],[7.5,15.5],[9.5,19],[9.5,24],[5.5,28],[2.4,28.5],[2.4,31],[0,32]],{c:d,g:.9,seg:16}),i.boru([[h-1,35,u-3],[h+5,38,u-3],[h+8,45,u-3]],1.8,{c:d,g:.9,seg:6,yan:6}),i.boru([[h-21,42,u-3],[h-29,40,u-3],[h-28,33,u-3],[h-23,33,u-3]],1.6,{c:Vt.koyu,seg:8,yan:6})}{let c=Te[6],h=c.x+c.w/2,u=c.y+c.h/2,d=u+c.h/2;i.kutu(h,0,u-2,c.w,64,c.h-4,{c:"#76809a",alt:"#5b647e",b:3.5,g:.25}),i.kutu(h,62,u,c.w+4,4.5,c.h+4,{c:"#8a93aa",b:2,g:.25});for(let f of[-1,1])i.kutu(h+f*21,4,d-1.5,39,23,2.6,{c:"#828ca6",b:1.2}),i.kutu(h+f*4.5,12,d+.4,2,8,2.4,{c:"#c3c8d6",b:.8,g:.8});i.kutu(h,30,d-2.6,c.w-8,31,1.4,{c:"#39425e",b:.5});for(let f of[30,45])i.kutu(h,f,d-1,c.w-9,1.6,4.5,{c:"#8a93aa",b:.5});for(let f=0;f<13;f++){let m=f>6?46.4:31.4,x=f>6?f-7:f,g=3+f*7%3*.5,p=6+f*5%4;i.donel(h-34+x*(f>6?13.4:11.2),m,d-.6,[[0,0],[g,0],[g,p],[g*.55,p+1],[g*.55,p+3],[0,p+3]],{c:["#a9b4c4","#9aa38f","#b39f97","#8fa3b0"][f%4],seg:8,g:.7})}for(let f of[-41,0,41])i.kutu(h+f,30,d+1.4,3,31,2,{c:"#8a93aa",b:.8});i.kutu(h,59.5,d+1.4,c.w-6,3,2,{c:"#8a93aa",b:.8})}{let c=Te[10],h=c.x+c.w/2,u=c.y+c.h/2;for(let d of[-1,1])for(let f of[-1,1])i.donel(h+d*(c.w/2-12),0,u+f*(c.h/2-11),[[0,0],[4,0],[5,15],[0,15]],{c:Vt.ahsapK,seg:8});i.kutu(h,14,u,c.w,8,c.h,{c:Vt.ahsap,b:3.8,g:.2}),i.kutu(h-14,22,u+2,34,1,25,{c:"#c9cde0",b:.3,ry:.22}),i.kutu(h+26,22,u-6,26,1,19,{c:"#b4b9d2",b:.3,ry:-.35}),[["#9a7f8f",8,14,.7],["#7f8fa6",16,11,.4],["#a39a86",40,12,-.5]].forEach(([d,f,m,x])=>i.boru([[h+f,24,u+m],[h+f+12*Math.cos(x),24,u+m-12*Math.sin(x)]],1.7,{c:d,seg:1,yan:6}))}{let c=Te[12],h=c.x+c.w/2,u=c.y+c.h/2;i.kutu(h,0,u,c.w,17,c.h,{c:Vt.ahsap,alt:Vt.ahsapK,b:4}),i.kutu(h,4,u+c.h/2-1,c.w-14,8,2,{c:"#675f7d",b:1})}{let c=Te[13],h=c.x+c.w/2,u=c.y+c.h/2,d=Vt.kumas,f="#474f6a";i.kutu(h,3,u-3,c.w-22,14,c.h-10,{c:d,alt:f,b:5});for(let m of[-1,1])i.sis(h+m*44,21,u-5,86,12,c.h-12,{c:"#6c7894",e1:.5,e2:.3}),i.kutu(h+m*(c.w/2-9),2,u,19,27,c.h,{c:d,alt:f,b:8});for(let m of[-61,0,61])i.kutu(h+m,2,u+c.h/2-7,60,36,15,{c:d,alt:f,b:6});for(let m of[-80,80])i.kutu(h+m,0,u+c.h/2-5,7,6,7,{c:Vt.ahsapK,b:1});i.boru([[h-91,38,u+c.h/2-7],[h,38.8,u+c.h/2-7],[h+91,38,u+c.h/2-7]],1.6,{c:"#7d88a2",seg:8,yan:6})}i.levha(640,.4,586,330,128,{c:"#5b5067",r:60}),i.levha(640,.7,586,306,106,{c:"#64586f",r:50});{let c=Te[14],h=c.x+c.w/2,u=c.y+c.h/2;for(let d of[-1,1])i.kutu(h+d*(c.w/2-24),0,u,10,24,c.h-18,{c:Vt.ahsapK,b:3});i.kutu(h,23,u,c.w,7,c.h,{c:Vt.ahsap,b:3.4,g:.25}),i.kutu(h,29.6,u,c.w-44,.8,c.h+1.4,{c:"#7f8799",b:.3}),i.kutu(h,22,u+c.h/2+.8,c.w-44,8,1,{c:"#727a8e",b:.4});for(let d of[-46,-23,23,46])i.kutu(h+d,29.8,u,5,1,c.h+1.6,{c:"#8d95a6",b:.3});for(let d of[-58,58])for(let f of[-13,13])i.donel(h+d,30,u+f,[[0,.5],[5,.5],[9.5,2],[9.2,2.6],[5,1.4],[0,1.4]],{c:"#b9bed5",seg:14,g:.5})}for(let[c,h]of To)i.kutu(c,22,h,15,8,5,{c:"#cfe0ff",e:1.5,b:2.4});i.kutu(1243,.2,415,7,1.6,66,{c:"#ffd9a0",e:2,b:.4}),i.kutu(1250,0,415,8,34,74,{c:"#7f789a",b:2}),i.kutu(1246,0,415,2,32,1.5,{c:"#4b5078",b:.3});for(let c of[-6,6])i.kutu(1245,15,415+c,2.5,3,8,{c:"#b7bcd4",b:1});let a=i.i.length;for(let c of Jn)i.dik(c.x+.8,0,c.y+.8,c.w-1.6,qi-.8,c.h-1.6,{b:1});i.kutu(640,0,100,1246,xr+3,17,{b:2});for(let c of[25,1255])i.kutu(c,0,400,14,qi,602,{b:2});let o=(c,h,u=0,d={})=>{let f=Te[c];i.kutu(f.x+f.w/2,u,f.y+f.h/2+(d.z||0),(d.w||f.w)-3,h-1.5,(d.d||f.h)-3,{b:3})};for(let c=0;c<5;c++){o(c,28);let h=Te[c];i.kutu(h.x+h.w/2,0,h.y+1,h.w,41,6,{b:2})}o(6,65),o(7,33),o(8,30),o(10,22),o(12,17),o(13,20),o(13,37,0,{z:16,d:14}),o(14,30),i.kutu(Ee.x,50,Ee.z,24,18,24,{b:8}),i.kutu(Ee.x,30,Ee.z,5,22,5,{b:1}),i.kutu(631,41,203,42,27,5,{b:2}),i.kutu(775,30,129,24,30,22,{b:8});let l=i.bitir();return l.userData={ince:a,kaba:i.i.length-a},l.setDrawRange(0,a),l}var So=[[142,62],[236,62],[1046,84]],To=[[110,360.5],[420,360.5],[840,360.5],[1174,360.5]],Au=[...Jn.map(i=>({...i,g:34,k:.42})),{x:0,y:60,w:1280,h:48,g:46,k:.5},{x:0,y:60,w:32,h:700,g:34,k:.42},{x:1248,y:60,w:40,h:700,g:34,k:.42},{x:0,y:692,w:1280,h:60,g:20,k:.3},...Te.map(i=>({...i,g:30,k:.55}))];var Yi={zil:"#ff3b30",duvar:"#c05cff",oyuncak:"#ffb81a",sebil:"#2f9dff",yatak:"#ff4f3a",tv:"#ff3f7e",kasik:"#ff7a1c",kale:"#e06bff",telefon:"#ff5a4a",cay:"#ffa04a",dolap:"#38e0c0"},mi=i=>Te[i],wo=i=>[i.x+i.w/2,i.y+i.h/2],_e=(i,t,e=!0)=>{let n=new _n;i(n);let s=new he(n.bitir(),t||Qn());return s.castShadow=e,s.receiveShadow=!0,s};var Cg=`varying vec2 vU; uniform float uZaman, uAc; float kare(vec2 p, vec2 b){ vec2 d = abs(p) - b; return step(max(d.x, d.y), 0.); }
void main(){ vec2 p = vU * 2. - 1.; p.x *= 1.55; float t = uZaman; vec3 c = mix(vec3(.95, .10, .32), vec3(1., .42, .20), step(.0, sin(atan(p.y, p.x) * 8. + t * 3.)));
  vec2 q = p - vec2(sin(t * 5.) * .10, abs(sin(t * 7.)) * .16 - .06); float r = length(q); c = mix(c, vec3(1., .93, .55), step(r, .62)); c = mix(c, vec3(.16, .03, .12), step(length((q - vec2(-.22, .16)) * vec2(1., .7)), .09) + step(length((q - vec2(.22, .16)) * vec2(1., .7)), .09)); c = mix(c, vec3(.16, .03, .12), step(length((q - vec2(0., -.10)) * vec2(.8, 1.)), .30) * step(q.y, -.08));
  c = mix(c, vec3(1., .35, .45), step(length((q - vec2(0., -.36)) * vec2(.9, 1.2)), .15) * step(length((q - vec2(0., -.10)) * vec2(.8, 1.)), .30));
  c *= .92 + .08 * sin(vU.y * 90. + t * 20.); vec3 k = vec3(.02, .025, .06) + vec3(.05, .07, .13) * smoothstep(.9, .0, length(p - vec2(-.6, .5))); gl_FragColor = vec4(mix(k, c * 1.05, uAc), 1.);
  #include <colorspace_fragment>
}`;function Ru(i,t){let e={},n=(a,o)=>{e[a]={ac:0,ivme:0,once:!1,...o};for(let l of o.ag||[])i.add(l);return e[a]},s=(a,o,l,c,h)=>({l:t.ekle(a,o,l,c,Yi[a]),guc:h}),r=a=>uu.find(o=>o.id===a)||{x:640,y:400};{let a=r("zil"),o=_e(c=>{c.kutu(a.x,46,109,34,34,5,{c:"#8c93b6",b:3}),c.donel(0,0,0,[[0,0],[5,0],[5,3],[0,3]],{c:Vt.koyu})}),l=_e(c=>{c.donel(0,0,0,[[0,11],[4,10.6],[9,8.4],[12,4.6],[13.4,.6],[14.4,0],[13,-.6],[0,-.6]].reverse(),{c:"#b9553f",g:.8,seg:20}),c.kure(0,11,0,2.6,{c:"#d9dcec",g:.8,u:8,v:6})},null,!1);l.rotation.x=Math.PI/2,l.position.set(a.x,63,112),o.updateMatrix(),n("zil",{ag:[o,l],...s("zil",a.x,128,250,1.15),kare(c,h,u){l.rotation.z=Math.sin(h*60)*.1*c.ac,l.position.x=a.x+Math.sin(h*73)*1.5*c.ac,l.scale.setScalar(1+.1*c.ac+Math.sin(h*31)*.05*c.ac),l.material.uniforms.uVurgu.value.setRGB(.9,.1,.05).multiplyScalar(c.ac*(.55+.45*Math.sin(h*14))),c.l.guc*=.72+.28*Math.sin(h*14)}})}{let a=r("duvar"),o=a.x,l=_e(h=>{for(let[u,d,f]of[[-30,"#8a7fb0",0],[-17,"#7f86ab",0]])h.donel(o+u,0,121,[[0,0],[5.6,0],[6.4,11],[5.4,11],[5.2,9],[0,9]],{c:d,seg:12});h.boru([[o-28,10,121],[o-34,20,119]],1.4,{c:"#a59fbd",seg:1,yan:6})}),c=_e(h=>{let u="#ff5fd2",d="#a06bff",f="#ff9be6",g=(T,M,y,_,E=2.6,A=14)=>h.boru(Array.from({length:A},(C,v)=>{let S=v/A*Math.PI*2;return[T+Math.cos(S)*y,M+Math.sin(S)*y*.95,109.6]}),E,{c:_,e:1,seg:18,yan:4,kapali:!0}),p=(T,M,y=2.6)=>h.boru(T.map(_=>[o+_[0],_[1],109.6]),y,{c:M,e:1,seg:8,yan:4});g(o+4,60,21,u,3.2,18),p([[-5,65],[-4,68]],u,3.4),p([[12,65],[13,68]],u,3.4),p([[-6,55],[4,48],[14,55]],u,3),p([[-10,79],[-16,90],[-3,82]],u,3),p([[11,82],[22,90],[18,78]],u,3),p([[-72,20],[-60,34],[-50,18],[-38,34],[-28,20]],d,3.2),g(o-56,66,11,f,3,12);for(let T=0;T<8;T++){let M=T*Math.PI/4;p([[-56+Math.cos(M)*16,66+Math.sin(M)*16],[-56+Math.cos(M)*23,66+Math.sin(M)*23]],f,2.2)}p([[44,24],[44,48],[60,64],[76,48],[76,24],[44,24]],d,3),p([[56,24],[56,38],[65,38],[65,24]],d,2.6)},Qn(),!1);for(let h=0;h<c.geometry.attributes.position.count;h++){let u=c.geometry.attributes.position;u.setZ(h,109.2+Math.max(0,u.getZ(h)-109.2)*.35)}c.geometry.translate(-o,-10,-109),c.position.set(o+18,10,109),l.castShadow=!1,n("duvar",{ag:[l,c],...s("duvar",o,134,270,1.15),kare(h,u){c.visible=h.y>.01,c.scale.set(h.y,h.y,1),c.material.uniforms.uIsima.value=.8+.2*Math.sin(u*3)}})}{let a=mi(9),[o,l]=wo(a),c=r("oyuncak"),h=_e(f=>{f.kutu(o,0,l,a.w,25,a.h,{c:Vt.ahsap,alt:Vt.ahsapK,b:4}),f.kutu(o,5,l+a.h/2,a.w-16,14,2,{c:"#857e9b",b:1});for(let m of[-1,1])f.kutu(o+m*(a.w/2-1),12,l,4,4,15,{c:Vt.koyu,b:1.4});f.kutu(o,24.2,l,a.w-9,1.2,a.h-9,{c:"#2a2744",b:.4})}),u=_e(f=>{f.kutu(0,0,a.h/2,a.w+3,7,a.h+3,{c:"#8f88a6",b:3.4,g:.2}),f.kutu(0,-2,a.h+1,12,6,3,{c:"#b7bcd4",b:1.2})});u.position.set(o,25,l-a.h/2);let d=_e(f=>{let m="#ffc21a",x="#ff8f3d",g="#ffe38a",p="#ff6f5a";f.kure(-34,13,26,13,{c:p,g:.6,u:14,v:9}),f.boru(Array.from({length:14},(M,y)=>{let _=y/14*6.283;return[-34+Math.cos(_)*12.7,13+Math.sin(_)*5,26+Math.sin(_)*11.7]}),1.7,{c:g,seg:18,yan:4,kapali:!0});for(let[M,y,_,E,A]of[[6,0,18,.3,m],[24,0,24,-.4,x],[15,14,20,.7,g],[48,0,6,.5,p],[-8,0,44,.9,m],[36,0,48,.2,g]])f.kutu(M,y,_,14,14,14,{c:A,b:3,ry:E,g:.3});[[9,3.8],[7.6,3.6],[6,3.4]].forEach(([M,y],_)=>f.boru(Array.from({length:10},(E,A)=>{let C=A/10*6.283;return[-56+Math.cos(C)*M,4+_*7,2+Math.sin(C)*M]}),y,{c:[m,p,x][_],seg:14,yan:5,kapali:!0})),f.kure(-56,26,2,4.6,{c:g,u:10,v:7})});d.position.set(c.x-6,0,c.y-22),n("oyuncak",{ag:[h,u,d],...s("oyuncak",c.x-8,c.y+4,280,1.15),kare(f,m){u.rotation.x=-f.y*1.25,d.visible=f.y>.01,d.scale.set(.4+.6*f.y,f.y,.4+.6*f.y)}})}{let a=mi(11),[o,l]=wo(a),c=_e(d=>{d.kutu(o,0,l,a.w,40,a.h,{c:"#8088ac",alt:"#666e94",b:5,g:.3}),d.kutu(o,38,l,a.w-4,5,a.h-4,{c:"#a2a9cb",b:2}),d.donel(o,42,l,[[6,0],[6,3],[12.5,8],[13,20],[12.5,22],[13,24],[13,31],[10,35],[0,36]],{c:"#7d9fd0",alt:"#5d7db4",g:1,e:.15,seg:16}),d.kutu(o+a.w/2-1,22,l,3,13,20,{c:"#4f567c",b:1.2}),d.kutu(o+a.w/2+3,28,l+3,7,3.4,4,{c:"#c3c8de",b:1}),d.kutu(o+a.w/2+3,14,l,10,2.5,20,{c:"#a2a9cb",b:1})}),h=new he(new In(Xi.r*2.5,Xi.r*2.1).rotateX(-Math.PI/2),new be({transparent:!0,depthWrite:!1,uniforms:{uZaman:we.uZaman,uAc:{value:0}},vertexShader:"varying vec2 vU; void main(){ vU = position.xz / 62.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec2 vU; uniform float uZaman, uAc; void main(){ float a = atan(vU.y, vU.x), r = length(vU * vec2(1., 1.18)) / (.86 + .07 * sin(a * 3. + 1.) + .05 * sin(a * 5. - uZaman * .7)) / max(uAc, .01); float k = 1. - smoothstep(.96, 1., r); if (k <= 0.) discard; float d = sin(length(vU - vec2(-.75, -.05)) * 26. - uZaman * 7.) * .5 + .5; vec3 c = mix(vec3(.05, .28, .72), vec3(.10, .48, .95), d * .5); c += vec3(.55, .80, 1.) * smoothstep(.90, .955, r) * .55; c += vec3(.8, .95, 1.) * smoothstep(.93, .98, sin(vU.x * 9. + vU.y * 5. + uZaman * 1.6) * sin(vU.y * 13. - uZaman * 1.1)) * .8; gl_FragColor = vec4(c, k * .86);
#include <colorspace_fragment>
}`}));h.position.set(Xi.x,1.2,Xi.y),h.renderOrder=1;let u=_e(d=>{d.boru([[o+21,28,l+3],[o+26,24,l+3],[o+30,12,l+3],[o+32,1,l+3]],2.6,{c:"#8fd4ff",e:.5,g:1,seg:8,yan:6})},null,!1);n("sebil",{ag:[c,h,u],...s("sebil",Xi.x-20,Xi.y,250,.95),kare(d,f){h.visible=d.ac>.01,h.material.uniforms.uAc.value=d.ac,u.visible=d.ac>.1,u.scale.x=1,u.position.x=Math.sin(f*30)*.3}})}{let a=mi(5),o=a.x+a.w/2,l=a.y+a.h/2,c=_e(f=>rl(f,a,Is[5],!1)),h=_e(f=>{f.kutu(0,0,0,a.w-8,10,a.h-9,{c:Vt.carsaf,b:4}),f.sis(0,10,13,a.w-3,13,a.h-32,{c:Is[5],e1:.35,e2:.22,u:20})}),u=_e(f=>f.sis(0,0,0,42,13,21,{c:Vt.yastik,e1:.75,e2:.55})),d=_e(f=>{for(let m of[-20,20])for(let x of[-28,4,34])f.boru(Array.from({length:19},(g,p)=>[m+Math.cos(p*1.4)*5.4,p/18*20,x+Math.sin(p*1.4)*5.4]),1,{c:"#eef1ff",e:.25,g:.9,seg:34,yan:4})},null,!1);h.position.set(o,15,l),u.position.set(o,28,a.y+18),d.position.set(o,14,l),n("yatak",{ag:[c,h,u,d],...s("yatak",o,l-34,270,1.1),kare(f,m){let x=Math.abs(Math.sin(m*5.2)),g=f.ac*(7+13*x);h.position.y=15+g,h.scale.set(1,1-f.ac*.16*(1-x),1),h.rotation.z=Math.sin(m*5.2)*.05*f.ac,d.visible=f.ac>.03,d.scale.y=Math.max(.05,(g+2)/20),u.position.y=28+g+f.ac*Math.max(0,Math.sin(m*5.2-.5))**2*26,u.rotation.set(Math.sin(m*2.6)*.7*f.ac,.2*f.ac,Math.sin(m*5.2)*.5*f.ac),h.material.uniforms.uVurgu.value.setRGB(.22,.05,.03).multiplyScalar(f.ac)}})}{let a=mi(12),[o,l]=wo(a),c=_e(u=>{u.kutu(0,0,0,74,44,13,{c:"#39406a",alt:"#2b3157",b:5,g:.4}),u.kutu(0,5,6,64,35,2,{c:"#1a1f3d",b:1});for(let d of[-1,1])u.boru([[d*4,43,0],[d*17,60,-2]],1.1,{c:"#8f97bb",seg:1,yan:5});u.kure(-17,60,-2,2.4,{c:"#b9bfd8",u:8,v:6}),u.kure(17,60,-2,2.4,{c:"#b9bfd8",u:8,v:6})}),h=new he(new In(60,31),new be({uniforms:{uZaman:we.uZaman,uAc:{value:0}},vertexShader:"varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:Cg}));h.position.set(0,22.5,7.4),c.add(h),c.position.set(o,17,l-2),n("tv",{ag:[c],...s("tv",o,l+34,330,1.3),kare(u,d){h.material.uniforms.uAc.value=u.ac;let f=u.ac*Math.max(0,Math.sin(d*14));c.scale.set(1+f*.05,1-f*.05,1),c.rotation.z=Math.sin(d*7)*.035*u.ac,u.l.guc*=.82+.18*Math.sin(d*9)*Math.sin(d*4.3)}})}{let a=mi(14),[o,l]=wo(a),c=[],h=[[-44,13,"#ff8a24"],[2,17,"#ffb347"],[48,12,"#ff6b2c"]].map(([f,m,x])=>{let g=_e(p=>{p.donel(0,0,0,[[0,0],[m-1,0],[m,1.5],[m,m*.95],[m+1.4,m],[m-.4,m+1],[m-1.5,m*.9],[0,3]],{c:x,g:.8,seg:18});for(let T of[-1,1])p.boru([[T*(m-1),m*.7,-4],[T*(m+4.5),m*.75,0],[T*(m-1),m*.7,4]],1.4,{c:"#5a4a5f",seg:8,yan:5})});return g.position.set(o+f,30,l+1),c.push(g),g}),u=[-23,25].map((f,m)=>{let x=_e(g=>{g.boru([[0,0,0],[0,20,0]],1.5,{c:"#ffe2b0",g:.9,seg:1,yan:6}),g.sis(0,25,0,9,13,4,{c:"#ffe2b0",g:.9,e1:.9,e2:.9,u:10,v:7})});return x.position.set(o+f,34,l+4),x}),d=_e(f=>{f.donel(o-2,30,l,[[0,0],[10,0],[11,9],[9.8,9],[0,3]],{c:"#8f97ba",g:.6});for(let[m,x]of[[-4,-.35],[1,.1],[5,.5]])f.boru([[o+m*.6-2,33,l],[o+m*2-2,48,l-2]],1.1,{c:"#b4bad2",seg:1,yan:5,g:.8}),f.sis(o+m*2.35-2,51,l-2,5.5,8,3,{c:"#b4bad2",u:8,v:6,g:.8})});[...h,...u,d].forEach(f=>{f.castShadow=!1}),n("kasik",{ag:[d,...h,...u],...s("kasik",o+10,l-6,320,1.2),kare(f,m){d.visible=f.y<.5,c.forEach((x,g)=>{x.visible=f.y>.02;let p=Math.abs(Math.sin(m*9+g*1.9));x.scale.set(f.y*(1+.07*(1-p)),f.y*(1-.1*(1-p)),f.y*(1+.07*(1-p))),x.position.y=30+p*7*f.ac,x.rotation.z=Math.sin(m*9+g)*.08}),u.forEach((x,g)=>{x.visible=f.y>.02,x.scale.setScalar(Math.max(.01,f.y));let p=Math.sin(m*18+g*Math.PI);x.position.y=40+p*4,x.rotation.set(.2,0,(g?-1:1)*(.75+p*.55))})}})}{let a=r("kale"),o=_e(l=>{let c=["#ff9ad8","#c48bff","#ffc4ea","#a578ff","#ff7fc4"],h=(d,f,m,x,g,p,T,M=0,y=0)=>l.sis(d,f,m,x,g,p,{c:c[T],e1:.7,e2:.5,ry:M,rz:y,u:12,v:6});for(let d of[-1,1])h(d*72,11,2,40,23,40,d>0?3:0,d*-.1),h(d*68,30,0,38,20,36,d>0?0:1,d*.15),h(d*88,9,22,32,18,28,2,d*.3),h(d*62,46,-4,32,17,30,d>0?2:4,d*-.2,d*-.12);let u=(d,f,m,x,g,p,T=90)=>{let M={P:[],N:[],I:[]},y=3,_=5;for(let E=0;E<=_;E++)for(let A=0;A<=y;A++){let C=f+(m-f)*A/y,v=E/_,S=x+(g-x)*v,I=(Y,K)=>{let ut=1-Y;return[d*(2+64*Math.pow(Y,1.12)),T*ut+6*Y-13*Math.sin(Y*Math.PI)+(Math.abs(K-.5)*2)**2*5*ut+Math.sin(K*9+Y*3)*1.6*Y]},[z,H]=I(C,v),[D,V]=I(C+.02,v),[,U]=I(C,v+.02);M.P.push(z,H,S);let W=D-z,k=V-H,Q=.02*(g-x),it=U-H,tt=k*Q*-1,gt=W*Q,_t=-W*it,Et=gt<0?-1:1,Lt=Math.hypot(tt,gt,_t)||1;M.N.push(tt*Et/Lt,gt*Et/Lt,_t*Et/Lt)}for(let E=0;E<_;E++)for(let A=0;A<y;A++){let C=E*(y+1)+A;d>0?M.I.push(C,C+y+1,C+1,C+1,C+y+1,C+y+2):M.I.push(C,C+1,C+y+1,C+1,C+y+2,C+y+1)}l.veri(M,0,0,0,{c:p,g:.1})};for(let d of[-1,1])for(let f=0;f<5;f++)u(d,f/5,(f+1)/5,-38,26,f%2?"#ffd6f2":"#8d55ee");l.veri({P:[-60,6,-30,60,6,-30,0,86,-30],N:[0,0,1,0,0,1,0,0,1],I:[0,1,2]},0,0,0,{c:"#ff8fd6",alt:"#ff5fc0",e:.7}),l.dort(0,19,-4,96,50,{c:"#ff7fcf",e:.4}),l.boru([[0,89,-39],[0,89,27]],2.2,{c:"#7a48d8",seg:1,yan:6}),l.boru([[0,86,25],[0,112,25]],1.6,{c:"#ffe0f4",seg:1,yan:6}),l.veri({P:[0,0,0,25,-8,3,0,-16,0],N:[0,0,1,0,0,1,0,0,1],I:[0,2,1,0,1,2]},1,111,25,{c:"#ff5fb4",e:.6});for(let d=0;d<7;d++){let f=d/6*2-1,m=Math.abs(f);l.kure(f*56,90*(1-Math.pow(m,1.05))+8*m-11*Math.sin(m*Math.PI)+1,28,2.6,{c:"#ffe9a8",e:3,u:7,v:5})}});o.position.set(a.x,0,a.y+36),o.material.side=Ze,n("kale",{ag:[o],...s("kale",a.x,a.y-4,400,1.15),kare(l,c){o.visible=l.y>.01,o.scale.set(.5+.5*l.y,l.y,.5+.5*l.y),o.rotation.z=Math.sin(c*2)*.008}})}{let a=mi(7),o=_e(c=>{c.kutu(0,0,0,22,7,17,{c:"#b7bcd6",b:2.4,g:.4}),c.kutu(0,6,3,13,2,8,{c:"#7f87ac",b:.8})}),l=_e(c=>{c.kutu(0,0,0,27,4,6,{c:"#d5d9ea",b:2,g:.4});for(let h of[-1,1])c.kutu(h*10.5,-2.5,0,7,5,7.5,{c:"#d5d9ea",b:2,g:.4})});o.position.set(As.x-8,33,a.y+a.h-14),o.add(l),l.position.set(0,9,-3.5),o.castShadow=l.castShadow=!1,n("telefon",{ag:[o],...s("telefon",As.x-8,a.y+a.h+6,210,.95),oku:c=>c.phone&&c.phone.ring>0,kare(c,h){let u=c.ac*(Math.sin(h*5)>-.2?1:0);o.rotation.z=Math.sin(h*70)*.07*u,l.position.y=9+u*(2.5+Math.sin(h*60)*1.6),o.material.uniforms.uVurgu.value.setRGB(.75,.1,.05).multiplyScalar(u*.8),l.material.uniforms.uVurgu.value.setRGB(.75,.1,.05).multiplyScalar(u*.8),c.l.guc*=.35+.65*u}})}{let a=mi(8),o=_e(l=>{l.donel(0,0,0,[[0,0],[8,0],[9,1.4],[8,1.8],[0,1]],{c:"#d5d9ea",g:.6,seg:14}),l.donel(0,1.4,0,[[0,0],[3.4,0],[4,3],[3.2,7],[4.4,12],[3.8,12],[2.6,7],[0,6.8]],{c:"#ffd9b0",g:1,seg:12}),l.donel(0,2,0,[[0,0],[3.2,0],[3.7,3],[2.9,6.6],[3.7,9.4],[0,9.4]],{c:"#c8390f",alt:"#e8702a",e:.7,g:1,seg:12})});o.position.set(a.x+a.w-13,30,a.y+a.h-14),o.scale.setScalar(1.25),o.castShadow=!1,n("cay",{ag:[o],...s("cay",a.x+a.w-16,a.y+a.h+8,170,.85),oku:l=>l.tea&&l.tea.ready,buhar:[a.x+a.w-13,52,a.y+a.h-14],kare(l){o.visible=l.y>.02,o.scale.setScalar(1.35*Math.max(.01,l.y))}})}{let a=mi(6),o=a.x+a.w/2,l=a.y+a.h,c=_e(u=>{u.donel(0,0,0,[[0,-1],[9.5,-1],[10,0],[9.5,1],[0,1]].map(([d,f])=>[d,f]),{c:"#59708c",seg:18,g:.4})});c.geometry.rotateX(Math.PI/2),c.geometry.translate(o,46,l+2.4);let h=_e(u=>{for(let[d,f]of[[13,4.6],[4.6,13]])u.kutu(o,46-f/2,l+4,d,f,1.6,{c:"#d6dde8",e:.2,b:.8})},c.material,!1);c.add(h),c.castShadow=!1,n("dolap",{ag:[c],...s("dolap",du.x,l+14,200,.9),oku:u=>u.med&&u.med.on&&!(u.doc&&u.doc.tray),kare(u,d){c.material.uniforms.uVurgu.value.setRGB(.04,.55,.45).multiplyScalar(u.ac*(.75+.25*Math.sin(d*5)))}})}return{L:e,kare(a,o,l,c){for(let h in e){let u=e[h],d=u.oku?null:(a.spots||[]).find(x=>x.id===h),f=!!(u.oku?u.oku(a):d&&d.on),m=d&&!f&&d.prog||0;f!==u.once&&(u.once=f,u.sure=0),u.sure=(u.sure||0)+l,u.ac=De(u.ac,f?1:m*.28,f?9:6,l),u.ac<.004&&(u.ac=0),u.hiz=((u.hiz||0)+((f?1:0)-(u.y||0))*260*l)*Math.exp(-13*l),u.y=ie((u.y||0)+u.hiz*l,0,1.35),!f&&u.y<.02&&Math.abs(u.hiz)<.3&&(u.y=0),u.l.guc=u.guc*u.ac*(1-.25*c)*(a.zincir&&a.zincir.n>1&&a.zincir.son&&a.zincir.son.id===h?1.15+.3*Math.sin(o*7):1),u.kare(u,o,l)}}}}var Cu=(i,t,e)=>{let n=Math.max(e-Math.abs(i-t),0)/e;return Math.min(i,t)-n*n*e*.25},Ig=(i,t,e)=>-Cu(-i,-t,e);var se=(i,t,e,n,s,r)=>(a,o,l)=>{a-=i,o-=t,l-=e;let c=a/n,h=o/s,u=l/r,d=Math.sqrt(c*c+h*h+u*u),f=Math.sqrt(c*c/n/n+h*h/s/s+u*u/r/r);return f<1e-6?-Math.min(n,s,r):d*(d-1)/f},tn=(i,t,e,n)=>{let s=t[0]-i[0],r=t[1]-i[1],a=t[2]-i[2],o=s*s+r*r+a*a;return(l,c,h)=>{let u=l-i[0],d=c-i[1],f=h-i[2],m=Math.max(0,Math.min(1,(u*s+d*r+f*a)/o)),x=u-s*m,g=d-r*m,p=f-a*m;return Math.sqrt(x*x+g*g+p*p)-(e+(n-e)*m)}},al=(i,t,e=3)=>{let n=[],s=[],r=i.length-1,a=(c,h,u)=>u==null?c[Math.max(0,Math.min(r,h))]:c[Math.max(0,Math.min(r,h))][u],o=(c,h,u,d,f)=>.5*(2*h+(u-c)*f+(2*c-5*h+4*u-d)*f*f+(3*h-c-3*u+d)*f*f*f);for(let c=0;c<r;c++)for(let h=0;h<e;h++){let u=h/e;n.push([0,1,2].map(d=>o(a(i,c-1,d),a(i,c,d),a(i,c+1,d),a(i,c+2,d),u))),s.push(Math.max(.01,o(a(t,c-1),a(t,c),a(t,c+1),a(t,c+2),u)))}n.push(i[r]),s.push(t[r]);let l=n.slice(1).map((c,h)=>tn(n[h],c,s[h],s[h+1]));return(c,h,u)=>{let d=1e9;for(let f of l)d=Math.min(d,f(c,h,u));return d}},kn=(i,t,e=[0,0,0],n=[1,1,1])=>{let[s,r,a,o,l,c]=[Math.cos(e[0]),Math.sin(e[0]),Math.cos(e[1]),Math.sin(e[1]),Math.cos(e[2]),Math.sin(e[2])],h=Math.min(...n);return(u,d,f)=>{u-=t[0],d-=t[1],f-=t[2];let m=u*l+d*c,x=-u*c+d*l;return u=m,d=x,m=u*a-f*o,x=u*o+f*a,u=m,f=x,m=d*s+f*r,x=-d*r+f*s,d=m,f=x,i(u/n[0],d/n[1],f/n[2])*h}};function Pg(i,t,e,n){let s=1e9,r=0,a=i.length-1;for(let o=0;o<a;o++){let l=i[o],c=i[o+1],h=c[0]-l[0],u=c[1]-l[1],d=c[2]-l[2],f=Math.max(0,Math.min(1,((t-l[0])*h+(e-l[1])*u+(n-l[2])*d)/(h*h+u*u+d*d))),m=(t-l[0]-h*f)**2+(e-l[1]-u*f)**2+(n-l[2]-d*f)**2;m<s&&(s=m,r=(o+f)/a)}return r}function Iu(i,t){let{kutu:e,parca:n}=i,s=[0,1,2].map(D=>Math.ceil((e[D+3]-e[D])/t)+1),[r,a,o]=s,l=r,c=r*a,h=(D,V,U)=>{let W=1e9;for(let k of n)W=k.oy?Ig(W,-k.f(D,V,U),k.k):W>1e8?k.f(D,V,U):Cu(W,k.f(D,V,U),k.k);return W},u=new Float32Array(r*a*o).fill(1),d=4,f=t*d*1.05;for(let D=0;D<o;D+=d)for(let V=0;V<a;V+=d)for(let U=0;U<r;U+=d){let W=h(e[0]+(U+d/2)*t,e[1]+(V+d/2)*t,e[2]+(D+d/2)*t),k=Math.min(r,U+d),Q=Math.min(a,V+d),it=Math.min(o,D+d);if(Math.abs(W)>f*1.5){if(W<0)for(let tt=D;tt<it;tt++)for(let gt=V;gt<Q;gt++)for(let _t=U;_t<k;_t++)u[tt*c+gt*l+_t]=-1;continue}for(let tt=D;tt<it;tt++)for(let gt=V;gt<Q;gt++)for(let _t=U;_t<k;_t++)u[tt*c+gt*l+_t]=h(e[0]+_t*t,e[1]+gt*t,e[2]+tt*t)}let m=new Int32Array(r*a*o).fill(-1),x=[],g=[],p=[0,1,l,l+1,c,c+1,c+l,c+l+1],T=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];for(let D=0;D<o-1;D++)for(let V=0;V<a-1;V++)for(let U=0;U<r-1;U++){let W=D*c+V*l+U,k=0;for(let _t=0;_t<8;_t++)u[W+p[_t]]<0&&(k|=1<<_t);if(!k||k===255)continue;let Q=0,it=0,tt=0,gt=0;for(let[_t,Et]of T){let Lt=k>>_t&1,Y=k>>Et&1;if(Lt===Y)continue;let K=u[W+p[_t]],ut=u[W+p[Et]],Rt=K/(K-ut);Q+=(_t&1)+((Et&1)-(_t&1))*Rt,it+=(_t>>1&1)+((Et>>1&1)-(_t>>1&1))*Rt,tt+=(_t>>2)+((Et>>2)-(_t>>2))*Rt,gt++}m[W]=x.length/3,x.push(e[0]+(U+Q/gt)*t,e[1]+(V+it/gt)*t,e[2]+(D+tt/gt)*t)}let M=.004,y=(D,V,U)=>{let W=h(D+M,V-M,U-M),k=h(D-M,V-M,U+M),Q=h(D-M,V+M,U-M),it=h(D+M,V+M,U+M),tt=W-k-Q+it,gt=-W-k+Q+it,_t=-W+k-Q+it,Et=Math.hypot(tt,gt,_t)||1;return[tt/Et,gt/Et,_t/Et,Et/(4*M)]},_=new Float32Array(x.length);for(let D=0;D<x.length;D+=3){let V=x[D],U=x[D+1],W=x[D+2],k;for(let Q=0;Q<2;Q++){k=y(V,U,W);let it=Math.max(-t*.5,Math.min(t*.5,h(V,U,W)/Math.max(.4,k[3])));V-=k[0]*it,U-=k[1]*it,W-=k[2]*it}x[D]=V,x[D+1]=U,x[D+2]=W,k=y(V,U,W),_[D]=k[0],_[D+1]=k[1],_[D+2]=k[2]}let E=(D,V,U,W,k)=>{D<0||V<0||U<0||W<0||(k?g.push(D,V,U,D,U,W):g.push(D,U,V,D,W,U))};for(let D=1;D<o-1;D++)for(let V=1;V<a-1;V++)for(let U=1;U<r-1;U++){let W=D*c+V*l+U,k=u[W]<0;k!==u[W+1]<0&&E(m[W-l-c],m[W-c],m[W],m[W-l],k),k!==u[W+l]<0&&E(m[W-1-c],m[W-1],m[W],m[W-c],k),k!==u[W+c]<0&&E(m[W-1-l],m[W-l],m[W],m[W-1],k)}let A=x.length/3,C=new Uint8Array(A*4),v=new Uint8Array(A*4),S=new Float32Array(A*4),I=new Float32Array(A*2).fill(-9),z=new Uint8Array(A).fill(1),H=.035;for(let D=0;D<A;D++){let V=x[D*3],U=x[D*3+1],W=x[D*3+2],k={},Q=1e9,it=[];for(let Et of n){if(Et.oy||Et.kemik==null)continue;let Lt=Et.f(V,U,W);it.push([Et,Lt]),Q=Math.min(Q,Lt)}for(let[Et,Lt]of it){let Y=Math.exp(-(Lt-Q)/(Et.gec||H));if(Y<.02)continue;let K=Et.kemik;if(typeof K=="number")k[K]=(k[K]||0)+Y;else{let ut=Math.min(.9999,Pg(K.nok,V,U,W))*(K.z.length-1),Rt=ut|0,vt=ut-Rt,qt=vt*vt*(3-2*vt);k[K.z[Rt]]=(k[K.z[Rt]]||0)+Y*(1-qt),k[K.z[Rt+1]]=(k[K.z[Rt+1]]||0)+Y*qt}}let tt=Object.entries(k).sort((Et,Lt)=>Lt[1]-Et[1]).slice(0,4),gt=tt.reduce((Et,Lt)=>Et+Lt[1],0)||1,_t=255;tt.forEach(([Et,Lt],Y)=>{let K=Y?Math.round(Lt/gt*255):0;C[D*4+Y]=+Et,v[D*4+Y]=K,_t-=K}),v[D*4]=Math.max(0,_t),S.set(i.bol(V,U,W),D*4),i.yuz&&I.set(i.yuz(V,U,W),D*2),i.at&&i.at(V,U,W)&&(z[D]=0)}return{P:new Float32Array(x),N:_,S:C,W:v,C:S,Y:I,I:i.at?g.filter((D,V)=>{let U=V-V%3;return z[g[U]]||z[g[U+1]]||z[g[U+2]]}):g}}var Qt={kok:0,govde:1,bas:2,kuL:3,kuL2:4,kuR:5,kuR2:6,ky1:7,ky2:8,ky3:9,koL:10,koR:11,onL:12,onR:13,baL:14,baR:15,yanak:16},Lg=[-1,0,1,2,3,2,5,1,7,8,1,1,10,11,0,0,2],Dg=[{A:"#ff8f1f",B:"#fff6e6",C:"#3f5b9c",D:"#ffd6b0",E:"#d07f35",tuy:.7,parla:1.22},{A:"#ff86b4",B:"#fff6f8",C:"#ff5f93",D:"#ffd9bf",E:"#ffd04a",tuy:.5},{A:"#7ddc3a",B:"#f6ffe6",C:"#39507f",D:"#d89b6c",E:"#a4633a",tuy:.8,parla:1.45},{A:"#22d6ec",B:"#f0fdff",C:"#4a4f78",D:"#ffd6ba",E:"#ff5a2c",tuy:.6,parla:1.08},{A:"#ffd92a",B:"#fffbe6",C:"#4668b8",D:"#eab488",E:"#a85c38",tuy:.7,parla:1.15},{A:"#ffffff",B:"#14b8a6",C:"#0e6f73",D:"#f3c2a0",E:"#7d4128",tuy:.4,parla:1.5,taban:2.2}];var kg=[0,1.215,.03],Ug=[.5,.455,.47];function Ng(i){let t=[],e=Qt,n=(m,x,g=.05,p="A",T={})=>{let M={f:m,kemik:x,k:g,ad:p,...T};return t.push(M),M},s=i===1;n(se(0,.62,0,.3,.27,.245),e.govde,.1),n(se(0,.47,0,.32,.21,.265),e.govde,.12),s?n((m,x,g)=>{let p=Math.max(0,Math.min(1,(.7-x)/.46)),T=.2+.3*Math.pow(p,1.15),M=Math.hypot(m,g*1.12)-T;return Math.max(M*.86,.245-x,x-.74)},e.govde,.07):n(se(0,.335,0,.3,.125,.255),e.govde,.03,"C");for(let m of[1,-1]){let x=m>0?e.koL:e.koR,g=m>0?e.baL:e.baR;n(tn([m*.24,.74,.01],[m*.385,.625,.04],.118,.128),x,.07),n(tn([m*.37,.635,.04],[m*.485,.5,.08],.082,.076),x,.02,"D"),n(se(m*.515,.455,.095,.1,.098,.1),x,.03,"D"),s||n(tn([m*.15,.345,0],[m*.165,.235,.005],.15,.148),g,.03,"C"),n(tn([m*.16,.3,0],[m*.17,.12,.01],.092,.088),g,.012,"D"),n(se(m*.178,.08,.065,.122,.085,.182),g,.02,"B")}let r=[(m,x,g)=>x>.3&&Math.abs(m)<.36?.034-Math.abs(x-.56):-1,(m,x,g)=>Math.max(.3-x,x>.7?.05-Math.abs(x-.78):-1),(m,x,g)=>.026-Math.abs(m)*(g>0?1:9),(m,x,g)=>.022-Math.abs((x+.02)%.125-.0625),()=>-1][i],a=(m,x,g)=>{let p={A:1e9,B:1e9,C:1e9,D:1e9};for(let _ of t)p[_.ad]=Math.min(p[_.ad],_.f(m,x,g));let T=_=>Math.min(...Object.keys(p).filter(E=>E!==_).map(E=>p[E]))-p[_],M=T("B"),y=T("C");if(T("A")>0&&(M=Math.max(M,Math.min(r(m,x,g),T("A")))),i===4){let _=.038-Math.abs(Math.abs(m)-.165),E=Math.min(.175-Math.abs(m),.7-x);T("A")>0&&x>.3&&(y=Math.max(y,Math.min(g>0?Math.max(E,_):x<.5?.5-x:_,T("A"))))}return s&&(y=-1),[M,y,T("D"),-1]},[o,l,c]=kg,[h,u,d]=Ug,f={kutu:[-.64,.7,-.24,.64,1.74,.6],parca:[{f:se(o,l,c,h,u,d),k:.01,kemik:e.bas},{f:se(0,1.155,.497,.044,.036,.042),k:.05,kemik:e.bas},...[1,-1].map(m=>({f:se(m*.27,1.06,.285,.155,.13,.155),k:.1,kemik:m>0?e.yanak:e.bas})),...[1,-1].map(m=>({f:se(m*.505,1.17,.01,.07,.098,.066),k:.03,kemik:e.bas}))],bol:()=>[-1,-1,1,-1],yuz:(m,x,g)=>g>.05?[(m-o)/.475/2,(x-l)/.415/2]:[-1,-1],at:(m,x,g)=>g<-.1};return[[{kutu:[-.72,-.06,-.56,.72,1.02,.56],parca:t,bol:a},.066,.15],[f,.085,.24],[Fg(i),.072,.16]]}function Fg(i){let t=Qt,e=[],n=(c,h=.05,u=t.bas,d="E")=>e.push({f:c,k:h,kemik:u,ad:d});n(se(0,1.285,-.045,.545,i===1?.525:.485,.515),.02),e.push({f:kn(se(0,0,0,.435,.47,.42),[0,1.085,.43],[-.06,0,0]),k:.05,oy:!0});let s=(c,h,u,d,f,m,x=.16,g=.05)=>n(tn([c,h,u],[c+d,h+f,u+m],x,.018),g),r=(c,h,u,d,f,m,x)=>n(kn(se(0,0,0,d,f,m),[c,h,u],[.35,0,x]),.035);if(i===0&&(s(0,1.62,.12,.02,.36,.16,.19),s(.24,1.58,.08,.2,.33,.08,.18),s(-.24,1.58,.08,-.22,.31,.1,.18),s(.12,1.62,-.18,.1,.36,-.12,.18),s(-.14,1.62,-.18,-.12,.34,-.14,.18),s(.42,1.4,-.05,.28,.14,-.02,.15),s(-.42,1.4,-.05,-.28,.14,-.02,.15),s(.2,1.38,-.42,.14,.14,-.24,.16),s(-.2,1.38,-.42,-.14,.14,-.24,.16),s(.14,1.58,.34,.1,-.02,.2,.12),s(-.16,1.58,.34,-.1,-.03,.19,.12)),i===1){r(-.2,1.52,.34,.25,.1,.12,.3),r(.18,1.53,.34,.27,.1,.12,-.26);for(let c of[1,-1]){let h=[[c*.56,1.34,-.1],[c*.8,1.22,-.12],[c*.88,.98,-.08],[c*.8,.74,-.02]];n(al(h,[.09,.185,.165,.04]),.02,{z:c>0?[t.bas,t.kuL,t.kuL2]:[t.bas,t.kuR,t.kuR2],nok:h}),n(se(c*.605,1.335,-.1,.08,.135,.135),.008,c>0?t.kuL:t.kuR,"A")}}if(i===2)for(let[c,h,u,d]of[[0,1.72,.02,.24],[.27,1.66,.06,.22],[-.27,1.66,.06,.22],[.14,1.62,.29,.19],[-.15,1.62,.29,.19],[.46,1.46,0,.2],[-.46,1.46,0,.2],[.16,1.7,-.25,.23],[-.16,1.7,-.25,.23],[.4,1.48,-.28,.21],[-.4,1.48,-.28,.21],[0,1.45,-.48,.23],[.3,1.22,-.4,.2],[-.3,1.22,-.4,.2],[.5,1.22,-.16,.15],[-.5,1.22,-.16,.15]])n(se(c,h,u,d,d*.95,d),.035);if(i===3&&(s(0,1.6,.28,0,.32,.26,.17,.06),s(0,1.66,.04,.01,.5,.1,.19,.06),s(0,1.62,-.22,0,.44,-.14,.19,.06),s(0,1.44,-.44,0,.24,-.32,.17,.06),s(0,1.2,-.5,0,.02,-.28,.14,.06),s(.36,1.46,.2,.2,.14,.12,.12),s(-.36,1.46,.2,-.2,.14,.12,.12),s(.45,1.3,-.1,.22,.04,-.08,.13),s(-.45,1.3,-.1,-.22,.04,-.08,.13)),i===4){r(-.12,1.55,.36,.3,.1,.12,.34),r(.27,1.51,.32,.17,.09,.11,-.55);for(let c of[1,-1])n(se(c*.4,1.86,-.06,.225,.215,.22),.012,c>0?t.kuL:t.kuR),n(kn(se(0,0,0,.185,.075,.185),[c*.325,1.69,-.05],[0,0,c*-.42]),.01,c>0?t.kuL:t.kuR,"A")}let a=e.filter(c=>!c.oy),o=i===2?(c,h,u)=>.088-Math.abs(h-1.45-(u+.05)*-.12):null;return{kutu:i===1?[-1.12,.6,-.66,1.12,1.9,.6]:[-.88,.78,-.96,.88,2.3,.72],parca:e,bol:(c,h,u)=>{let d=1e9,f=1e9;for(let x of a){let g=x.f(c,h,u);x.ad==="A"?d=Math.min(d,g):f=Math.min(f,g)}let m=d>1e8?1:d-f;return o&&(m=Math.min(m,-o(c,h,u))),[-1,-1,-1,m]}}}var zg=[0,1.8,.045,.425,.41,.405];function Og(){let i=[],t=Qt,e=(C,v,S=.06,I={})=>{let z={f:C,kemik:v,k:S,...I};return i.push(z),z};e((C,v,S)=>{let I=Math.max(0,Math.min(1,(1.44-v)/1.08)),z=.235+.275*Math.pow(I,1.25),H=(Math.hypot(C,S*1.14)-z)*.93,D=Math.max(H+.045,.36-v+.045,v-1.46+.045);return Math.min(D,0)+Math.hypot(Math.max(H+.045,0),Math.max(Math.max(.36-v,v-1.46)+.045,0))-.045},t.govde,.06),e(se(0,1.36,0,.335,.165,.235),t.govde,.12),i.push({f:kn(tn([0,0,0],[0,.62,0],.16,.005),[0,.22,.52],[.1,0,0],[.8,1,1.4]),k:.03,oy:!0});let s=e(se(0,1.4,.05,.185,.2,.17),t.govde,.03),r=e(tn([0,1.45,.01],[0,1.62,.01],.115,.11),t.bas,.04),a=[],o=[],l=[];for(let C of[1,-1]){let v=[[C*.27,1.37,0],[C*.555,1.13,.03],[C*.67,.885,.15]];e(al(v,[.115,.112,.128]),{z:C>0?[t.koL,t.onL]:[t.koR,t.onR],nok:v},.035,{gec:.018}),a.push(e(se(C*.705,.8,.2,.098,.1,.102),C>0?t.onL:t.onR,.015)),o.push(e(tn([C*.165,.52,0],[C*.17,.2,.01],.135,.13),C>0?t.baL:t.baR,.03)),l.push(e(se(C*.175,.095,.07,.135,.1,.205),C>0?t.baL:t.baR,.015))}let c=e(tn([-.74,.725,.24],[-.8,.6,.3],.056,.062),t.onR,.008),h=e(tn([-.812,.57,.315],[-.84,.51,.345],.092,.108),t.onR,.01),u=i.filter(C=>!C.oy),d=(C,v,S)=>{let I=u.map(U=>U.f(C,v,S)),z=U=>{let W=1e9;return u.forEach((k,Q)=>{U.includes(k)||(W=Math.min(W,I[Q]))}),W},H=U=>z(U)-Math.min(...U.map(W=>I[u.indexOf(W)])),D=S>.02&&v>.3&&v<1.62?Math.min(.24,.03+.2*Math.max(0,(v-.98)/.5)+.05*Math.max(0,(.75-v)/.4))-Math.abs(C):-1,V=H([...a,...l,c,h])<0&&Math.abs(C)<.3?D:-1;return[Math.max(H([...o,s]),V),Math.max(H([...l,c,h])),H([...a,r]),-1]},[f,m,x,g,p,T]=zg,M=se(f,m,x,g,p,T),y={kutu:[-.56,1.3,-.2,.56,2.28,.58],parca:[{f:M,k:.01,kemik:t.bas},{f:se(0,1.755,.455,.043,.036,.042),k:.05,kemik:t.bas},...[1,-1].map(C=>({f:se(C*.425,1.77,0,.06,.085,.06),k:.03,kemik:t.bas}))],bol:()=>[-1,-1,1,-1],yuz:(C,v,S)=>S>.02?[(C-f)/g/2,(v-m)/p/2]:[-1,-1],at:(C,v,S)=>S<-.06},_=se(0,1.865,-.055,.465,.435,.445),E=kn(se(0,0,0,.4,.44,.4),[0,1.7,.4],[-.12,0,0]),A={kutu:[-.56,1.4,-.62,.56,2.75,.56],parca:[{f:_,k:.02,kemik:t.bas},{f:E,k:.05,oy:!0},{f:se(.03,2.42,-.14,.215,.19,.21),k:.03,kemik:t.kuL},{f:se(-.09,2.5,-.09,.13,.12,.13),k:.04,kemik:t.kuL},{f:kn(tn([0,0,0],[0,.17,0],.05,.012),[.14,2.55,-.12],[0,0,-.7]),k:.03,kemik:t.kuL},{f:kn(se(0,0,0,.25,.085,.1),[-.16,2.1,.3],[.5,0,.5]),k:.04,kemik:t.bas},{f:kn(se(0,0,0,.2,.08,.1),[.2,2.09,.28],[.5,0,-.62]),k:.04,kemik:t.bas},{f:kn(tn([0,0,0],[0,-.26,.02],.045,.012),[.405,1.92,.2],[0,0,.12]),k:.04,kemik:t.bas}],bol:null};return A.bol=(C,v,S)=>[-1,Math.hypot(C,S+.12)<.26?.04-Math.abs(v-2.3-(S+.12)*.25):-1,-1,1],[[{kutu:[-1.02,-.15,-.62,.86,1.75,.56],parca:i,bol:d},.072,.15],[y,.085,.24],[A,.073,.17]]}var Pu={cocuk:[[0,0,0],[0,.34,0],[0,.9,0],[.3,1.6,-.02],[.36,1.95,-.04],[-.3,1.6,-.02],[-.36,1.95,-.04],[0,.34,-.26],[0,.4,-.6],[0,.75,-.85],[.25,.7,.02],[-.25,.7,.02],[.4,.55,.05],[-.4,.55,.05],[.165,.28,0],[-.165,.28,0],[.27,1.07,.3]],doktor:[[0,0,0],[0,.55,0],[0,1.52,0],[.02,2.28,-.12],[.02,2.45,-.12],[-.3,2,0],[-.3,2.1,0],[0,.5,-.3],[0,.5,-.4],[0,.5,-.5],[.27,1.37,0],[-.27,1.37,0],[.555,1.13,.03],[-.555,1.13,.03],[.165,.5,0],[-.165,.5,0],[.2,1.7,.3]]},Bg=i=>{let t=(i===5?Pu.doktor:Pu.cocuk).map(e=>e.slice());return i===1&&(t[3]=[.6,1.34,-.1],t[4]=[.86,1.05,-.1],t[5]=[-.6,1.34,-.1],t[6]=[-.86,1.05,-.1]),i===4&&(t[3]=[.32,1.66,-.05],t[5]=[-.32,1.66,-.05]),t},Eo={},Lu=[["position",Float32Array,3,0],["normal",Int8Array,4,1],["skinIndex",Uint8Array,4,0],["skinWeight",Uint8Array,4,1],["bolge",Int8Array,4,1],["yuz",Int16Array,2,1]],Du=(i,t,e,n)=>{let s=new qe;return Lu.forEach(([r,,a,o],l)=>s.setAttribute(r,new le(i[l],a,!!o))),s.setIndex(new le(t,1)),s.setDrawRange(0,e),s.userData={ince:e,kaba:n-e},s.boundingSphere=new gn(new N(0,1.2,0),2.2),s.boundingBox=new We(new N(-1.5,-.5,-1.5),new N(1.5,3,1.5)),s};function ku(i){let t=0;for(let e=0;e<6;e++){let[n,s,r]=new Uint32Array(i,t,3);t+=12;let a=(l,c)=>{let h=new l(i,t,c);return t+=h.byteLength+(-h.byteLength&3),h},o=Lu.map(([l,c,h])=>l==="position"?Float32Array.from(a(Int16Array,n*3),u=>u/8e3):a(c,n*h));Eo[e+":1"]=Du(o,a(Uint16Array,s),r,s)}}function Vg(i,t=1){let e=i+":"+t;if(Eo[e])return Eo[e];let n=i===5?Og():Ng(i),s=[],r=(M,y)=>M.hazir?M:Iu(M,y);for(let[M,y]of n)s.push(r(M,y*t));let a=s.length;for(let[M,,y]of n)s.push(r(M,y));let o=0,l=0,c=0;s.forEach((M,y)=>{o+=M.P.length/3,l+=M.I.length,y<a&&(c=l)});let h=new Float32Array(o*3),u=new Int8Array(o*4),d=new Uint8Array(o*4),f=new Uint8Array(o*4),m=new Int8Array(o*4),x=new Int16Array(o*2),g=o>65535?new Uint32Array(l):new Uint16Array(l),p=0,T=0;for(let M of s){let y=M.P.length/3;h.set(M.P,p*3),d.set(M.S,p*4),f.set(M.W,p*4);for(let _=0;_<y;_++){for(let E=0;E<3;E++)u[(p+_)*4+E]=Math.round(M.N[_*3+E]*127);for(let E=0;E<4;E++)m[(p+_)*4+E]=Math.max(-127,Math.min(127,Math.round(M.C[_*4+E]/.25*127)));for(let E=0;E<2;E++)x[(p+_)*2+E]=Math.max(-32767,Math.min(32767,Math.round(M.Y[_*2+E]*32767)))}for(let _ of M.I)g[T++]=_+p;p+=y}return Eo[e]=Du([h,u,d,f,m,x],g,c,l)}var Uu=[-.3,-.66,.33],Hg=new N,Ao=class{constructor(t,e,n=1){this.ch=t;let s=Vg(t,n),r=Bg(t);this.grup=new Tn,this.kemik=r.map(()=>new gs),this.yer=r,this.kemik.forEach((a,o)=>{let l=Lg[o];a.position.set(...r[o]),l>=0&&(a.position.sub(Hg.set(...r[l])),this.kemik[l].add(a)),a.userData.p0=a.position.clone()}),this.malz=vu(Dg[t],e),this.ag=new tr(s,this.malz),this.ag.frustumCulled=!1,this.ag.castShadow=this.ag.receiveShadow=!0,this.grup.add(this.kemik[0],this.ag),this.grup.updateMatrixWorld(!0),this.ag.bind(new er(this.kemik),new Ft),this.ag.onBeforeShadow=()=>s.setDrawRange(s.userData.ince,s.userData.kaba),this.ag.onAfterShadow=()=>s.setDrawRange(0,s.userData.ince)}};var ve={acik:0,kirp:1,mutlu:2,saskin:3,kizgin:4,sersem:5,sikik:6,yorgun:7,cin:8,korku:9,uyku:10,aglak:11,dAcik:12,dKizgin:13,dSaskin:14,dMutlu:15,dKirp:16,wink:17,dSersem:18,dSikik:19},Pe={gulum:0,sirit:1,o:2,duz:3,feryat:4,dis:5,yan:6,uyku:7,siskin:8,dil:9,dalga:10,bagir:11,uzgun:12,esne:13,konus:14,kahkaha:15},ee="#1b1130",Gg="#3a2230",Mr=Math.PI*2,Nu=(i,t)=>t.set(i%4/4,1-((i>>2)+1)/8,1/4,1/8),Fu=(i,t)=>t.set(i%8/8,1-.75-((i>>3)+1)/8,1/8,1/8);function zu(i=1){let t=document.createElement("canvas");t.width=t.height=1024*i;let e=t.getContext("2d");e.lineCap=e.lineJoin="round";let n=(_,E,A,C,v,S=0)=>{e.fillStyle=v,e.beginPath(),e.ellipse(_,E,A,C,S,0,Mr),e.fill()},s=(_,E,...A)=>{e.strokeStyle=E,e.lineWidth=_,e.beginPath(),e.moveTo(A[0],A[1]),A.length===6?e.quadraticCurveTo(A[2],A[3],A[4],A[5]):e.lineTo(A[2],A[3]),e.stroke()},r=(_,E)=>{e.save(),e.setTransform(i,0,0,i,_%4*256*i,(_>>2)*128*i),e.beginPath(),e.rect(2,2,252,124),e.clip(),e.translate(128,66),E(),e.restore()},a=(_,E)=>{e.save(),e.setTransform(i,0,0,i,_%8*128*i,(768+(_>>3)*128)*i),e.beginPath(),e.rect(2,2,124,124),e.clip(),e.translate(64,60),E(),e.restore()},o=57,l=_=>{for(let E of[-1,1])e.save(),e.translate(E*o,0),_(E),e.restore()},c=(_=21,E=30,A=1)=>{n(0,0,_,E,ee);let C=e.createRadialGradient(0,E*.55,1,0,E*.55,_*1.1);C.addColorStop(0,"#8a5a78"),C.addColorStop(1,"#8a5a7800"),e.save(),e.beginPath(),e.ellipse(0,0,_-2,E-2,0,0,Mr),e.clip(),e.fillStyle=C,e.fillRect(-_,0,2*_,E),e.restore(),n(-_*.26,-E*.38,_*.4,E*.32,"#fff",-.3),n(_*.34,E*.36,_*.17,E*.13,"#ffffffcc")},h=(_,E,A,C=0)=>{n(0,0,_,E,ee),n(0,0,_-4,E-4,"#fff"),n(0,C,A,A*1.15,ee),n(-A*.3,C-A*.4,A*.34,A*.34,"#fff")},u=(_,E,A,C,v,S=8,I=Gg)=>s(S,I,_*E,A,_*(E+C)/2,(A+v)/2-3,_*C,v),d=(_,E,A,C="#0000")=>{e.globalCompositeOperation="destination-out",e.beginPath(),e.moveTo(-40,-60),e.lineTo(40,-60),e.lineTo(40,_>0?A:E),e.lineTo(-40,_>0?E:A),e.fill(),e.globalCompositeOperation="source-over"},f=(_,E,A,C=7)=>s(C,ee,-24,_>0?E:A,24,_>0?A:E),m=(_,E=34)=>s(5,"#8b5b7a88",-17,E,0,E+11,18,E-1);r(ve.acik,()=>l(_=>{c(),u(_,-8,-44,16,-42,7,"#3a223099")})),r(ve.kirp,()=>l(()=>s(9,ee,-21,2,0,15,21,2))),r(ve.mutlu,()=>l(_=>{s(10,ee,-22,11,0,-26,22,11)})),r(ve.saskin,()=>l(_=>{h(28,35,13),u(_,-10,-50,18,-46,7)})),r(ve.kizgin,()=>l(_=>{c(23,29),d(-_,-4,-22),s(11,ee,-_*26,-2,_*26,-24)})),r(ve.sersem,()=>l(()=>{e.strokeStyle=ee,e.lineWidth=6.5,e.beginPath();for(let _=0;_<15;_+=.2){let E=2+_*1.75;e.lineTo(Math.cos(_)*E,Math.sin(_)*E*1.05)}e.stroke()})),r(ve.sikik,()=>l(_=>{s(10,ee,-_*20,-15,_*17,0),s(10,ee,_*17,0,-_*20,15)})),r(ve.yorgun,()=>l(_=>{c(22,28),d(_,-3,1),f(_,-3,1,9),m(_,33)})),r(ve.cin,()=>l(_=>{c(23,28),_>0?(d(_,-8,-15),f(_,-8,-15,9),u(1,-18,-34,24,-46,9)):(d(_,-3,-13),f(_,-3,-13,9),u(1,-24,-24,20,-17,9))})),r(ve.korku,()=>l(_=>{h(29,36,8.5,2),u(_,-20,-58,20,-42,8)})),r(ve.uyku,()=>l(()=>{s(10,ee,-22,4,0,21,22,4),s(6,ee,20,6,27,11)})),r(ve.aglak,()=>l(_=>{s(10,ee,-23,-2,0,16,23,-2),u(_,-20,-40,18,-26,9),n(-_*2,20,8,9,"#bfeaff")})),r(ve.wink,()=>l(_=>{_<0?c():s(10,ee,-22,10,0,-22,22,10)})),r(ve.dAcik,()=>l(_=>{c(22,30),d(_,-23,-13),f(_,-23,-13,7),m(_,35),u(_,-17,-51,19,-43,8,"#4a2a22")})),r(ve.dKirp,()=>l(_=>{s(9,ee,-21,2,0,13,21,2),m(_,28),u(_,-17,-45,19,-38,8,"#4a2a22")})),r(ve.dKizgin,()=>l(_=>{n(0,0,27,27,"#fff"),e.lineWidth=6,e.strokeStyle=ee,e.stroke(),n(-_*3,3,9,10,"#a3101c"),d(-_,1,-20),s(15,"#3a1512",-_*30,3,_*28,-30)})),r(ve.dSaskin,()=>l(_=>{h(27,33,11),m(_,40),u(_,-14,-52,18,-48,8,"#4a2a22")})),r(ve.dMutlu,()=>l(_=>{s(10,ee,-21,9,0,-21,21,9),m(_,25),u(_,-18,-36,18,-34,8,"#4a2a22")})),r(ve.dSersem,()=>l(_=>{s(9,ee,-16,-16,16,16),s(9,ee,16,-16,-16,16),m(_,32)})),r(ve.dSikik,()=>l(_=>{s(10,ee,-_*20,-13,_*17,0),s(10,ee,_*17,0,-_*20,13),m(_,30),u(_,-20,-26,18,-36,9,"#4a2a22")}));let x="#ff7f8e",g="#5a1230",p=(_,E,A,C)=>{e.fillStyle="#fff",e.beginPath(),e.roundRect?e.roundRect(_,E,A,C,3):e.rect(_,E,A,C),e.fill()},T=(_,E)=>{e.save(),e.fillStyle=g,e.beginPath(),_(),e.closePath(),e.fill(),e.clip(),E&&E(),e.restore()},M=(_,E,A=0)=>()=>{e.moveTo(-_,-A),e.quadraticCurveTo(0,-A-5,_,-A),e.bezierCurveTo(_*.95,E,-_*.95,E,-_,-A)};a(Pe.gulum,()=>s(7,ee,-17,-6,0,12,17,-6)),a(Pe.sirit,()=>T(M(27,36,8),()=>{p(-24,-16,48,14),n(0,26,17,12,x)})),a(Pe.o,()=>T(()=>e.ellipse(0,0,11,14,0,0,Mr),()=>n(0,12,8,6,x))),a(Pe.duz,()=>s(7,ee,-13,0,13,1)),a(Pe.feryat,()=>T(()=>{e.moveTo(-34,24),e.bezierCurveTo(-40,-34,40,-34,34,24),e.quadraticCurveTo(0,38,-34,24)},()=>{n(0,27,24,15,x),p(-17,-26,34,11)})),a(Pe.dis,()=>{e.fillStyle="#fff",e.strokeStyle=ee,e.lineWidth=6,e.beginPath(),e.moveTo(-26,-8),e.quadraticCurveTo(0,-16,26,-8),e.quadraticCurveTo(30,12,22,13),e.quadraticCurveTo(0,6,-22,13),e.quadraticCurveTo(-30,12,-26,-8),e.fill(),e.stroke(),s(4,ee,-24,1,0,-4,24,1);for(let _ of[-11,1,13])s(3.5,ee,_,-11,_,9)}),a(Pe.yan,()=>{s(8,ee,-16,4,6,11,20,-9),s(6,ee,16,-13,25,-7)}),a(Pe.uyku,()=>{T(()=>e.ellipse(2,0,8,9,0,0,Mr))}),a(Pe.siskin,()=>{s(7,ee,-7,2,0,-5,7,2),s(5,"#c2574f",-15,-7,-19,1,-15,9),s(5,"#c2574f",15,-7,19,1,15,9)}),a(Pe.dil,()=>{T(M(19,24,6),()=>0),n(3,17,11,15,x),s(3.5,"#d9566a",3,8,3,20)}),a(Pe.dalga,()=>{e.strokeStyle=ee,e.lineWidth=7,e.beginPath();for(let _=-22;_<=22;_+=2)e.lineTo(_,Math.sin(_*.42)*5);e.stroke()}),a(Pe.bagir,()=>T(()=>{e.moveTo(-36,-18),e.quadraticCurveTo(0,-36,36,-18),e.bezierCurveTo(44,44,-44,44,-36,-18)},()=>{p(-31,-28,62,15),n(0,30,23,15,x)})),a(Pe.uzgun,()=>s(7,ee,-15,7,0,-9,15,7)),a(Pe.esne,()=>T(()=>e.ellipse(0,3,18,24,0,0,Mr),()=>n(0,22,14,11,x))),a(Pe.konus,()=>T(M(17,21,3),()=>n(0,15,11,8,x))),a(Pe.kahkaha,()=>T(M(33,46,13),()=>{p(-29,-20,58,15),n(0,31,21,15,x)}));let y=new nr(t);return y.premultiplyAlpha=!0,y.anisotropy=4,y.generateMipmaps=!0,y.minFilter=Ln,y}var{sin:ht,cos:gi,abs:xi,max:Zi,min:Ps,PI:Ou,hypot:_i}=Math,Bu=new ze,Wg=new N,Vu=["y","gy","ex","ez","ew","sq","bx","by","bz","kLx","kLz","kRx","kRz","oLx","oRx","oLz","oRz","lL","lR","lLz","lRz","kul","kuA","kuy","rX","rZ","rY","bakX","bakY","al","kiz","yan","olc","egim","dx","dz"],Ro=()=>{let i={};for(let t of Vu)i[t]=0;return i.sq=i.olc=i.egim=1,i.al=.8,i},Co=class{constructor(t,e){this.kar=t,this.no=e,this.p=Ro(),this.h=Ro(),this.x=this.z=null,this.vx=this.vz=this.ax=this.az=0,this.hiz=0,this.faz=e*1.3,this.yon=0,this.kos=0,this.kirp=1+e*.7,this.atis=0,this.eskiAt=0,this.yatak=0,this.goz="",this.agiz="",this.yuk=0,this.yL={a:0,v:0,b:0,w:0},this.yR={a:0,v:0,b:0,w:0},this.yK={a:0,v:0,b:0,w:0},this.t0={}}yuz(t,e){let n=this.kar.malz.uniforms;t!==this.goz&&(this.goz=t,Nu(ve[t],n.uGoz.value)),e!==this.agiz&&(this.agiz=e,Fu(Pe[e],n.uAgiz.value))}sure(t,e,n){return this.t0[t]=e?(this.t0[t]??0)+n:0,this.t0[t]}hareket(t,e){(this.x==null||_i(t.x-this.x,t.y-this.z)>90)&&(this.x=t.x,this.z=t.y,this.vx=this.vz=0);let n=Zi(e,.004),s=(t.x-this.x)/n,r=(t.y-this.z)/n,a=this.vx,o=this.vz;this.vx=De(this.vx,s,16,e),this.vz=De(this.vz,r,16,e),this.ax=De(this.ax,(this.vx-a)/n,12,e),this.az=De(this.az,(this.vz-o)/n,12,e),this.x=t.x,this.z=t.y,this.hiz=_i(this.vx,this.vz)}don(t,e,n=14){let s=Cs(this.yon,t);this.yon+=s*(1-Math.exp(-n*e)),this.dH=s}cocuk(t,e,n,s,r){let a=this.h=Ro(),o=e.doc||{x:-999,y:-999,fx:0,fy:1},l=this.no,c=fu[t.i],h=_i(o.x-t.x,o.y-t.y),u=o.pick&&o.pick.k===t?1:o.ch&&o.ch.k===t?2:0,d=t.calm>0&&!(t.zip>0)&&_i(t.x-c.x,t.y-c.y)<14;this.hareket(t,s);let f="acik",m="gulum",x=1,g=18,p=this.hiz;(t.throwCd||0)>this.eskiAt+.4&&(this.atis=.32),this.eskiAt=t.throwCd||0,this.atis=Zi(0,this.atis-s),this.kirp-=s,this.kirp<-.12&&(this.kirp=1.6+(n*37+l*13)%3);let T=Math.atan2(t.fx||0,t.fy??1);this.yatak=De(this.yatak,d?1:0,d?7:16,s),this.yatak<.004&&(this.yatak=0);let M=Ps(1,p/150);this.faz+=p*s*(.098-.02*M),a.kul=-.1-M*.3,a.kuy=.12*ht(n*2.4+l);let y=o.rage>0&&h<420||h<130&&!u&&!(t.calm>0);if(a.sq=1+.018*ht(n*2.6+l*2),a.kLz=.12+.05*ht(n*2.6+l),a.kRz=-.12-.05*ht(n*2.6+l),p<20&&(a.bz=.07*ht(n*1.3+l*2.1),a.by=.22*ht(n*.7+l*1.7)),h<280&&!u){let v=Cs(this.yon,Math.atan2(o.x-t.x,o.y-t.y));a.by=ie(v,-.85,.85)*.8,a.bakX=ie(v,-1,1)*.1}p>60&&(m="sirit"),y&&(f=o.rage>0?"korku":"saskin",m=o.rage>0?"dalga":p>60?"kahkaha":"o",p<40&&(a.kLx=-.6,a.kRx=-.6,a.ez=ht(n*38)*.03));let _=T,E=14;if(t.actT>0&&p<60){let v=n*15;a.kLx=-1.35+ht(v)*.5,a.kRx=-1.35-ht(v)*.5,a.kLz=-.25,a.kRz=.25,a.ex=.22+.06*ht(v*2),a.y=xi(ht(v*.5))*.05,a.bz=ht(v*.5)*.12,f="cin",m="yan",a.kul=.15,a.kuy=.5*ht(n*9),x=0}if(this.atis>0){let v=1-this.atis/.32;a.kRx=Ke(-3,.5,$n(.05,.5,v)),a.kRz=-.3,a.ew=Ke(.55,-.45,$n(.05,.5,v)),a.ex=Ke(-.15,.3,v),f="cin",m="sirit",g=40}if(t.dashT>0&&(a.ex=.62,a.bx=-.42,a.kLx=1.15,a.kRx=1.15,a.kLz=.55,a.kRz=-.55,a.kul=-.95,f="kizgin",m="sirit",g=30),t.hizT>0&&p>60&&!(t.dashT>0)&&(a.ex=.34,a.bx=-.18,a.kul=-.75,a.kLx=.6,a.kRx=.6,m="kahkaha"),t.tired>0&&!(t.dashT>0)){let v=n*9;a.ex=.42+.05*ht(v),a.bx=-.1+.08*ht(v),a.sq=1+.035*ht(v),a.kLx=-.5,a.kRx=-.5,a.kul=-.45,a.kuy=-.3,f="yorgun",m="dil",a.al=1.1}t.med===2&&(a.yan=1,f="cin",m="siskin",a.bz=.06*ht(n*6),a.kRx=-2,a.kRz=.55);let A=t.cry>0&&!u;if(A){let v=n*11;a.bx=-.42+.06*ht(v),a.kLx=-1.9,a.kRx=-1.9,a.kLz=-.25+.12*ht(v),a.kRz=.25-.12*ht(v),a.sq=1+.03*ht(v),a.kul=-.75,f="aglak",m="feryat",a.by*=.3,a.al=1.25,p<40&&(a.y=-.1,a.lL=-1.25,a.lR=-1.25,a.lLz=.28,a.lRz=-.28)}let C=this.sure("dod",t.dodgeT>0,s);if(t.dodgeT>0&&(a.y=ht(Ps(1,C/(C+t.dodgeT))*Ou)*(t.ustu?1.15:.75),a.kLz=1.5,a.kRz=-1.5,a.lLz=.8,a.lRz=-.8,a.lL=-.6,a.lR=-.6,a.sq=1.12,f="mutlu",m="kahkaha",g=40,x=0),t.stun>0&&!(t.slipT>0)&&!u&&!(t.calm>0)){let v=n*6;a.ez=ht(v)*.16,a.ex=gi(v)*.1,a.bx=gi(v+.6)*.2,a.bz=ht(v+.6)*.25,a.kLz=.5,a.kRz=-.5,a.kul=-.6,f="sersem",m="dalga",x=0}if(t.slipT>0&&(a.rX=-1.15,a.y=.22+.04*ht(n*30),a.kLz=1.6+ht(n*26)*.5,a.kRz=-1.6+ht(n*26)*.5,a.lL=-1+ht(n*24)*.4,a.lR=-1-ht(n*24)*.4,a.bx=.55,f="saskin",m="feryat",g=26,x=0,a.kul=-.7),u){let v=u===1?1:.15,S=n*(13+10*(t.wrig||0)),I=1+(t.wrig||0)*.8,z=o.fx||0,H=o.fy??1,D=_i(z,H)||1;a.y=.5+.05*ht(S*.5)*v;{let V=z/D,U=H/D;xi(V)<.75&&(V=(V<0?-1:1)*.75,U=(U<0?-1:1)*.66),a.dx=o.x+V*41-t.x,a.dz=o.y+U*26+4-t.y}_=ie(Math.atan2(-z,-H)*.35,-.75,.75),E=9,a.lL=ht(S)*.9*v*I,a.lR=-ht(S)*.9*v*I,a.lLz=.15,a.lRz=-.15,a.kLz=.9+ht(S+1)*.7*v,a.kRz=-.9-ht(S+2)*.7*v,a.kLx=-.6*v,a.kRx=-.6*v,a.ez=ht(S*.5)*.2*v*I,a.bz=-ht(S*.5)*.15*v,a.kul=-.2,f=u===1?"sikik":"acik",m=u===1?t.wrig>.5?"dis":"feryat":"o",u===2&&o.ch.t>o.ch.dur*.4&&(f="mutlu",m="gulum"),x=0,a.by=0}if(t.hid>0&&(a.y=(r?-.96:-.72)+.03*ht(n*1.7)+(ht(n*.9+l)>.93?.18:0),a.olc=.86,a.kul=.1+.12*Zi(0,ht(n*7))*(ht(n*1.1)>.6?1:0),a.by=.55*ht(n*1.1),a.bakX=.1*ht(n*1.1),f="acik",m="duz",_=0,x=0,a.kLz=a.kRz=0,g=14,a.egim=1.5),t.calm>0){let v=Te[t.i],S=v.x+v.w/2,I=v.y+86,z=this.yatak,H=$n(0,1,z);f=z>.5||t.zip>0?"uyku":"yorgun",m=z>.6?"uyku":"esne",a.kul=-.2,z>0&&(x=0,g=30,a.dx=(S-t.x)*H,a.dz=(I-t.y)*H,a.rX=-1.4*H,a.y=.6*H+ht(Ou*H)*.9,_=0,a.bx=.1,a.bz=.16*(l%2?1:-1),a.kLz=.1,a.kRz=-.1,a.sq=1,a.egim=0,a.by=0,a.al=.9,t.kork&&(f="korku",m="dalga",a.bz+=ht(n*36)*.03),H>.8&&t.calm<.9&&(f="yorgun",a.bz+=ht(n*30)*.04))}f==="acik"&&this.kirp<0&&(f="kirp"),this.don(_,s,E),this.uygula(a,s,g,M*x,n),this.yuz(f,m),this.agliyor=A,this.yerde=!(u||t.hid>0||this.yatak>.3)}doktor(t,e,n,s){let r=this.h=Ro();this.hareket(t,s);let a=this.hiz,o=Ps(1,a/190);this.faz+=a*s*.068;let l="dAcik",c="gulum",h=1,u=18,d=n*2.1;this.kirp-=s,this.kirp<-.14&&(this.kirp=2+n*31%2.5),r.al=.7,r.sq=1+.012*ht(d),r.kRx=-.62,r.kRz=.22,r.oRx=-.72,r.kLz=.06,r.oLx=-.25,a<20&&(r.bz=.05*ht(n*.9),r.ex=.05,r.bx=.02+.04*ht(n*.8));let f=Math.atan2(t.fx||0,t.fy??1),m=null,x=330;(t.pick?t.pick.k:t.ch?t.ch.k:null)&&(f=((t.fx||0)<0?-1:1)*1.15);for(let p of e.kids||[])if(!(p.calm>0)&&!(p.hid>0)&&!p.gizli){let T=_i(p.x-t.x,p.y-t.y);T<x&&(x=T,m=p)}if(m&&!t.pick&&!t.ch){let p=Cs(this.yon,Math.atan2(m.x-t.x,m.y-t.y));r.by=ie(p,-.75,.75)*.8,r.bakX=ie(p,-1,1)*.08,x<150&&a>60&&(c="dis")}if(t.tea>0&&(l="dMutlu",c="gulum",r.sq+=.02*ht(n*12)),t.slow>0&&!(t.rage>0)&&(r.bx=.3,r.ex=.16,l="dKirp",c="dalga",r.al=1.4,r.kLx=-.2),t.nerve>60&&!(t.rage>0)){let p=ie((t.nerve-60)/40);r.kiz=p*.75,c="dis",r.ez=ht(n*26)*.025*p,r.kul=.25*ht(n*24)*p,r.sq+=.03*p,t.nerve>85&&(l="dSikik",r.bz=ht(n*31)*.04,r.kLx=-.45,r.kLz=.35,r.oLx=-1)}if(t.actT>0){let p=n*13;r.kLx=-1.25+.3*ht(p),r.oLx=-.6,r.kRx=-1.25-.3*ht(p),r.ex=.24,r.bx=.12,h=0,e.phone&&e.phone.ring>0&&_i(t.x-As.x,t.y-As.y)<70&&(r.kLx=-2.2,r.kLz=-.5,r.oLx=-1.2,r.bz=-.22,r.ex=.02,c="konus")}{let p=_i(t.hx||0,t.hy||0),T=p>.3&&a>60?Cs(Math.atan2(t.hx,t.hy),Math.atan2(t.fx||0,t.fy??1)):0;this.savrul=xi(T),xi(T)>.15&&(r.ez+=ie(T,-1.2,1.2)*.32,r.ex-=Ps(1,xi(T))*.14,r.kLz+=Ps(1,xi(T))*.9,r.bz-=ie(T,-1,1)*.18)}if(t.tray&&(r.kLx=-1.2,r.kLz=.1,r.oLx=-.42,r.oLz=0),t.pick||t.ch){let p=n*9;r.kRx=-1,r.oRx=-.25,r.kRz=.3,r.kLx=-1,r.oLx=-.25,r.kLz=-.3,r.bx=.02,r.ex=-.1+.02*ht(p),l=t.ch?"dMutlu":"dAcik",c=t.ch&&ht(n*16)>0?"konus":"gulum",h=0,r.bakY=.03}if(t.rage>0&&(r.olc=1.24+.035*ht(n*17),r.kiz=1,l="dKizgin",c=a>60||ht(n*3)>-.3?"bagir":"dis",r.kLx=-2.55+.3*ht(n*20),r.kLz=.55,r.kRx=-1.35,r.ez=ht(n*34)*.025,r.by=-.5*Math.atan2(t.fx||0,Math.max(.05,t.fy??1)),r.ex=.1,r.kul=.3*ht(n*30),r.al=0),t.lungeT>0&&(r.rX=1.12,r.y=.42,r.kLx=-2.9,r.kRx=-2.9,r.oLx=r.oRx=0,r.kLz=.15,r.kRz=-.15,r.bx=-1,r.lL=.25,r.lR=-.1,c="bagir",t.rage>0||(l="dSaskin"),u=34,h=0),t.stun>0&&!(t.slipT>0)){let p=n*6;r.ez=ht(p)*.12,r.ex=.08+gi(p)*.08,r.bz=ht(p+.6)*.22,r.bx=gi(p+.6)*.16,r.kLz=.5,r.kRz=-.4,r.kRx=-.4,l="dSersem",c="dalga",h=0}t.slipT>0&&(r.rX=-1.2,r.y=.3+.05*ht(n*28),r.kLx=-2.6+ht(n*24)*.5,r.kRx=-2.6-ht(n*24)*.5,r.kLz=.8,r.kRz=-.8,r.oLx=r.oRx=0,r.lL=-.9+ht(n*22)*.4,r.lR=-.9-ht(n*22)*.4,r.bx=.5,l="dSaskin",c="feryat",u=28,h=0),l==="dAcik"&&this.kirp<0&&(l="dKirp"),this.don(f,s,13),this.uygula(r,s,u,o*h,n,!0),this.yuz(l,c),this.yerde=!0}uygula(t,e,n,s,r,a){let o=this.p,l=this.kar,c=l.kemik,h=1-Math.exp(-n*e);for(let tt of Vu)o[tt]+=(t[tt]-o[tt])*h;this.kos=De(this.kos,s,14,e);let u=this.kos,d=ht(this.faz),f=gi(this.faz),m=xi(d),x=a?.75:1,g=ie((this.dH||0)*1.2,-.45,.45)*u,p=o.y+(m*.17-.03)*u*x,T=o.ex+.24*u*x,M=o.sq*(1+(m-.55)*.13*u);l.grup.position.set(this.x+o.dx,0,this.z+o.dz),l.grup.rotation.set(0,this.yon+o.rY,0),l.grup.scale.setScalar(pu*o.olc*(a?.98:1)),c[0].position.y=p,c[0].rotation.set(o.rX,0,o.rZ);let y=1/Math.sqrt(Zi(.5,M));c[1].position.y=c[1].userData.p0.y+o.gy,c[1].scale.set(y,M,y),c[1].rotation.set(T,o.ew+d*.16*u,o.ez+f*.09*u-g*.5);let _=Cs(0,this.yon+o.by),E=gi(_)*.5+.5,A=-(a?.4:.46)*(.18+.82*E)*o.egim,C=-.42*ht(_)*o.egim*(1-Ps(1,xi(o.rX)));c[2].rotation.set(o.bx-T*.55+(m-.5)*.1*u,o.by+C,o.bz-f*.07*u),Bu.setFromAxisAngle(Wg.set(gi(this.yon),0,ht(this.yon)),A),c[2].quaternion.premultiply(Bu);let v=d*1.05*u;a?(c[Qt.koL].rotation.set(o.kLx-v*.6,0,o.kLz-.42),c[Qt.koR].rotation.set(o.kRx+v*.1,0,o.kRz+.42),c[Qt.onL].rotation.set(o.oLx-.35*u,0,o.oLz),c[Qt.onR].rotation.set(o.oRx,0,o.oRz)):(c[Qt.koL].rotation.set(o.kLx-v*.9,0,o.kLz+.3*u),c[Qt.koR].rotation.set(o.kRx+v*.9,0,o.kRz-.3*u)),c[Qt.baL].rotation.set(o.lL+v,0,o.lLz),c[Qt.baR].rotation.set(o.lR-v,0,o.lRz),c[Qt.baL].position.y=c[Qt.baL].userData.p0.y+Zi(0,-f)*.07*u,c[Qt.baR].position.y=c[Qt.baR].userData.p0.y+Zi(0,f)*.07*u,c[Qt.yanak].scale.setScalar(1+o.yan*1.15);let S=gi(this.yon),I=ht(this.yon),z=(this.ax*I+this.az*S)/2600,H=(this.ax*S-this.az*I)/2600,D=(m-.5)*u,V=this.dH||0,U=(tt,gt,_t,Et,Lt)=>{let Y=Zi(1,Math.ceil(e/.016)),K=e/Y;for(let ut=0;ut<Y;ut++)tt.v+=((gt-tt.a)*Et-tt.v*Lt)*K,tt.a+=tt.v*K,tt.w+=((_t-tt.b)*Et-tt.w*Lt)*K,tt.b+=tt.w*K;tt.a=ie(tt.a,-1.5,1.5),tt.b=ie(tt.b,-1.2,1.2)},W=o.kul-ie(z,-1,1)*.9-D*.5;U(this.yL,W,-H*.6-V*.35-o.kuA,190,13),U(this.yR,W,-H*.6-V*.35+o.kuA,160,12),U(this.yK,-.25*u+ie(z,-1,1)*.8+D*.6,o.kuy+V*.7-H*.8+d*.35*u,120,9);let k=a?.45:l.ch===2?.12:l.ch===1?.8:.42;c[Qt.kuL].rotation.set(this.yL.a*k,0,this.yL.b*k),c[Qt.kuL2].rotation.set(this.yL.a*k*1.3,0,this.yL.b*k*1.2),c[Qt.kuR].rotation.set(this.yR.a*k,0,this.yR.b*k),c[Qt.kuR2].rotation.set(this.yR.a*k*1.3,0,this.yR.b*k*1.2);let Q=.1*ht(r*3+this.no*2);c[Qt.ky1].rotation.set(this.yK.a*.35,this.yK.b*.45+Q,0),c[Qt.ky2].rotation.set(this.yK.a*.45,this.yK.b*.5+Q,0),c[Qt.ky3].rotation.set(this.yK.a*.55,this.yK.b*.55+Q*1.6,0);let it=l.malz.uniforms;it.uBakis.value.set(o.bakX,o.bakY,0,0),it.uAl.value=o.al,it.uKizar.value=o.kiz,this.yuk=p}kemikYer(t,e){return e.setFromMatrixPosition(this.kar.kemik[t].matrixWorld)}};var Po=new Ft,Hu=new ze,Gu=new N,Io=new N,Wu=new Xe,yi=new Ct,en=class{constructor(t,e,n=!1){let s=new _n;t(s);let r=s.bitir();this.renk=new Xn(new Float32Array(e*3).fill(1),3),this.renk.setUsage(Kn),r.setAttribute("kipRenk",this.renk),this.ag=new xs(r,Qn({defines:{KIP_RENK:1}}),e),this.ag.instanceMatrix.setUsage(Kn),this.ag.frustumCulled=!1,this.ag.castShadow=n,this.ag.receiveShadow=!0,this.n=0,this.en=e,this.ag.count=0,this.ag.visible=!1}bas(){this.n=0}koy(t,e,n,s,r,a=0,o=0,l=0){this.n>=this.en||(Array.isArray(s)?Io.set(...s):Io.setScalar(s),Po.compose(Gu.set(t,e,n),Hu.setFromEuler(Wu.set(a,o,l,"YXZ")),Io),this.ag.setMatrixAt(this.n,Po),r?(yi.set(r),this.renk.setXYZ(this.n,yi.r,yi.g,yi.b)):this.renk.setXYZ(this.n,1,1,1),this.n++)}bit(){this.ag.count=this.n,this.ag.visible=this.n>0,this.n&&(this.ag.instanceMatrix.needsUpdate=!0,this.renk.needsUpdate=!0)}},Xg="attribute vec4 a1; attribute vec4 a2; varying vec2 vU; varying vec4 vA, vB; uniform float uHale; void main(){ vU = position.xz * 2.; vA = a1; vB = a2; vec4 p = instanceMatrix * vec4(position, 1.); vec4 q = modelViewMatrix * p; if (uHale > .5) { vec4 o = modelViewMatrix * instanceMatrix * vec4(0., 0., 0., 1.); q = o + vec4(position.x * length(instanceMatrix[0].xyz), -position.z * length(instanceMatrix[2].xyz), 0., 0.); } gl_Position = projectionMatrix * q; if (uHale > .5) { vec4 y = projectionMatrix * (q + vec4(0., 0., 70., 0.)); gl_Position.z = y.z / y.w * gl_Position.w; } }",br=class{constructor(t,e,n={},s=0){let r=new In(1,1).rotateX(-Math.PI/2);this.a1=new Xn(new Float32Array(t*4),4),this.a2=new Xn(new Float32Array(t*4),4),r.setAttribute("a1",this.a1),r.setAttribute("a2",this.a2),this.ag=new xs(r,new be({transparent:!0,depthWrite:!1,uniforms:{uHale:{value:s}},vertexShader:Xg,fragmentShader:e,...n}),t),this.ag.frustumCulled=!1,this.en=t,this.n=0,this.ag.visible=!1}bas(){this.n=0}koy(t,e,n,s,r,a,o,l,c=[0,0,0,0]){this.n>=this.en||l<=.004||(Po.compose(Gu.set(t,e,n),Hu.setFromEuler(Wu.set(0,a||0,0)),Io.set(s,1,r)),this.ag.setMatrixAt(this.n,Po),yi.set(o),this.a1.setXYZW(this.n,yi.r,yi.g,yi.b,l),this.a2.setXYZW(this.n,...c),this.n++)}bit(){this.ag.count=this.n,this.ag.visible=this.n>0,this.n&&(this.ag.instanceMatrix.needsUpdate=this.a1.needsUpdate=this.a2.needsUpdate=!0)}},ol=`
#include <colorspace_fragment>
}`,Lo=class{constructor(t,e){this.p=[],this.halkaL=[],this.sade=!1,this.renk=e,this.top=new en(n=>n.kure(0,0,0,1,{u:8,v:6,e:.45,g:.5}),90),this.yildiz=new en(n=>{let s={P:[],N:[],I:[]};for(let r of[1,-1]){let a=s.P.length/3;s.P.push(0,0,r*.35),s.N.push(0,0,r);for(let o=0;o<10;o++){let l=o/10*Math.PI*2+Math.PI/2,c=o%2?.48:1;s.P.push(Math.cos(l)*c,Math.sin(l)*c,0),s.N.push(Math.cos(l)*.5,Math.sin(l)*.5,r*.86)}for(let o=0;o<10;o++)r>0?s.I.push(a,a+1+o,a+1+(o+1)%10):s.I.push(a,a+1+(o+1)%10,a+1+o)}n.veri(s,0,0,0,{e:1.1})},36),this.alev=new en(n=>{let s={P:[],N:[],I:[]},r=7,a=9;for(let o=0;o<=r;o++)for(let l=0;l<=a;l++){let c=o/r,h=l/a*Math.PI*2,u=Math.sin(Math.PI*Math.pow(c,.62))*.5*(1-c*.25);s.P.push(Math.cos(h)*u,c,Math.sin(h)*u),s.N.push(Math.cos(h)*.9,.43,Math.sin(h)*.9)}for(let o=0;o<r;o++)for(let l=0;l<a;l++){let c=o*(a+1)+l,h=c+1,u=c+a+1,d=u+1;s.I.push(c,u,h,h,u,d)}n.veri(s,0,0,0,{e:1.35})},64),this.golge=new br(24,"varying vec2 vU; varying vec4 vA; void main(){ float d = length(vU); float a = (1. - smoothstep(.15, 1., d)); gl_FragColor = vec4(vA.rgb, a * a * vA.a);"+ol),this.halka=new br(28,"varying vec2 vU; varying vec4 vA, vB; void main(){ float d = length(vU), w = fwidth(d) * 1.2, k = (1. - smoothstep(1. - w - vB.y, 1., d)) * smoothstep(vB.x - w, vB.x + w, d); float a = atan(vU.x, -vU.y) / 6.28318 + .5; if (vB.z > 0.) k *= smoothstep(.0, .06, .5 - abs(fract(a * vB.z + vB.w) - .5) - .16); float ic = (1. - smoothstep(0., 1., d)) * .16; gl_FragColor = vec4(vA.rgb, (k + ic) * vA.a);"+ol),this.hale=new br(26,"varying vec2 vU; varying vec4 vA; void main(){ float d = length(vU), f = max(0., 1. - d); gl_FragColor = vec4(vA.rgb * f * f * vA.a, 1.);"+ol,{blending:Ni,depthTest:!0},1),this.golge.ag.renderOrder=2,this.halka.ag.renderOrder=3,this.hale.ag.renderOrder=6;for(let n of[this.top,this.yildiz,this.alev,this.golge,this.halka,this.hale])t.add(n.ag)}at(t){this.p.length>110&&this.p.shift(),this.p.push({vx:0,vy:0,vz:0,g:0,k:2,s2:0,om:.5,t:0,tur:"top",r:Math.random()*6,vr:(Math.random()-.5)*8,...t})}patla(t,e,n,s,r={}){this.sade&&(s=Math.ceil(s*.4));let a=r.hiz||90;for(let o=0;o<s;o++){let l=(o+Math.random()*.7)/s*Math.PI*2+(r.a0||0),c=a*(.6+Math.random()*.6);this.at({x:t+Math.cos(l)*6,y:e+Math.random()*6,z:n+Math.sin(l)*6,vx:Math.cos(l)*c,vz:Math.sin(l)*c,vy:(r.yuk||40)*(.5+Math.random()),s:(r.s||6)*(.7+Math.random()*.6),om:(r.om||.5)*(.8+Math.random()*.4),c:Array.isArray(r.c)?r.c[o%r.c.length]:r.c||"#c9cfe6",g:r.g??60,k:r.k??3.2,tur:r.tur||"top",buyu:r.buyu})}}yay(t,e,n,s,r,a,o=.8,l=.72){this.halkaL.push({x:t,z:e,r0:n,r1:s,om:r,c:a,a:o,kal:l,t:0})}kare(t){this.top.bas(),this.yildiz.bas(),this.alev.bas(),this.halka.bas(),this.hale.bas(),this.golge.bas(),this.p=this.p.filter(e=>(e.t+=t)<e.om);for(let e of this.p){let n=Math.exp(-e.k*t);e.vx*=n,e.vz*=n,e.vy=e.vy*n-e.g*t,e.x+=e.vx*t,e.y+=e.vy*t,e.z+=e.vz*t,e.y<1.5&&(e.y=1.5,e.vy=Math.abs(e.vy)*.3);let s=e.t/e.om,r=e.s*(e.buyu?Math.min(1,s*6)*(1-s*s)*(1+s*.8):Math.min(1,s*8)*(1-s*s*s));e.r+=e.vr*t,this[e.tur].koy(e.x,e.y,e.z,Math.max(.01,r),e.c,e.tur==="yildiz"?-.7:0,0,e.r)}this.halkaL=this.halkaL.filter(e=>(e.t+=t)<e.om);for(let e of this.halkaL){let n=e.t/e.om,s=1-(1-n)**3,r=e.r0+(e.r1-e.r0)*s;this.halka.koy(e.x,1.6,e.z,r*2,r*2,0,e.c,e.a*(1-n)**1.5,[e.kal+(1-e.kal)*n*.8,0,0,0])}}bit(){this.top.bit(),this.yildiz.bit(),this.alev.bit(),this.halka.bit(),this.hale.bit(),this.golge.bit()}};var Do=class{constructor(t){let e=this;e.araba=new en(s=>{s.kutu(0,4,0,24,8,14,{c:"#ff4b3e",b:3,g:.8}),s.sis(-1,13.5,0,14,10,12,{c:"#ffd9cf",e1:.5,e2:.4,g:.9,u:10,v:6});for(let r of[-7.5,7.5])for(let a of[-7,7])s.donel(r,4,a,[[0,-2],[4.6,-2],[4.6,2],[0,2]].map(o=>o),{c:"#262b4c",rx:Math.PI/2,seg:12});s.kutu(12,6,0,2,3,9,{c:"#ffe9a8",e:.8,b:.8})},6),e.sabun=new en(s=>{s.sis(0,6,0,24,10,16,{c:"#ff9ccb",e1:.4,e2:.4,g:1,u:14,v:8}),s.kutu(0,10.4,0,12,1,6,{c:"#ffc3e0",b:.4})},6),e.ordek=new en(s=>{s.sis(0,8,0,22,15,17,{c:"#ffd21f",e1:.9,e2:.9,g:.8,u:12,v:8}),s.kure(6.5,19,0,7.4,{c:"#ffd21f",g:.8,u:12,v:8}),s.sis(14,18,0,8,3.6,7.5,{c:"#ff7a1a",e1:.8,e2:.8,u:10,v:6,g:.6}),s.sis(-11,13,0,7,8,8,{c:"#ffd21f",rz:.6,u:10,v:6,g:.8});for(let r of[-1,1])s.kure(10.2,21,r*4.8,1.5,{c:"#1b1130",u:8,v:6,g:1});for(let r of[-1,1])s.sis(-1,9,r*8.4,12,7,4,{c:"#ffbf0f",rz:.25,u:10,v:6})},6),e.kopuk=new Tn,e.yastik=new en(s=>{s.sis(0,0,0,32,13,23,{c:"#ffffff",e1:.7,e2:.45,g:.1}),s.kutu(0,-6.6,0,5,13.2,21.5,{c:"#ff9fc0",b:2})},8),e.terlik=new en(s=>{s.sis(0,-3.4,0,34,5,15,{c:"#e8453a",e1:.3,e2:.75,u:14,v:6}),s.sis(0,-1.2,0,31,3,12.6,{c:"#ffd9b0",e1:.3,e2:.75,u:14,v:5}),s.sis(7,1.8,0,18,12.5,17,{c:"#ff6a55",e1:.8,e2:.6,g:.3,u:14,v:8}),s.kure(10,8.4,0,3.2,{c:"#ffd43d",u:8,v:6})},8),e.ayi=new en(s=>{let r="#c98a4e";s.sis(0,-5,0,15,15,12,{c:r,e1:1,e2:1,u:10,v:7}),s.kure(0,6,0,7.6,{c:r,u:12,v:8}),s.kure(0,4.6,5.4,3.5,{c:"#f3d3a4",u:8,v:6});for(let a of[-1,1])s.kure(a*6,12,0,3,{c:r,u:8,v:6}),s.kure(a*2.8,7.4,6.6,1.1,{c:"#1b1130",u:6,v:5}),s.sis(a*8.6,-2,1,6,10,6,{c:r,e1:1,e2:1,rz:a*.7,u:8,v:6}),s.sis(a*5,-12,2,7,8,9,{c:r,e1:1,e2:1,u:8,v:6})},8),e.sepet=new en(s=>wu(s,0,0,0,1),5,!0),e.yorgan=new en(s=>{s.sis(0,0,0,60,27,62,{c:"#ffffff",e1:.62,e2:.32,u:20,v:9}),s.sis(0,7,-27,58,13,12,{c:"#e6e9f5",e1:.7,e2:.4,u:16,v:7})},5,!0),e.L=[e.araba,e.sabun,e.ordek,e.yastik,e.terlik,e.ayi,e.sepet,e.yorgan];for(let s of e.L)t.add(s.ag);let n=new _n;n.kutu(0,0,0,1,.05,.68,{c:"#dfe4f4",b:.02,g:.8});for(let[s,r,a]of[[-.32,-.14,"#38e0c0"],[0,.1,"#ffffff"],[.31,-.12,"#38e0c0"],[-.28,.18,"#ffffff"],[.27,.18,"#38e0c0"]])n.donel(s,.05,r,[[0,0],[.075,0],[.095,.17],[.08,.17],[.07,.04],[0,.04]],{c:a,seg:10,g:.6});e.tepsi=new he(n.bitir(),Qn()),e.tepsi.castShadow=!0,e.dustu=[],e.kop=new Map}bas(){for(let t of this.L)t.bas()}bit(){for(let t of this.L)t.bit()}dusur(t,e,n){this.dustu.push({x:t,z:e,tur:n,t:0,r:Math.random()*6,vx:(Math.random()-.5)*50,vz:(Math.random()-.5)*50}),this.dustu.length>6&&this.dustu.shift()}kare(t,e,n,s){let r=[this.yastik,this.terlik,this.ayi];for(let a of t.shots||[]){let o=r[(a.kind|0)%3],l=a.r||0;o.koy(a.x,40+Math.sin(l*.5)*4,a.y,1.12,null,l*.9,l*.35,l*.5),s.golge.koy(a.x,1.4,a.y,34,26,0,"#0a0c20",.5)}this.dustu=this.dustu.filter(a=>(a.t+=n)<1.7);for(let a of this.dustu){let o=Math.min(1,a.t/.45),l=Math.abs(Math.cos(o*4.7))*(1-o)*26,c=a.t>1.35?Math.max(.01,1-(a.t-1.35)/.35):1;r[(a.tur|0)%3].koy(a.x+a.vx*o*.5,7*c+l,a.z+a.vz*o*.5,c,null,o<1?o*5:0,a.r,0)}for(let a of t.traps||[]){let o=a.arm>0?1-Math.min(1,a.arm*2):1,l=a.arm>0?.4+.6*o+Math.sin(o*3.1)*.35:1,c=a.arm>0?Math.sin(o*3.1)*18:0,h=a.id||0;if(a.kind==="araba")this.araba.koy(a.x,c,a.y,1.15*l,null,0,h*1.7+Math.sin(e*2+h)*.1,0);else if(a.kind==="ordek")this.ordek.koy(a.x,c,a.y,1.12*l,null,0,-.9+h*.9,Math.sin(e*3+h)*.05);else{this.sabun.koy(a.x,c+2,a.y,l,null,0,h*1.1+.4,0);for(let d=0;d<9;d++){let f=d*2.4+h,m=12+d*37%23,x=(Math.sin(e*2.2+d*1.7)*.15+1)*(3+d*5%4)*o;s.top.koy(a.x+Math.cos(f)*m,x*.6,a.y+Math.sin(f)*m*.85,x,"#dff4ff")}}let u=a.kind==="sabun"?42:26;s.golge.koy(a.x,1.3,a.y+2,u*1.9,u*1.6,0,a.kind==="sabun"?"#7fc8ff":"#0a0c20",a.kind==="sabun"?.42*o:.55),s.halka.koy(a.x,1.8,a.y,u*2,u*2,0,a.kind==="araba"?"#ff6a55":a.kind==="ordek"?"#ffd21f":"#ff9ccb",.75*o,[.88,0,10,e*.25])}}};var yn="#ffffff",Xu="#8f96b8",Ls="#ffe07a",ko=Math.max;function qu(i,t){let e=i.ef,n=t.k,s=t.x??(n?n.x:0),r=t.y??(n?n.y:0),a=i.dok,o=(c,h,u,d,f,m=20,x=.42)=>e.patla(c,5,h,u,{c:Xu,s:d,hiz:f,yuk:m,om:x,buyu:1,g:-10}),l=(c,h,u,d,f,m,x,g=6.5,p=.5,T=60)=>e.patla(c,h,u,d,{c:f,tur:"yildiz",hiz:m,yuk:x,s:g,om:p,g:T});if(!(i.rol==="doc"&&n&&n.gizli&&["dash","dodge","hide","trap","throw","awake","land"].includes(t.type)))switch(t.type){case"catch":e.yay(s,r,12,74,.42,yn,.9),l(s,34,r,9,[yn,Ls],130,70),i.sars=ko(i.sars,.12);break;case"hit":e.yay(s,r,8,58,.32,yn,.9),l(s,52,r,8,[Ls,yn],150,60,7,.45),i.es.dusur(s,r,t.kind);break;case"land":i.es.dusur(s,r,t.kind),o(s,r,5,5,50,14,.35);break;case"slip":o(s,r,12,9,120,30,.5),e.yay(s,r,10,70,.4,"#ffd3a0",.8);break;case"duck":e.yay(s,r,8,90,.5,"#ffd21f",.9),e.yay(s,r,4,54,.35,yn,.7),l(s,14,r,8,["#ffd21f",yn],140,80,6);break;case"sabun":e.patla(a?a.x:s,8,a?a.y:r,14,{c:["#e8f7ff","#bfe6ff"],s:6,hiz:80,yuk:60,om:.8,g:40});break;case"prank":if(t.s){i.halka2=i.halka,i.halka=t.s;let c=Yi[t.s.id]||"#ffb81a";e.yay(t.s.x,t.s.y,16,t.s.two?150:104,.6,c,1),l(t.s.x,26,t.s.y,t.s.two?14:9,[c,"#fff1cf"],150,110,7,.65,150)}break;case"fix":t.s&&(e.yay(t.s.x,t.s.y,70,12,.4,"#9fd8ff",.8,.8),o(t.s.x,t.s.y,6,6,60));break;case"clean":o(s,r,6,6,60,24);break;case"calm":e.yay(s,r,14,60,.5,"#ffe3a8",.8),l(s,40,r,7,[Ls,"#cfeaff"],70,90,5.5,.7,40);break;case"dash":case"dodge":o(s,r,7,8,70);break;case"lunge":a&&o(a.x,a.y,8,9,90,18,.45);break;case"miss":a&&(o(a.x,a.y,12,9,110,26,.5),e.yay(a.x,a.y,14,70,.35,yn,.6));break;case"escape":case"cut":n&&(e.yay(s,r,10,80,.4,Ls,.9),l(s,40,r,8,[Ls,yn],130,80,6));break;case"rage":i.sars=ko(i.sars,.5),a&&(e.yay(a.x,a.y,24,190,.45,"#ff6a50",.9,.9),e.patla(a.x,8,a.y,12,{c:Xu,s:8,hiz:170,yuk:20,buyu:1,g:-10,om:.45}));break;case"scare":e.yay(s,r,10,60+14*Math.min(4,t.n||1),.4,"#ff8a70",.8),t.n>1&&l(s,40,r,5+2*t.n,["#ffb09c",yn],120,70,5.5);break;case"decoy":if(n){let c=Te[n.i];e.patla(c.x+31,36,c.y+46,9,{c:yn,s:7,hiz:70,yuk:60,buyu:1,g:10,om:.7}),o(n.x,n.y,7,9,60,30)}break;case"hide":o(s,r,7,7,60,30);break;case"spit":e.patla(s,46,r,5,{c:["#38e0c0",yn],s:4,hiz:90,yuk:60,g:260,om:.5});break;case"swallow":e.yay(s,r,10,52,.4,"#38e0c0",.8);break;case"dark":t.z&&(l(Ee.x,Ee.y,Ee.z,10,["#fff3cf",Ls],130,90,4.5,.55,260),i.simsek=ko(i.simsek,.6));break;case"light":e.yay(Ee.x,Ee.z+40,20,220,.7,"#ffd08a",.5,.9),i.simsek=ko(i.simsek,.35);break;case"chain":if(t.s){let c=Yi[t.s.id]||"#ffb81a",h=(i.halka===t.s?i.halka2:i.halka)||t.s,u=Math.min(4,t.n||2);for(let d=0;d<=9;d++){let f=d/9;e.at({x:h.x+(t.s.x-h.x)*f,y:26+Math.sin(f*Math.PI)*70,z:h.y+(t.s.y-h.y)*f,vy:10,g:0,k:1,s:5+2*f,om:.3+.55*f,c:d%2?c:"#fff1cf",tur:"yildiz"})}e.yay(t.s.x,t.s.y,20,90+26*u,.65,c,1,.82),l(t.s.x,30,t.s.y,6+3*u,[c,"#fff1cf"],170,130,7.5,.7,150)}break;case"unchain":i.halka&&(e.yay(i.halka.x,i.halka.y,90,14,.45,"#9fd8ff",.9,.8),o(i.halka.x,i.halka.y,10,8,110));break;case"near":o(s,r,9,7,120,16,.36),e.yay(s,r,16,54,.3,yn,.7,.86);break;case"thunder":t.n||(i.simsek=1);break;case"trap":o(s,r,5,6,40,20,.35);break}}var qg=(document.currentScript?document.currentScript.src:"js/sahne.js").replace("sahne.js","kar.bin"),Xt=new N,P1=new N,Yg=new Ct("#ff3a26"),Zg=new Ct("#8e90a2"),Kg=new Ct("#c99a86"),{sin:re,cos:Ds,hypot:Jg,max:ti,min:ks,PI:nn}=Math,jn={ust:48,alt:0,sol:0,sag:0},jt=null,Ki=null,O=null,vi=1,Un=1,$u=1,ei=3,cl=!1,ll=0,Le={t:0,n:0,isin:2,ilk:0,ilkKalite:3,bitti:!1},Qu=[{dpr:1,golge:512},{dpr:1.35,golge:768},{dpr:1.75,golge:1024},{dpr:2,golge:1024}],Yu=[37,71,103,139,173,211],hl=53*nn/180,ul=24,Sr={};function $g(){jt=new _o({canvas:Ki,antialias:!0,powerPreference:"high-performance",stencil:!1}),jt.shadowMap.enabled=!0,jt.shadowMap.type=ya,jt.info.autoReset=!1;let i=new Di,t=new Fe(ul,2,150,4200);O={s:i,kam:t,bx:640,bz:400,gen:990,hazir:!1,kar:[],can:[],sars:0,karan:0,simsek:0,kiz:0,t:0,dok:null};let e=O.ay=new cr("#fff",1),n=we.uAyYon.value;e.position.set(640+n.x*900,n.y*900,400+n.z*900),e.target.position.set(640,0,400),e.castShadow=!0;{let r=new Ft().lookAt(e.position,e.target.position,Xt.set(0,1,0)).setPosition(e.position).invert(),a=new We;for(let o of[14,1266])for(let l of[-20,104])for(let c of[88,710])a.expandByPoint(Xt.set(o,l,c).applyMatrix4(r));Object.assign(e.shadow.camera,{left:a.min.x,right:a.max.x,bottom:a.min.y,top:a.max.y,near:-a.max.z-10,far:-a.min.z+10})}e.shadow.bias=-.0012,e.shadow.normalBias=1.6,e.shadow.mapSize.set(1024,1024),i.add(e,e.target);let s=O.isik=new vo(jt);O.lamba=s.ekle("lamba",Ee.x+4,Ee.z+26,330,"#ffb566",.8),O.gece=To.map(([r,a],o)=>s.ekle("gece"+o,r,a+22,190,"#86aefc",.3)),O.kapi=s.ekle("kapi",1240,415,170,"#ffc078",.55),O.servis=new he(Eu(),Qn()),O.servis.castShadow=O.servis.receiveShadow=!0,O.servis.frustumCulled=!1,i.add(O.servis),O.servis.material.uniforms.uEsya.value=0;{let r=O.servis.geometry,a=r.userData;O.servis.onBeforeShadow=()=>r.setDrawRange(a.ince,a.kaba),O.servis.onAfterShadow=()=>r.setDrawRange(0,a.ince)}O.saat=[[11.5,1.5],[7.5,2.4]].map(([r,a])=>{let o=new _n;o.kutu(0,-1.5,0,a,r,1,{c:"#3a3148",b:.3});let l=new he(o.bitir(),O.servis.material);return l.position.set(vr.x,vr.y,112),i.add(l),l}),O.yar=Ru(i,s),s.kur(),we.tIsik.value=s.hedef.texture,we.tDip.value=bu(Au,So),O.huz=new Mo(i),O.ef=new Lo(i),O.es=new Do(i),O.yuz=zu(1),Uo(ei)}function fl(i){if(!O.kar[i]){let t=O.kar[i]=new Ao(i,O.yuz);O.can[i]=new Co(t,i),t.grup.visible=!1,O.s.add(t.grup),i===5&&(O.es.tepsi.visible=!1,O.es.tepsi.scale.setScalar(37),O.s.add(O.es.tepsi))}return O.kar[i]}function Uo(i){if(ei=ie(i,0,3),!jt)return;let t=O.ay.shadow,e=Qu[ei].golge;t.mapSize.x!==e&&(t.mapSize.set(e,e),t.map&&(t.map.dispose(),t.map=null)),ju()}function ju(){jt&&(jt.setPixelRatio(ks($u,Qu[ei].dpr)),jt.setSize(vi,Un,!1),O.kam.aspect=vi/Un,O.kam.updateProjectionMatrix(),we.uEkr.value.set(jt.domElement.width,jt.domElement.height))}function Qg(i){if(Sr.kilit||Le.bitti||!(i>0)||i>.5||(Le.t+=i,Le.n++,Le.t<2||Le.n<8))return;let t=Le.t/Le.n;if(Le.t=Le.n=0,Le.isin>0){Le.isin--;return}if(Le.ilk&&ei===0&&t>Le.ilk*.9&&t<.036){Le.bitti=!0,Uo(Le.ilkKalite);return}t>.0225&&ei>0&&(Le.ilk||(Le.ilk=t,Le.ilkKalite=ei),Uo(ei-1))}function jg(i,t,e){let n=t.mod==="vitrin",s=vi/Un,r=n?hl-.1:hl,a=n?ie(560*s*re(r),340,1040):ks(1060,760*re(hl)*s),o=640,l=400,c=t.izle||(n?i.doc&&!i.doc.gizli?i.doc:null:i.doc);if(n){let p=O.t*.07;o=640+re(p)*250,l=400+re(p*1.7)*60,t.izle?(o=c.x,l=c.y):c&&(o=Ke(o,c.x,.5),l=Ke(l,c.y,.4))}else c&&(o=c.x,l=c.y);O.gen=O.mod===t.mod?De(O.gen,t.gen||a,3,e):t.gen||a;let h=O.gen/2,u=O.gen/(2*Math.tan(ul*nn/360)*s),d=Un/(2*Math.tan(ul*nn/360)),f=p=>{let T=(p-Un/2)/d;return T*u/(re(r)+T*Ds(r))};if(n){if(!t.izle){let p=ks(h,600)*.8;o=ie(o,30+p,1250-p),l=ie(l,260,560)}}else{let p=24+h,T=1256-h,M=52-f(jn.ust),y=708-f(Un-jn.alt);if(l+=f(Un/2-(jn.ust-jn.alt)/2),o=640+(o-640)*.95,o=p<T?ie(o,p,T):640,l=M<y?ie(l,M,y):M+(y-M)*.35,c){let _=(u-(c.y-l)*Ds(r))/d,E=vi/2+(c.x-o)/_,A=ie((c.y-390)/110);o+=(ti(0,E-(vi-jn.sag-34))*(jn.sag>0)-ti(0,jn.sol+34-E)*(jn.sol>0))*_*A}}if(O.mod!==t.mod)O.bx=o,O.bz=l,O.mod=t.mod;else{let p=t.sade?9:4.6;O.bx=De(O.bx,o,p,e),O.bz=De(O.bz,l,p,e)}let m=t.sade?0:ti(t.sars||0,O.sars),x=m?re(O.t*71)*m*9:0,g=m?re(O.t*57+1)*m*7:0;O.sars=ti(0,O.sars-e*1.8),O.kam.position.set(O.bx+x,u*re(r),O.bz+g+u*Ds(r)),O.kam.lookAt(O.bx+x,0,O.bz+g),O.kam.updateMatrixWorld()}function tx(i,t){O.karan=De(O.karan,ie(+i.dark||0),14,t),O.safak=De(O.safak||0,i.perde===3?1:0,.45,t),we.uSafak.value=O.safak;let e=O.karan,n=1-e;O.simsek=ti(0,O.simsek-t*2.4);let s=ti(O.simsek,i.flash>0?i.flash*.8:0)**2;O.kiz=De(O.kiz,i.doc&&i.doc.rage>0?1:0,5,t),we.uGok.value.set("#8b95c4").lerp(Zg,e*.55).lerp(Kg,O.safak*.35).multiplyScalar(Ke(.84,.14,e)+s*1.6),we.uYer.value.set("#554e62").multiplyScalar(Ke(.95,.16,e)+s*.8),we.uAy.value.set("#cfd8f6").multiplyScalar(Ke(.86,.1,e)+s*1.5),we.uKar.value=e,we.uVin.value=Ke(.34,.66,e),we.uFener.value.set("#ffe3b0").lerp(Yg,O.kiz*.85),O.lamba.guc=.85*n,O.kapi.guc=.55+1.3*ie(((i.chaos||0)-55)/40)*(.8+.2*re(O.t*5)),O.servis.material.uniforms.uIsima.value=1-e*.96;for(let r of O.gece)r.guc=.2*(1-e*.85)}var Zu=(i,t)=>{i.kemikYer(Qt.bas,Xt);for(let e=0;e<3;e++){let n=t*5+e*2.094;O.ef.yildiz.koy(Xt.x+Ds(n)*25,Xt.y+49+re(n*2)*3,Xt.z+re(n)*15,6.5,"#ffe07a",-.6,0,n)}},Ku=(i,t,e,n,s)=>{if(!(!t||!(e>0)))for(i.toz=(i.toz||0)+e*t;i.toz>1;)i.toz--,O.ef.at({x:n+(Math.random()-.5)*18,y:4,z:s+(Math.random()-.5)*12,vx:-i.vx*.15,vz:-i.vz*.15,vy:18,g:-10,s:5.4,om:.42,c:"#7d84a6",buyu:1})};function ex(i,t,e){let n=O.t,s=O.ef,r=new Set,a=[];for(let l of i.kids||[]){let c=l.i;if(fl(c),l.gizli&&t.role==="doc"){O.can[c].x=null,O.can[c].sol=0;continue}r.add(c);let h=O.can[c],u=O.kar[c].grup,d=h.kar.malz.uniforms;h.cocuk(l,i,n,e,t.role==="doc"),u.visible=!0,u.updateMatrixWorld(!0);let f=u.position.x,m=u.position.z;if(h.sol=ks(1,(h.sol??1)+e*7),d.uSol.value=h.sol,d.uKimlikR.value.set(Yu[c]/255,0,0),h.yatak>.35){let g=Te[c],p=$n(.35,.95,h.yatak),T=re(n*1.9+c)*.5+.5;if(O.es.yorgan.koy(g.x+g.w/2,29+T*1.6,g.y+63,[p,p*(1+T*.1),p],Is[c]),h.yatak>.9&&l.calm>.8){Xt.set(.03,.2,.6).applyMatrix4(h.kar.kemik[Qt.bas].matrixWorld);let M=(n*.42+c*.3)%1,y=M<.9?1+4.6*$n(0,.9,M):5.6*(1-(M-.9)*10);y>.4&&s.top.koy(Xt.x+y*.7,Xt.y+y*.7,Xt.z+y*.2,y,"#cfeaff")}}let x=h.sure("sep",l.hid>0,e);if(l.hid>0){let g=$n(0,.22,x),p=1+.25*re(ks(1,x*3)*nn);O.es.sepet.koy(l.x,0,l.y,[1.28*g*p,1.22*g/p,1.28*g*p],null,0,c,re(n*7)*.02*(re(n*1.1)>.6?1:0)),s.golge.koy(l.x,1.5,l.y+3,74,58,0,"#0a0c20",.7)}else if(h.yerde){let g=1-ks(.5,ti(0,h.yuk)*.55);s.golge.koy(f,1.5,m+2,62*g,48*g,0,"#080a1c",.78*g),a.push({x:f,y:m,r:13})}else h.yatak<.3&&s.golge.koy(f,1.5,m+2,48,36,0,"#080a1c",.5);if(h.agliyor&&e>0){h.kemikYer(Qt.bas,Xt),h.dam=(h.dam||0)+e*(t.sade?10:26);let g=Ds(h.yon),p=re(h.yon);for(;h.dam>1;){h.dam--;for(let T of[-1,1]){let M=70+Math.random()*26;s.at({x:Xt.x+g*T*13+p*16,y:Xt.y+22,z:Xt.z-p*T*13+g*16,vx:g*T*M+p*22,vy:92+Math.random()*20,vz:-p*T*M+g*22,g:330,k:.2,om:.62,s:3.6+Math.random()*1.6,c:"#7fd0ff"})}}}(l.stun>0&&!l.held&&!(l.calm>0)||l.slipT>0)&&Zu(h,n),l.tired>0&&!(l.dashT>0)&&e>0&&Math.random()<e*7&&(h.kemikYer(Qt.bas,Xt),s.at({x:Xt.x+(Math.random()-.5)*30,y:Xt.y+34,z:Xt.z,vx:(Math.random()-.5)*60,vy:40,g:200,om:.5,s:3,c:"#a9dcff",k:1})),!(l.hid>0)&&!(l.calm>0)&&Ku(h,l.dashT>0||l.dodgeT>0?34:l.hizT>0?20:h.hiz>170?7:0,e,f,m)}let o=i.doc&&!i.doc.gizli?i.doc:null;if(O.dok=o,o){fl(5),r.add(5);let l=O.can[5],c=O.kar[5].grup,h=Ds(l.yon),u=re(l.yon);l.doktor(o,i,n,e),c.visible=!0,c.updateMatrixWorld(!0);let d=c.position.x,f=c.position.z;s.golge.koy(d,1.5,f+2,74,56,0,"#080a1c",.8),O.es.tepsi.visible=!!o.tray,o.tray&&(Xt.set(.13,-.36,.2).applyMatrix4(O.kar[5].kemik[Qt.onL].matrixWorld),O.es.tepsi.position.copy(Xt),O.es.tepsi.rotation.set(0,l.yon,re(n*9)*.04)),l.kar.malz.uniforms.uKimlikR.value.set(Yu[5]/255,0,0);let m=!(o.slipT>0||o.stun>0);O.fyon=O.fyon??l.yon;let x=(l.yon-O.fyon)%(2*nn);x>nn&&(x-=2*nn),x<-nn&&(x+=2*nn),O.fyon+=x*(1-Math.exp(-(m?22:4)*e));let g=nn/2-O.fyon-(m?0:re(n*9)*.5),p=(1-.05*re(n*23)*re(n*7))*(O.karan>.3&&re(n*3.1)>.985?.5:1);O.isik.fenerKur(d,f,g,Rs.r,Rs.aci,Rs.yakin,(Ke(.85,2.3,O.karan)+O.kiz*.45)*p,Ke(.1,.24,O.karan),a),Xt.set(...Uu).applyMatrix4(O.kar[5].kemik[Qt.onR].matrixWorld);let T=o.pick||o.ch;T||s.hale.koy(Xt.x,Xt.y,Xt.z,30+14*O.karan,30+14*O.karan,0,O.kiz>.5?"#ff5a3a":"#ffe9bd",.85),O.huz.kur(Xt,d,f,g,Rs.aci,Rs.r*.92,T?0:(Ke(.16,.4,O.karan)+O.kiz*.1)*p,we.uFener.value);let M=o.rage>0?1:ie(((o.nerve||0)-60)/40)*.75;if(M>0&&e>0)for(l.buh=(l.buh||0)+e*(o.rage>0?34:1.5+5*M);l.buh>1;){l.buh--,l.kemikYer(Qt.bas,Xt);let y=Math.random()<.5?-1:1;s.at(o.rage>0?{x:Xt.x+y*25,y:Xt.y+12,z:Xt.z+6,vx:y*(230+Math.random()*90),vy:50+Math.random()*45,vz:10,g:-30,k:3,s:4.5+Math.random()*3.5,om:.5,c:"#f7f4ff",buyu:1}:{x:Xt.x+h*y*18,y:Xt.y+16,z:Xt.z-u*y*18,vx:h*y*105*M,vz:-u*y*105*M,vy:34,g:-30,k:3,s:2.6+2*M,om:.42,c:"#f4f0ff",buyu:1})}nx(l,o,d,f,n,e),(o.stun>0||o.slipT>0)&&Zu(l,n),Ku(l,o.lungeT>0?40:l.savrul>.5?22:o.rage>0?16:o.tea>0?10:0,e,d,f)}else O.isik.renk[0].set(0,0,0,0),O.huz.ag.visible=!1,O.es.tepsi.visible=!1;for(let l=0;l<6;l++)O.kar[l]&&!r.has(l)&&(O.kar[l].grup.visible=!1,O.can[l].x=null)}var Ju=[["#ff2f0e",1,0],["#ff8a12",.68,5],["#ffe06a",.38,9]];function nx(i,t,e,n,s,r){let a=O.ef,o=i.alev=De(i.alev||0,t.rage>0?1:0,t.rage>0?9:5,r);i.iz=(i.iz||[]).filter(f=>(f.t+=r)<.75),t.rage>0&&r>0&&Math.hypot(e-(i.izx??1e9),n-(i.izz??1e9))>26&&(i.izx=e,i.izz=n,i.iz.push({x:e,z:n,t:0,n:Math.random()*9}));for(let f of i.iz){let m=Math.min(1,f.t*9)*(1-f.t/.75),x=1+.25*re(s*23+f.n);for(let[g,p,T]of Ju)a.alev.koy(f.x,1,f.z+T*.35,[19*p*m,34*p*m*x,19*p*m],g,0,0,.12*re(s*17+f.n))}if(o<.03)return;i.kemikYer(Qt.bas,Xt);let l=Xt.x,c=Xt.y,h=Xt.z,u=9,d=t.lungeT>0?.75:1;for(let f=0;f<u;f++){let m=f?nn+(f-1)/(u-2)*nn:0,x=f?20:0,g=.8+.2*re(s*(15+f*1.7)+f*2.4)+.13*re(s*31+f),p=(f?40:66)*g*o*d,T=(f?23:31)*o;for(let[M,y,_]of Ju)a.alev.koy(l+Math.cos(m)*x,c+(f?22:34)+_*.55-(1-y)*2,h+Math.sin(m)*x*.7-3+_*1.5,[T*y,p*(y*.8+.12),T*y],M,0,0,-Math.cos(m)*(f?.55:0)+.12*re(s*13+f))}a.hale.koy(l,c+34,h,170*o,170*o,0,"#ff4a12",.34+.12*re(s*19)),a.hale.koy(e,6,n,230*o,170*o,0,"#ff3a10",.34),Math.random()<r*26&&a.at({x:l+(Math.random()-.5)*36,y:c+50,z:h,vx:(Math.random()-.5)*60,vy:90+Math.random()*60,g:20,k:1,s:1.8,om:.6,c:Math.random()<.5?"#ffb52e":"#ff5a1a"})}function ix(i,t){if(t.mod==="vitrin"||!t.role)return;let e=t.role==="doc"?i.doc:(i.kids||[])[i.mi||0],n=O.t;if(!e)return;let s=e.calm>0||e.held||e.pick||e.rage>0,r=(a,o,l,c)=>{let h=1-$n(60,260,Jg(e.x-a.x,e.y-a.y));O.ef.halka.koy(a.x,1.7,a.y,o*2,o*1.7,0,l,(s?.12:.3+.55*h)*c*(.88+.12*re(n*4)),[.86,0,12,n*.12])};for(let a of i.spots||[])if(t.role==="doc"){if(a.on){let o=i.zincir&&i.zincir.n>1&&i.zincir.son===a;r(a,o?33+3*re(n*7):29,o?"#fff3cf":"#ffd9a0",o?1.6:1)}}else!a.on&&!(a.cd>0)&&r(a,26,Yi[a.id]||"#ffc56b",.9)}function sx(i){let t=8*ie(i.t/(i.cfg&&i.cfg.dur||100))||0;O.saat[0].rotation.z=-(t%1)*2*nn,O.saat[1].rotation.z=-t/12*2*nn;let e=O.ef,n=1-O.karan,s=O.yar.L;if(n>.1){e.hale.koy(Ee.x,Ee.y-2,Ee.z,96,96,0,"#ffb45a",.55*n);for(let[r,a]of To)e.hale.koy(r,27,a+4,46,46,0,"#7fa8ff",.5*n)}for(let[r]of So)e.hale.koy(r,66,114,120,90,0,O.safak>.5?"#ff9a58":"#5f83e8",(.2+.16*O.safak)*(1-O.karan*.4)*Math.abs(O.safak*2-1)**.5);for(let[r,a,o,l,c]of[["zil",354,64,122,90],["tv",770,42,540,150],["kale",630,40,660,190],["duvar",902,60,116,180],["telefon",617,42,226,80],["kasik",1050,50,604,170]])s[r]&&s[r].ac>.02&&e.hale.koy(a,o,l,c,c,0,Yi[r],.34*s[r].ac*(r==="telefon"?s[r].l.guc:1))}window.Sahne={baslat(i){if(jt&&Ki===i)return!0;jt&&(jt.dispose(),jt=null,O=null);try{return Ki=i,Ki._mn||(Ki._mn=1,Ki.addEventListener("webglcontextlost",t=>{t.preventDefault(),cl=!0}),Ki.addEventListener("webglcontextrestored",()=>{cl=!1})),$g(),!0}catch(t){return console.warn("Sahne a\xE7\u0131lamad\u0131:",t&&t.message),jt=null,O=null,!1}},boyut(i,t,e,n){vi=ti(1,i),Un=ti(1,t),$u=e||1,n&&(jn={ust:48,alt:0,sol:0,sag:0,...n}),ju()},kare(i,t={}){if(!jt||cl||!i)return;let e=performance.now(),n=ie(t.dt||0,0,.1);if(O.t=t.clock!=null?t.clock:O.t+n,we.uZaman.value=O.t%1e3,tx(i,n),O.ef.sade=!!t.sade,O.ef.kare(n),O.es.bas(),O.es.kare(i,O.t,n,O.ef),O.yar.kare(i,O.t,n,O.karan),O.rol=t.role,sx(i),ex(i,t,n),ix(i,t),O.ef.bit(),O.es.bit(),jg(i,t,n),Sr.kimlik)for(let s of[O.ef.hale.ag,O.ef.golge.ag,O.huz.ag])s.visible=!1;jt.info.reset(),O.isik.ciz(jt),jt.setClearColor(Sr.kimlik?"#000000":"#0d1024",1),jt.render(O.s,O.kam),ll=Ke(ll,performance.now()-e,.1),Qg(n)},ekran(i,t,e=0){if(!O)return{x:0,y:0,icinde:!1};Xt.set(i,e,t).project(O.kam);let n=(Xt.x*.5+.5)*vi,s=(-Xt.y*.5+.5)*Un;return{x:n,y:s,icinde:Xt.z<1&&n>=0&&n<=vi&&s>=0&&s<=Un}},olay(i){O&&i&&qu(O,i)},isitma(){if(!jt||O.hazir||O.isiniyor)return;O.isiniyor=!0;let i=[0,5,1,2,3,4],t=()=>{if(!jt)return;if(i.length){fl(i.shift()),setTimeout(t,16);return}let s=[];O.s.traverse(r=>{r!==O.s&&(s.push([r,r.visible,r.count,r.frustumCulled]),r.visible=!0,r.frustumCulled=!1,r.isInstancedMesh&&(r.count=1))});try{O.isik.ciz(jt),jt.setScissorTest(!0),jt.setScissor(0,0,1,1),jt.render(O.s,O.kam),jt.setScissorTest(!1)}catch{}for(let[r,a,o,l]of s)r.visible=a,r.frustumCulled=l,o!=null&&(r.count=o);O.hazir=!0},e=new AbortController,n=setTimeout(()=>e.abort(),6e3);fetch(qg,{signal:e.signal}).then(s=>s.ok?s.arrayBuffer():Promise.reject()).then(ku).catch(()=>{}).finally(()=>{clearTimeout(n),setTimeout(t,0)})},bilgi(){return{cagri:jt?jt.info.render.calls:0,ucgen:jt?jt.info.render.triangles:0,ms:ll,kalite:ei,hazir:!!(O&&O.hazir)}},_ic:{get D(){return O},get R(){return jt},TEST:Sr,kaliteAyar:Uo,ORT:we,kimlik(i){Sr.kimlik=i,we.uKimlik.value=i?1:0}}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
