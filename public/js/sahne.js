(()=>{var ql=0,bc=1,Yl=2;var Sc=1,va=2,Ln=3,Gn=0,Ye=1,Ze=2,qn=0,Ci=1,Fi=2,Tc=3,wc=4,Ma=5,In=100,Zl=101,Kl=102,Jl=103,$l=104,Ql=200,zi=201,jl=202,th=203,Kr=204,Jr=205,eh=206,nh=207,ih=208,sh=209,rh=210,ah=211,oh=212,ch=213,lh=214,ba=0,Sa=1,Ta=2,Ii=3,wa=4,Ea=5,Aa=6,Ra=7,Ec=0,hh=1,uh=2,Yn=0,fh=1,dh=2,ph=3,mh=4,gh=5,xh=6,_h=7,dc="attached",yh="detached",Ac=300,Oi=301,Bi=302,Ca=303,Ia=304,hr=306,$r=1e3,hi=1001,Qr=1002,je=1003,vh=1004;var ur=1005;var He=1006,Pa=1007;var kn=1008;var cn=1009,Rc=1010,Cc=1011,vs=1012,La=1013,di=1014,gn=1015,pi=1016,ka=1017,Da=1018,Ms=1020,Ic=35902,Pc=35899,Lc=1021,kc=1022,ln=1023,fs=1026,bs=1027,Ua=1028,Na=1029,Dc=1030,Fa=1031;var za=1033,fr=33776,dr=33777,pr=33778,mr=33779,Oa=35840,Ba=35841,Va=35842,Ha=35843,Ga=36196,Wa=37492,Xa=37496,qa=37808,Ya=37809,Za=37810,Ka=37811,Ja=37812,$a=37813,Qa=37814,ja=37815,to=37816,eo=37817,no=37818,io=37819,so=37820,ro=37821,ao=36492,oo=36494,co=36495,lo=36283,ho=36284,uo=36285,fo=36286;var Ws=2300,jr=2301,Zr=2302,pc=2400,mc=2401,gc=2402;var Mh=3200,bh=3201;var Sh=0,Th=1,Zn="",an="srgb",Pi="srgb-linear",Xs="linear",ie="srgb";var Ri=7680;var xc=519,wh=512,Eh=513,Ah=514,Uc=515,Rh=516,Ch=517,Ih=518,Ph=519,_c=35044,Kn=35048;var Nc="300 es",Tn=2e3,qs=2001;var Wn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},De=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var zo=Math.PI/180,ta=180/Math.PI;function Ss(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(De[i&255]+De[i>>8&255]+De[i>>16&255]+De[i>>24&255]+"-"+De[t&255]+De[t>>8&255]+"-"+De[t>>16&15|64]+De[t>>24&255]+"-"+De[e&63|128]+De[e>>8&255]+"-"+De[e>>16&255]+De[e>>24&255]+De[n&255]+De[n>>8&255]+De[n>>16&255]+De[n>>24&255]).toLowerCase()}function Yt(i,t,e){return Math.max(t,Math.min(e,i))}function nf(i,t){return(i%t+t)%t}function Oo(i,t,e){return(1-e)*i+e*t}function Fs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Qe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Kt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Fe=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],m=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==m){let g=1-o,p=l*d+c*f+h*m+u*x,T=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){let y=Math.sqrt(S),E=Math.atan2(y,p*T);g=Math.sin(g*E)/y,o=Math.sin(o*E)/y}let M=o*T;if(l=l*g+d*M,c=c*g+f*M,h=h*g+m*M,u=u*g+x*M,g===1-o){let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*f-c*d,t[e+1]=l*m+h*d+c*u-o*f,t[e+2]=c*m+h*f+o*d-l*u,t[e+3]=h*m-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Yt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Bo.copy(this).projectOnVector(t),this.sub(Bo)}reflect(t){return this.sub(Bo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bo=new O,yl=new Fe,zt=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],x=s[0],g=s[3],p=s[6],T=s[1],S=s[4],M=s[7],y=s[2],E=s[5],A=s[8];return r[0]=a*x+o*T+l*y,r[3]=a*g+o*S+l*E,r[6]=a*p+o*M+l*A,r[1]=c*x+h*T+u*y,r[4]=c*g+h*S+u*E,r[7]=c*p+h*M+u*A,r[2]=d*x+f*T+m*y,r[5]=d*g+f*S+m*E,r[8]=d*p+f*M+m*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,m=e*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Vo.makeScale(t,e)),this}rotate(t){return this.premultiply(Vo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Vo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Vo=new zt;function Fc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ys(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Lh(){let i=Ys("canvas");return i.style.display="block",i}var vl={};function ds(i){i in vl||(vl[i]=!0,console.warn(i))}function kh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ml=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bl=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sf(){let i={enabled:!0,workingColorSpace:Pi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ie&&(s.r=Hn(s.r),s.g=Hn(s.g),s.b=Hn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ie&&(s.r=us(s.r),s.g=us(s.g),s.b=us(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zn?Xs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ds("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ds("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Pi]:{primaries:t,whitePoint:n,transfer:Xs,toXYZ:Ml,fromXYZ:bl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:t,whitePoint:n,transfer:ie,toXYZ:Ml,fromXYZ:bl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),i}var $t=sf();function Hn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function us(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Qi,ea=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Qi===void 0&&(Qi=Ys("canvas")),Qi.width=t.width,Qi.height=t.height;let s=Qi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Qi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ys("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Hn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Hn(e[n]/255)*255):e[n]=Hn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},rf=0,ps=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=Ss(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ho(s[a].image)):r.push(Ho(s[a]))}else r=Ho(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ho(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ea.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var af=0,Go=new O,Ge=class i extends Wn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=hi,s=hi,r=He,a=kn,o=ln,l=cn,c=i.DEFAULT_ANISOTROPY,h=Zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=Ss(),this.name="",this.source=new ps(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Go).x}get height(){return this.source.getSize(Go).y}get depth(){return this.source.getSize(Go).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ac)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $r:t.x=t.x-Math.floor(t.x);break;case hi:t.x=t.x<0?0:1;break;case Qr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $r:t.y=t.y-Math.floor(t.y);break;case hi:t.y=t.y<0?0:1;break;case Qr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ge.DEFAULT_IMAGE=null;Ge.DEFAULT_MAPPING=Ac;Ge.DEFAULT_ANISOTROPY=1;var Jt=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,M=(f+1)/2,y=(p+1)/2,E=(h+d)/4,A=(u+x)/4,R=(m+g)/4;return S>M&&S>y?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=E/n,r=A/n):M>y?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=E/s,r=R/s):y<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),n=A/r,s=R/r),this.set(n,s,r,e),this}let T=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(T)<.001&&(T=1),this.x=(g-m)/T,this.y=(u-x)/T,this.z=(d-h)/T,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this.w=Yt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this.w=Yt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},na=class extends Wn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:He,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Jt(0,0,t,e),this.scissorTest=!1,this.viewport=new Jt(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Ge(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:He,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ps(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends na{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Zs=class extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=je,this.minFilter=je,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ia=class extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=je,this.minFilter=je,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var We=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Mn):Mn.fromBufferAttribute(r,a),Mn.applyMatrix4(t.matrixWorld),this.expandByPoint(Mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ar.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ar.copy(n.boundingBox)),Ar.applyMatrix4(t.matrixWorld),this.union(Ar)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mn),Mn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zs),Rr.subVectors(this.max,zs),ji.subVectors(t.a,zs),ts.subVectors(t.b,zs),es.subVectors(t.c,zs),ii.subVectors(ts,ji),si.subVectors(es,ts),Ti.subVectors(ji,es);let e=[0,-ii.z,ii.y,0,-si.z,si.y,0,-Ti.z,Ti.y,ii.z,0,-ii.x,si.z,0,-si.x,Ti.z,0,-Ti.x,-ii.y,ii.x,0,-si.y,si.x,0,-Ti.y,Ti.x,0];return!Wo(e,ji,ts,es,Rr)||(e=[1,0,0,0,1,0,0,0,1],!Wo(e,ji,ts,es,Rr))?!1:(Cr.crossVectors(ii,si),e=[Cr.x,Cr.y,Cr.z],Wo(e,ji,ts,es,Rr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Fn=[new O,new O,new O,new O,new O,new O,new O,new O],Mn=new O,Ar=new We,ji=new O,ts=new O,es=new O,ii=new O,si=new O,Ti=new O,zs=new O,Rr=new O,Cr=new O,wi=new O;function Wo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){wi.fromArray(i,r);let o=s.x*Math.abs(wi.x)+s.y*Math.abs(wi.y)+s.z*Math.abs(wi.z),l=t.dot(wi),c=e.dot(wi),h=n.dot(wi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var of=new We,Os=new O,Xo=new O,mn=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):of.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Os.subVectors(t,this.center);let e=Os.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Os,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Os.copy(t.center).add(Xo)),this.expandByPoint(Os.copy(t.center).sub(Xo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},zn=new O,qo=new O,Ir=new O,ri=new O,Yo=new O,Pr=new O,Zo=new O,Ks=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zn.copy(this.origin).addScaledVector(this.direction,e),zn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){qo.copy(t).add(e).multiplyScalar(.5),Ir.copy(e).sub(t).normalize(),ri.copy(this.origin).sub(qo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ir),o=ri.dot(this.direction),l=-ri.dot(Ir),c=ri.lengthSq(),h=Math.abs(1-a*a),u,d,f,m;if(h>0)if(u=a*l-o,d=a*o-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(qo).addScaledVector(Ir,d),f}intersectSphere(t,e){zn.subVectors(t.center,this.origin);let n=zn.dot(this.direction),s=zn.dot(zn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,zn)!==null}intersectTriangle(t,e,n,s,r){Yo.subVectors(e,t),Pr.subVectors(n,t),Zo.crossVectors(Yo,Pr);let a=this.direction.dot(Zo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ri.subVectors(this.origin,t);let l=o*this.direction.dot(Pr.crossVectors(ri,Pr));if(l<0)return null;let c=o*this.direction.dot(Yo.cross(ri));if(c<0||l+c>a)return null;let h=-o*ri.dot(Zo);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ft=class i{constructor(t,e,n,s,r,a,o,l,c,h,u,d,f,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,f,m,x,g)}set(t,e,n,s,r,a,o,l,c,h,u,d,f,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ns.setFromMatrixColumn(t,0).length(),r=1/ns.setFromMatrixColumn(t,1).length(),a=1/ns.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,m=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+m*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,m=c*h,x=c*u;e[0]=d+x*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,m=c*h,x=c*u;e[0]=d-x*o,e[4]=-a*u,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,m=o*h,x=o*u;e[0]=l*h,e[4]=m*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=x-d*u,e[8]=m*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+m,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*l,f=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=a*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cf,t,lf)}lookAt(t,e,n){let s=this.elements;return sn.subVectors(t,e),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),ai.crossVectors(n,sn),ai.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),ai.crossVectors(n,sn)),ai.normalize(),Lr.crossVectors(sn,ai),s[0]=ai.x,s[4]=Lr.x,s[8]=sn.x,s[1]=ai.y,s[5]=Lr.y,s[9]=sn.y,s[2]=ai.z,s[6]=Lr.z,s[10]=sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],T=n[3],S=n[7],M=n[11],y=n[15],E=s[0],A=s[4],R=s[8],_=s[12],v=s[1],C=s[5],k=s[9],N=s[13],L=s[2],F=s[6],D=s[10],G=s[14],U=s[3],$=s[7],et=s[11],tt=s[15];return r[0]=a*E+o*v+l*L+c*U,r[4]=a*A+o*C+l*F+c*$,r[8]=a*R+o*k+l*D+c*et,r[12]=a*_+o*N+l*G+c*tt,r[1]=h*E+u*v+d*L+f*U,r[5]=h*A+u*C+d*F+f*$,r[9]=h*R+u*k+d*D+f*et,r[13]=h*_+u*N+d*G+f*tt,r[2]=m*E+x*v+g*L+p*U,r[6]=m*A+x*C+g*F+p*$,r[10]=m*R+x*k+g*D+p*et,r[14]=m*_+x*N+g*G+p*tt,r[3]=T*E+S*v+M*L+y*U,r[7]=T*A+S*C+M*F+y*$,r[11]=T*R+S*k+M*D+y*et,r[15]=T*_+S*N+M*G+y*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*f-n*l*f)+x*(+e*l*f-e*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+g*(+e*c*u-e*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+p*(-s*o*h-e*l*u+e*o*d+s*a*u-n*a*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],x=t[13],g=t[14],p=t[15],T=u*g*c-x*d*c+x*l*f-o*g*f-u*l*p+o*d*p,S=m*d*c-h*g*c-m*l*f+a*g*f+h*l*p-a*d*p,M=h*x*c-m*u*c+m*o*f-a*x*f-h*o*p+a*u*p,y=m*u*l-h*x*l-m*o*d+a*x*d+h*o*g-a*u*g,E=e*T+n*S+s*M+r*y;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return t[0]=T*A,t[1]=(x*d*r-u*g*r-x*s*f+n*g*f+u*s*p-n*d*p)*A,t[2]=(o*g*r-x*l*r+x*s*c-n*g*c-o*s*p+n*l*p)*A,t[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*f-n*l*f)*A,t[4]=S*A,t[5]=(h*g*r-m*d*r+m*s*f-e*g*f-h*s*p+e*d*p)*A,t[6]=(m*l*r-a*g*r-m*s*c+e*g*c+a*s*p-e*l*p)*A,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*f+e*l*f)*A,t[8]=M*A,t[9]=(m*u*r-h*x*r-m*n*f+e*x*f+h*n*p-e*u*p)*A,t[10]=(a*x*r-m*o*r+m*n*c-e*x*c-a*n*p+e*o*p)*A,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*f-e*o*f)*A,t[12]=y*A,t[13]=(h*x*s-m*u*s+m*n*d-e*x*d-h*n*g+e*u*g)*A,t[14]=(m*o*s-a*x*s-m*n*l+e*x*l+a*n*g-e*o*g)*A,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*d+e*o*d)*A,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,m=r*u,x=a*h,g=a*u,p=o*u,T=l*c,S=l*h,M=l*u,y=n.x,E=n.y,A=n.z;return s[0]=(1-(x+p))*y,s[1]=(f+M)*y,s[2]=(m-S)*y,s[3]=0,s[4]=(f-M)*E,s[5]=(1-(d+p))*E,s[6]=(g+T)*E,s[7]=0,s[8]=(m+S)*A,s[9]=(g-T)*A,s[10]=(1-(d+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ns.set(s[0],s[1],s[2]).length(),a=ns.set(s[4],s[5],s[6]).length(),o=ns.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],bn.copy(this);let c=1/r,h=1/a,u=1/o;return bn.elements[0]*=c,bn.elements[1]*=c,bn.elements[2]*=c,bn.elements[4]*=h,bn.elements[5]*=h,bn.elements[6]*=h,bn.elements[8]*=u,bn.elements[9]*=u,bn.elements[10]*=u,e.setFromRotationMatrix(bn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Tn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),m,x;if(l)m=r/(a-r),x=a*r/(a-r);else if(o===Tn)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===qs)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Tn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),m,x;if(l)m=1/(a-r),x=a/(a-r);else if(o===Tn)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===qs)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ns=new O,bn=new Ft,cf=new O(0,0,0),lf=new O(1,1,1),ai=new O,Lr=new O,sn=new O,Sl=new Ft,Tl=new Fe,Xe=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Yt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Sl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Sl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Tl.setFromEuler(this),this.setFromQuaternion(Tl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xe.DEFAULT_ORDER="XYZ";var Js=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},hf=0,wl=new O,is=new Fe,On=new Ft,kr=new O,Bs=new O,uf=new O,ff=new Fe,El=new O(1,0,0),Al=new O(0,1,0),Rl=new O(0,0,1),Cl={type:"added"},df={type:"removed"},ss={type:"childadded",child:null},Ko={type:"childremoved",child:null},ze=class i extends Wn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=Ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new Xe,n=new Fe,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ft},normalMatrix:{value:new zt}}),this.matrix=new Ft,this.matrixWorld=new Ft,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Js,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return is.setFromAxisAngle(t,e),this.quaternion.multiply(is),this}rotateOnWorldAxis(t,e){return is.setFromAxisAngle(t,e),this.quaternion.premultiply(is),this}rotateX(t){return this.rotateOnAxis(El,t)}rotateY(t){return this.rotateOnAxis(Al,t)}rotateZ(t){return this.rotateOnAxis(Rl,t)}translateOnAxis(t,e){return wl.copy(t).applyQuaternion(this.quaternion),this.position.add(wl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(El,t)}translateY(t){return this.translateOnAxis(Al,t)}translateZ(t){return this.translateOnAxis(Rl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?kr.copy(t):kr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(Bs,kr,this.up):On.lookAt(kr,Bs,this.up),this.quaternion.setFromRotationMatrix(On),s&&(On.extractRotation(s.matrixWorld),is.setFromRotationMatrix(On),this.quaternion.premultiply(is.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Cl),ss.child=t,this.dispatchEvent(ss),ss.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(df),Ko.child=t,this.dispatchEvent(Ko),Ko.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),On.multiply(t.parent.matrixWorld)),t.applyMatrix4(On),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Cl),ss.child=t,this.dispatchEvent(ss),ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,t,uf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,ff,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};ze.DEFAULT_UP=new O(0,1,0);ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Sn=new O,Bn=new O,Jo=new O,Vn=new O,rs=new O,as=new O,Il=new O,$o=new O,Qo=new O,jo=new O,tc=new Jt,ec=new Jt,nc=new Jt,li=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Sn.subVectors(t,e),s.cross(Sn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Sn.subVectors(s,e),Bn.subVectors(n,e),Jo.subVectors(t,e);let a=Sn.dot(Sn),o=Sn.dot(Bn),l=Sn.dot(Jo),c=Bn.dot(Bn),h=Bn.dot(Jo),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vn.x),l.addScaledVector(a,Vn.y),l.addScaledVector(o,Vn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return tc.setScalar(0),ec.setScalar(0),nc.setScalar(0),tc.fromBufferAttribute(t,e),ec.fromBufferAttribute(t,n),nc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(tc,r.x),a.addScaledVector(ec,r.y),a.addScaledVector(nc,r.z),a}static isFrontFacing(t,e,n,s){return Sn.subVectors(n,e),Bn.subVectors(t,e),Sn.cross(Bn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Sn.subVectors(this.c,this.b),Bn.subVectors(this.a,this.b),Sn.cross(Bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;rs.subVectors(s,n),as.subVectors(r,n),$o.subVectors(t,n);let l=rs.dot($o),c=as.dot($o);if(l<=0&&c<=0)return e.copy(n);Qo.subVectors(t,s);let h=rs.dot(Qo),u=as.dot(Qo);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(rs,a);jo.subVectors(t,r);let f=rs.dot(jo),m=as.dot(jo);if(m>=0&&f<=m)return e.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(as,o);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return Il.subVectors(r,s),o=(u-h)/(u-h+(f-m)),e.copy(s).addScaledVector(Il,o);let p=1/(g+x+d);return a=x*p,o=d*p,e.copy(n).addScaledVector(rs,a).addScaledVector(as,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Dh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},Dr={h:0,s:0,l:0};function ic(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ct=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=an){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$t.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=$t.workingColorSpace){return this.r=t,this.g=e,this.b=n,$t.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=$t.workingColorSpace){if(t=nf(t,1),e=Yt(e,0,1),n=Yt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ic(a,r,t+1/3),this.g=ic(a,r,t),this.b=ic(a,r,t-1/3)}return $t.colorSpaceToWorking(this,s),this}setStyle(t,e=an){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=an){let n=Dh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hn(t.r),this.g=Hn(t.g),this.b=Hn(t.b),this}copyLinearToSRGB(t){return this.r=us(t.r),this.g=us(t.g),this.b=us(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=an){return $t.workingToColorSpace(Ue.copy(this),t),Math.round(Yt(Ue.r*255,0,255))*65536+Math.round(Yt(Ue.g*255,0,255))*256+Math.round(Yt(Ue.b*255,0,255))}getHexString(t=an){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$t.workingColorSpace){$t.workingToColorSpace(Ue.copy(this),e);let n=Ue.r,s=Ue.g,r=Ue.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=$t.workingColorSpace){return $t.workingToColorSpace(Ue.copy(this),e),t.r=Ue.r,t.g=Ue.g,t.b=Ue.b,t}getStyle(t=an){$t.workingToColorSpace(Ue.copy(this),t);let e=Ue.r,n=Ue.g,s=Ue.b;return t!==an?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(oi),this.setHSL(oi.h+t,oi.s+e,oi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(oi),t.getHSL(Dr);let n=Oo(oi.h,Dr.h,e),s=Oo(oi.s,Dr.s,e),r=Oo(oi.l,Dr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ue=new Ct;Ct.NAMES=Dh;var pf=0,Li=class extends Wn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=Ss(),this.name="",this.type="Material",this.blending=Ci,this.side=Gn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kr,this.blendDst=Jr,this.blendEquation=In,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=Ii,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ri,this.stencilZFail=Ri,this.stencilZPass=Ri,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ci&&(n.blending=this.blending),this.side!==Gn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Kr&&(n.blendSrc=this.blendSrc),this.blendDst!==Jr&&(n.blendDst=this.blendDst),this.blendEquation!==In&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ii&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ri&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ri&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ri&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},$s=class extends Li{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xe,this.combine=Ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Se=new O,Ur=new Kt,mf=0,oe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=_c,this.updateRanges=[],this.gpuType=gn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ur.fromBufferAttribute(this,e),Ur.applyMatrix3(t),this.setXY(e,Ur.x,Ur.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Fs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Qe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Fs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Fs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Fs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Fs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),n=Qe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),n=Qe(n,this.array),s=Qe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),n=Qe(n,this.array),s=Qe(s,this.array),r=Qe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==_c&&(t.usage=this.usage),t}};var Qs=class extends oe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var js=class extends oe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Cn=class extends oe{constructor(t,e,n){super(new Float32Array(t),e,n)}},gf=0,dn=new Ft,sc=new ze,os=new O,rn=new We,Vs=new We,Ie=new O,qe=class i extends Wn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=Ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Fc(t)?js:Qs)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return dn.makeRotationFromQuaternion(t),this.applyMatrix4(dn),this}rotateX(t){return dn.makeRotationX(t),this.applyMatrix4(dn),this}rotateY(t){return dn.makeRotationY(t),this.applyMatrix4(dn),this}rotateZ(t){return dn.makeRotationZ(t),this.applyMatrix4(dn),this}translate(t,e,n){return dn.makeTranslation(t,e,n),this.applyMatrix4(dn),this}scale(t,e,n){return dn.makeScale(t,e,n),this.applyMatrix4(dn),this}lookAt(t){return sc.lookAt(t),sc.updateMatrix(),this.applyMatrix4(sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Cn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new We);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ie.addVectors(this.boundingBox.min,rn.min),this.boundingBox.expandByPoint(Ie),Ie.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(Ie)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(rn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Vs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ie.addVectors(rn.min,Vs.min),rn.expandByPoint(Ie),Ie.addVectors(rn.max,Vs.max),rn.expandByPoint(Ie)):(rn.expandByPoint(Vs.min),rn.expandByPoint(Vs.max))}rn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ie.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ie));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ie.fromBufferAttribute(o,c),l&&(os.fromBufferAttribute(t,c),Ie.add(os)),s=Math.max(s,n.distanceToSquared(Ie))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new oe(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<n.count;R++)o[R]=new O,l[R]=new O;let c=new O,h=new O,u=new O,d=new Kt,f=new Kt,m=new Kt,x=new O,g=new O;function p(R,_,v){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,_),u.fromBufferAttribute(n,v),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,_),m.fromBufferAttribute(r,v),h.sub(c),u.sub(c),f.sub(d),m.sub(d);let C=1/(f.x*m.y-m.x*f.y);isFinite(C)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(C),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(C),o[R].add(x),o[_].add(x),o[v].add(x),l[R].add(g),l[_].add(g),l[v].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let R=0,_=T.length;R<_;++R){let v=T[R],C=v.start,k=v.count;for(let N=C,L=C+k;N<L;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let S=new O,M=new O,y=new O,E=new O;function A(R){y.fromBufferAttribute(s,R),E.copy(y);let _=o[R];S.copy(_),S.sub(y.multiplyScalar(y.dot(_))).normalize(),M.crossVectors(E,_);let C=M.dot(l[R])<0?-1:1;a.setXYZW(R,S.x,S.y,S.z,C)}for(let R=0,_=T.length;R<_;++R){let v=T[R],C=v.start,k=v.count;for(let N=C,L=C+k;N<L;N+=3)A(t.getX(N+0)),A(t.getX(N+1)),A(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new oe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O,u=new O;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ie.fromBufferAttribute(t,e),Ie.normalize(),t.setXYZ(e,Ie.x,Ie.y,Ie.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new oe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pl=new Ft,Ei=new Ks,Nr=new mn,Ll=new O,Fr=new O,zr=new O,Or=new O,rc=new O,Br=new O,kl=new O,Vr=new O,ce=class extends ze{constructor(t=new qe,e=new $s){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Br.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(rc.fromBufferAttribute(u,t),a?Br.addScaledVector(rc,h):Br.addScaledVector(rc.sub(e),h))}e.add(Br)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Nr.copy(n.boundingSphere),Nr.applyMatrix4(r),Ei.copy(t.ray).recast(t.near),!(Nr.containsPoint(Ei.origin)===!1&&(Ei.intersectSphere(Nr,Ll)===null||Ei.origin.distanceToSquared(Ll)>(t.far-t.near)**2))&&(Pl.copy(r).invert(),Ei.copy(t.ray).applyMatrix4(Pl),!(n.boundingBox!==null&&Ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ei)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=a[g.materialIndex],T=Math.max(g.start,f.start),S=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let M=T,y=S;M<y;M+=3){let E=o.getX(M),A=o.getX(M+1),R=o.getX(M+2);s=Hr(this,p,t,n,c,h,u,E,A,R),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let T=o.getX(g),S=o.getX(g+1),M=o.getX(g+2);s=Hr(this,a,t,n,c,h,u,T,S,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=a[g.materialIndex],T=Math.max(g.start,f.start),S=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let M=T,y=S;M<y;M+=3){let E=M,A=M+1,R=M+2;s=Hr(this,p,t,n,c,h,u,E,A,R),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let T=g,S=g+1,M=g+2;s=Hr(this,a,t,n,c,h,u,T,S,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function xf(i,t,e,n,s,r,a,o){let l;if(t.side===Ye?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Gn,o),l===null)return null;Vr.copy(o),Vr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Vr);return c<e.near||c>e.far?null:{distance:c,point:Vr.clone(),object:i}}function Hr(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Fr),i.getVertexPosition(l,zr),i.getVertexPosition(c,Or);let h=xf(i,t,e,n,Fr,zr,Or,kl);if(h){let u=new O;li.getBarycoord(kl,Fr,zr,Or,u),s&&(h.uv=li.getInterpolatedAttribute(s,o,l,c,u,new Kt)),r&&(h.uv1=li.getInterpolatedAttribute(r,o,l,c,u,new Kt)),a&&(h.normal=li.getInterpolatedAttribute(a,o,l,c,u,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new O,materialIndex:0};li.getNormal(Fr,zr,Or,d.normal),h.face=d,h.barycoord=u}return h}var ms=class i extends qe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Cn(c,3)),this.setAttribute("normal",new Cn(h,3)),this.setAttribute("uv",new Cn(u,2));function m(x,g,p,T,S,M,y,E,A,R,_){let v=M/A,C=y/R,k=M/2,N=y/2,L=E/2,F=A+1,D=R+1,G=0,U=0,$=new O;for(let et=0;et<D;et++){let tt=et*C-N;for(let mt=0;mt<F;mt++){let _t=mt*v-k;$[x]=_t*T,$[g]=tt*S,$[p]=L,c.push($.x,$.y,$.z),$[x]=0,$[g]=0,$[p]=E>0?1:-1,h.push($.x,$.y,$.z),u.push(mt/A),u.push(1-et/R),G+=1}}for(let et=0;et<R;et++)for(let tt=0;tt<A;tt++){let mt=d+tt+F*et,_t=d+tt+F*(et+1),Et=d+(tt+1)+F*(et+1),Lt=d+(tt+1)+F*et;l.push(mt,_t,Lt),l.push(_t,Et,Lt),U+=6}o.addGroup(f,U,_),f+=U,d+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Vi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Oe(i){let t={};for(let e=0;e<i.length;e++){let n=Vi(i[e]);for(let s in n)t[s]=n[s]}return t}function _f(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function zc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$t.workingColorSpace}var po={clone:Vi,merge:Oe},yf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,be=class extends Li{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yf,this.fragmentShader=vf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vi(t.uniforms),this.uniformsGroups=_f(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ki=class extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ft,this.projectionMatrix=new Ft,this.projectionMatrixInverse=new Ft,this.coordinateSystem=Tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ci=new O,Dl=new Kt,Ul=new Kt,Ne=class extends ki{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ta*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(zo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ta*2*Math.atan(Math.tan(zo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ci.x,ci.y).multiplyScalar(-t/ci.z),ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ci.x,ci.y).multiplyScalar(-t/ci.z)}getViewSize(t,e){return this.getViewBounds(t,Dl,Ul),e.subVectors(Ul,Dl)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(zo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},cs=-90,ls=1,sa=class extends ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ne(cs,ls,t,e);s.layers=this.layers,this.add(s);let r=new Ne(cs,ls,t,e);r.layers=this.layers,this.add(r);let a=new Ne(cs,ls,t,e);a.layers=this.layers,this.add(a);let o=new Ne(cs,ls,t,e);o.layers=this.layers,this.add(o);let l=new Ne(cs,ls,t,e);l.layers=this.layers,this.add(l);let c=new Ne(cs,ls,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Tn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===qs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},tr=class extends Ge{constructor(t=[],e=Oi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ra=class extends pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new tr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ms(5,5,5),r=new be({name:"CubemapFromEquirect",uniforms:Vi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ye,blending:qn});r.uniforms.tEquirect.value=e;let a=new ce(s,r),o=e.minFilter;return e.minFilter===kn&&(e.minFilter=He),new sa(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},wn=class extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},Mf={type:"move"},gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Mf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new wn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Di=class extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xe,this.environmentIntensity=1,this.environmentRotation=new Xe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Nl=new O,Fl=new Jt,zl=new Jt,bf=new O,Ol=new Ft,Gr=new O,ac=new mn,Bl=new Ft,oc=new Ks,er=class extends ce{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=dc,this.bindMatrix=new Ft,this.bindMatrixInverse=new Ft,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new We),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Gr),this.boundingBox.expandByPoint(Gr)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new mn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Gr),this.boundingSphere.expandByPoint(Gr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ac.copy(this.boundingSphere),ac.applyMatrix4(s),t.ray.intersectsSphere(ac)!==!1&&(Bl.copy(s).invert(),oc.copy(t.ray).applyMatrix4(Bl),!(this.boundingBox!==null&&oc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,oc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Jt,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===dc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===yh?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Fl.fromBufferAttribute(s.attributes.skinIndex,t),zl.fromBufferAttribute(s.attributes.skinWeight,t),Nl.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=zl.getComponent(r);if(a!==0){let o=Fl.getComponent(r);Ol.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(bf.copy(Nl).applyMatrix4(Ol),a)}}return e.applyMatrix4(this.bindMatrixInverse)}},xs=class extends ze{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ui=class extends Ge{constructor(t=null,e=1,n=1,s,r,a,o,l,c=je,h=je,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Vl=new Ft,Sf=new Ft,nr=class i{constructor(t=[],e=[]){this.uuid=Ss(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ft)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Ft;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Sf;Vl.multiplyMatrices(o,e[r]),Vl.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Ui(e,t,t,ln,gn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new xs),this.bones.push(a),this.boneInverses.push(new Ft().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},Xn=class extends oe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},hs=new Ft,Hl=new Ft,Wr=[],Gl=new We,Tf=new Ft,Hs=new ce,Gs=new mn,_s=class extends ce{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Xn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Tf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new We),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,hs),Gl.copy(t.boundingBox).applyMatrix4(hs),this.boundingBox.union(Gl)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new mn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,hs),Gs.copy(t.boundingSphere).applyMatrix4(hs),this.boundingSphere.union(Gs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Hs.geometry=this.geometry,Hs.material=this.material,Hs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gs.copy(this.boundingSphere),Gs.applyMatrix4(n),t.ray.intersectsSphere(Gs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,hs),Hl.multiplyMatrices(n,hs),Hs.matrixWorld=Hl,Hs.raycast(t,Wr);for(let a=0,o=Wr.length;a<o;a++){let l=Wr[a];l.instanceId=r,l.object=this,e.push(l)}Wr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Xn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ui(new Float32Array(s*this.count),s,this.count,Ua,gn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},cc=new O,wf=new O,Ef=new zt,Rn=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=cc.subVectors(n,e).cross(wf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(cc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ef.getNormalMatrix(t),s=this.coplanarPoint(cc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ai=new mn,Af=new Kt(.5,.5),Xr=new O,ys=class{constructor(t=new Rn,e=new Rn,n=new Rn,s=new Rn,r=new Rn,a=new Rn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Tn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],x=r[9],g=r[10],p=r[11],T=r[12],S=r[13],M=r[14],y=r[15];if(s[0].setComponents(c-a,f-h,p-m,y-T).normalize(),s[1].setComponents(c+a,f+h,p+m,y+T).normalize(),s[2].setComponents(c+o,f+u,p+x,y+S).normalize(),s[3].setComponents(c-o,f-u,p-x,y-S).normalize(),n)s[4].setComponents(l,d,g,M).normalize(),s[5].setComponents(c-l,f-d,p-g,y-M).normalize();else if(s[4].setComponents(c-l,f-d,p-g,y-M).normalize(),e===Tn)s[5].setComponents(c+l,f+d,p+g,y+M).normalize();else if(e===qs)s[5].setComponents(l,d,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ai.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ai.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ai)}intersectsSprite(t){Ai.center.set(0,0,0);let e=Af.distanceTo(t.center);return Ai.radius=.7071067811865476+e,Ai.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ai)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Xr.x=s.normal.x>0?t.max.x:t.min.x,Xr.y=s.normal.y>0?t.max.y:t.min.y,Xr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Xr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ir=class extends Ge{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},sr=class extends Ge{constructor(t,e,n=di,s,r,a,o=je,l=je,c,h=fs,u=1){if(h!==fs&&h!==bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ps(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},rr=class extends Ge{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var aa=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Kt:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new O,s=[],r=[],a=[],o=new O,l=new Ft;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new O)}r[0]=new O,a[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Yt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Yt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function Oc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var qr=new O,lc=new Oc,hc=new Oc,uc=new Oc,ar=class extends aa{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new O){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(qr.subVectors(s[0],s[1]).add(s[0]),c=qr);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(qr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=qr),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),lc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,x,g),hc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,x,g),uc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(lc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),hc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),uc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(lc.calc(l),hc.calc(l),uc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var Pn=class i extends qe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let T=p*d-a;for(let S=0;S<c;S++){let M=S*u-r;m.push(M,-T,0),x.push(0,0,1),g.push(S/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let T=0;T<o;T++){let S=T+c*p,M=T+c*(p+1),y=T+1+c*(p+1),E=T+1+c*p;f.push(S,M,E),f.push(M,y,E)}this.setIndex(f),this.setAttribute("position",new Cn(m,3)),this.setAttribute("normal",new Cn(x,3)),this.setAttribute("uv",new Cn(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var oa=class extends Li{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ca=class extends Li{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Yr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Rf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ni=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},la=class extends Ni{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pc,endingEnd:pc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case mc:r=t,o=2*e-n;break;case gc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case mc:a=t,l=2*n-e;break;case gc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,T=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,S=(-1-f)*g+(1.5+f)*x+.5*m,M=f*g-f*x;for(let y=0;y!==o;++y)r[y]=p*a[h+y]+T*a[c+y]+S*a[l+y]+M*a[u+y];return r}},ha=class extends Ni{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},ua=class extends Ni{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},on=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Yr(e,this.TimeBufferType),this.values=Yr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Yr(t.times,Array),values:Yr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ua(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ha(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new la(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ws:e=this.InterpolantFactoryMethodDiscrete;break;case jr:e=this.InterpolantFactoryMethodLinear;break;case Zr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ws;case this.InterpolantFactoryMethodLinear:return jr;case this.InterpolantFactoryMethodSmooth:return Zr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Rf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Zr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let x=e[u+m];if(x!==e[d+m]||x!==e[f+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};on.prototype.ValueTypeName="";on.prototype.TimeBufferType=Float32Array;on.prototype.ValueBufferType=Float32Array;on.prototype.DefaultInterpolation=jr;var ui=class extends on{constructor(t,e,n){super(t,e,n)}};ui.prototype.ValueTypeName="bool";ui.prototype.ValueBufferType=Array;ui.prototype.DefaultInterpolation=Ws;ui.prototype.InterpolantFactoryMethodLinear=void 0;ui.prototype.InterpolantFactoryMethodSmooth=void 0;var fa=class extends on{constructor(t,e,n,s){super(t,e,n,s)}};fa.prototype.ValueTypeName="color";var da=class extends on{constructor(t,e,n,s){super(t,e,n,s)}};da.prototype.ValueTypeName="number";var pa=class extends Ni{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Fe.slerpFlat(r,0,a,c-o,a,c,l);return r}},or=class extends on{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new pa(this.times,this.values,this.getValueSize(),t)}};or.prototype.ValueTypeName="quaternion";or.prototype.InterpolantFactoryMethodSmooth=void 0;var fi=class extends on{constructor(t,e,n){super(t,e,n)}};fi.prototype.ValueTypeName="string";fi.prototype.ValueBufferType=Array;fi.prototype.DefaultInterpolation=Ws;fi.prototype.InterpolantFactoryMethodLinear=void 0;fi.prototype.InterpolantFactoryMethodSmooth=void 0;var ma=class extends on{constructor(t,e,n,s){super(t,e,n,s)}};ma.prototype.ValueTypeName="vector";var ga=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Uh=new ga,xa=class{constructor(t){this.manager=t!==void 0?t:Uh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};xa.DEFAULT_MATERIAL_NAME="__DEFAULT";var _a=class extends ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ct(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var fc=new Ft,Wl=new O,Xl=new O,yc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Kt(512,512),this.mapType=cn,this.map=null,this.mapPass=null,this.matrix=new Ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ys,this._frameExtents=new Kt(1,1),this._viewportCount=1,this._viewports=[new Jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Wl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wl),Xl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xl),e.updateMatrixWorld(),fc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(fc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var cr=class extends ki{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},vc=class extends yc{constructor(){super(new cr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},lr=class extends _a{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.shadow=new vc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ya=class extends Ne{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Bc="\\[\\]\\.:\\/",Cf=new RegExp("["+Bc+"]","g"),Vc="[^"+Bc+"]",If="[^"+Bc.replace("\\.","")+"]",Pf=/((?:WC+[\/:])*)/.source.replace("WC",Vc),Lf=/(WCOD+)?/.source.replace("WCOD",If),kf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vc),Df=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vc),Uf=new RegExp("^"+Pf+Lf+kf+Df+"$"),Nf=["material","materials","bones","map"],Mc=class{constructor(t,e,n){let s=n||fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},fe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Cf,"")}static parseTrackName(t){let e=Uf.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Nf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fe.Composite=Mc;fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};fe.prototype.GetterByBindingType=[fe.prototype._getValue_direct,fe.prototype._getValue_array,fe.prototype._getValue_arrayElement,fe.prototype._getValue_toArray];fe.prototype.SetterByBindingTypeAndVersioning=[[fe.prototype._setValue_direct,fe.prototype._setValue_direct_setNeedsUpdate,fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_array,fe.prototype._setValue_array_setNeedsUpdate,fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_arrayElement,fe.prototype._setValue_arrayElement_setNeedsUpdate,fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_fromArray,fe.prototype._setValue_fromArray_setNeedsUpdate,fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tx=new Float32Array(1);function Hc(i,t,e,n){let s=Ff(n);switch(e){case Lc:return i*t;case Ua:return i*t/s.components*s.byteLength;case Na:return i*t/s.components*s.byteLength;case Dc:return i*t*2/s.components*s.byteLength;case Fa:return i*t*2/s.components*s.byteLength;case kc:return i*t*3/s.components*s.byteLength;case ln:return i*t*4/s.components*s.byteLength;case za:return i*t*4/s.components*s.byteLength;case fr:case dr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case pr:case mr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ba:case Ha:return Math.max(i,16)*Math.max(t,8)/4;case Oa:case Va:return Math.max(i,8)*Math.max(t,8)/2;case Ga:case Wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ya:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Za:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ja:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case $a:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ja:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case to:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case eo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case no:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case io:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case so:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ro:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ao:case oo:case co:return Math.ceil(i/4)*Math.ceil(t/4)*16;case lo:case ho:return Math.ceil(i/4)*Math.ceil(t/4)*8;case uo:case fo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ff(i){switch(i){case cn:case Rc:return{byteLength:1,components:1};case vs:case Cc:case pi:return{byteLength:2,components:1};case ka:case Da:return{byteLength:2,components:4};case di:case La:case gn:return{byteLength:4,components:1};case Ic:case Pc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function ru(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Of(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],x=u[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let x=u[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Bf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vf=`#ifdef USE_ALPHAHASH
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
#endif`,Hf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qf=`#ifdef USE_AOMAP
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
#endif`,Yf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zf=`#ifdef USE_BATCHING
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
#endif`,Kf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$f=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jf=`#ifdef USE_IRIDESCENCE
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
#endif`,td=`#ifdef USE_BUMPMAP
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
#endif`,ed=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,id=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ad=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,od=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,cd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ld=`#define PI 3.141592653589793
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
} // validated`,hd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ud=`vec3 transformedNormal = objectNormal;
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
#endif`,fd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,md=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gd="gl_FragColor = linearToOutputTexel( gl_FragColor );",xd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_d=`#ifdef USE_ENVMAP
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
#endif`,yd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vd=`#ifdef USE_ENVMAP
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
#endif`,Md=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bd=`#ifdef USE_ENVMAP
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
#endif`,Sd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Td=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ed=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ad=`#ifdef USE_GRADIENTMAP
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
}`,Rd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Id=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pd=`uniform bool receiveShadow;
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
#endif`,Ld=`#ifdef USE_ENVMAP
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
#endif`,kd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ud=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fd=`PhysicalMaterial material;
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
#endif`,zd=`struct PhysicalMaterial {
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
}`,Od=`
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
#endif`,Bd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kd=`#if defined( USE_POINTS_UV )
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
#endif`,Jd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$d=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ep=`#ifdef USE_MORPHTARGETS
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
#endif`,np=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ip=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ap=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,op=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cp=`#ifdef USE_NORMALMAP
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
#endif`,lp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,up=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_p=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tp=`float getShadowMask() {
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
}`,wp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ep=`#ifdef USE_SKINNING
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
#endif`,Ap=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rp=`#ifdef USE_SKINNING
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
#endif`,Cp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ip=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kp=`#ifdef USE_TRANSMISSION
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
#endif`,Dp=`#ifdef USE_TRANSMISSION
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
#endif`,Up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Op=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bp=`uniform sampler2D t2D;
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
}`,Vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xp=`#include <common>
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
}`,qp=`#if DEPTH_PACKING == 3200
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
}`,Yp=`#define DISTANCE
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
}`,Zp=`#define DISTANCE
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
}`,Kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$p=`uniform float scale;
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
}`,Qp=`uniform vec3 diffuse;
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
}`,jp=`#include <common>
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
}`,tm=`uniform vec3 diffuse;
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
}`,em=`#define LAMBERT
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
}`,nm=`#define LAMBERT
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
}`,im=`#define MATCAP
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
}`,sm=`#define MATCAP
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
}`,rm=`#define NORMAL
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
}`,am=`#define NORMAL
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
}`,om=`#define PHONG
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
}`,cm=`#define PHONG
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
}`,lm=`#define STANDARD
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
}`,hm=`#define STANDARD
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
}`,um=`#define TOON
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
}`,fm=`#define TOON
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
}`,dm=`uniform float size;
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
}`,pm=`uniform vec3 diffuse;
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
}`,mm=`#include <common>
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
}`,gm=`uniform vec3 color;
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
}`,xm=`uniform float rotation;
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
}`,_m=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:Bf,alphahash_pars_fragment:Vf,alphamap_fragment:Hf,alphamap_pars_fragment:Gf,alphatest_fragment:Wf,alphatest_pars_fragment:Xf,aomap_fragment:qf,aomap_pars_fragment:Yf,batching_pars_vertex:Zf,batching_vertex:Kf,begin_vertex:Jf,beginnormal_vertex:$f,bsdfs:Qf,iridescence_fragment:jf,bumpmap_pars_fragment:td,clipping_planes_fragment:ed,clipping_planes_pars_fragment:nd,clipping_planes_pars_vertex:id,clipping_planes_vertex:sd,color_fragment:rd,color_pars_fragment:ad,color_pars_vertex:od,color_vertex:cd,common:ld,cube_uv_reflection_fragment:hd,defaultnormal_vertex:ud,displacementmap_pars_vertex:fd,displacementmap_vertex:dd,emissivemap_fragment:pd,emissivemap_pars_fragment:md,colorspace_fragment:gd,colorspace_pars_fragment:xd,envmap_fragment:_d,envmap_common_pars_fragment:yd,envmap_pars_fragment:vd,envmap_pars_vertex:Md,envmap_physical_pars_fragment:Ld,envmap_vertex:bd,fog_vertex:Sd,fog_pars_vertex:Td,fog_fragment:wd,fog_pars_fragment:Ed,gradientmap_pars_fragment:Ad,lightmap_pars_fragment:Rd,lights_lambert_fragment:Cd,lights_lambert_pars_fragment:Id,lights_pars_begin:Pd,lights_toon_fragment:kd,lights_toon_pars_fragment:Dd,lights_phong_fragment:Ud,lights_phong_pars_fragment:Nd,lights_physical_fragment:Fd,lights_physical_pars_fragment:zd,lights_fragment_begin:Od,lights_fragment_maps:Bd,lights_fragment_end:Vd,logdepthbuf_fragment:Hd,logdepthbuf_pars_fragment:Gd,logdepthbuf_pars_vertex:Wd,logdepthbuf_vertex:Xd,map_fragment:qd,map_pars_fragment:Yd,map_particle_fragment:Zd,map_particle_pars_fragment:Kd,metalnessmap_fragment:Jd,metalnessmap_pars_fragment:$d,morphinstance_vertex:Qd,morphcolor_vertex:jd,morphnormal_vertex:tp,morphtarget_pars_vertex:ep,morphtarget_vertex:np,normal_fragment_begin:ip,normal_fragment_maps:sp,normal_pars_fragment:rp,normal_pars_vertex:ap,normal_vertex:op,normalmap_pars_fragment:cp,clearcoat_normal_fragment_begin:lp,clearcoat_normal_fragment_maps:hp,clearcoat_pars_fragment:up,iridescence_pars_fragment:fp,opaque_fragment:dp,packing:pp,premultiplied_alpha_fragment:mp,project_vertex:gp,dithering_fragment:xp,dithering_pars_fragment:_p,roughnessmap_fragment:yp,roughnessmap_pars_fragment:vp,shadowmap_pars_fragment:Mp,shadowmap_pars_vertex:bp,shadowmap_vertex:Sp,shadowmask_pars_fragment:Tp,skinbase_vertex:wp,skinning_pars_vertex:Ep,skinning_vertex:Ap,skinnormal_vertex:Rp,specularmap_fragment:Cp,specularmap_pars_fragment:Ip,tonemapping_fragment:Pp,tonemapping_pars_fragment:Lp,transmission_fragment:kp,transmission_pars_fragment:Dp,uv_pars_fragment:Up,uv_pars_vertex:Np,uv_vertex:Fp,worldpos_vertex:zp,background_vert:Op,background_frag:Bp,backgroundCube_vert:Vp,backgroundCube_frag:Hp,cube_vert:Gp,cube_frag:Wp,depth_vert:Xp,depth_frag:qp,distanceRGBA_vert:Yp,distanceRGBA_frag:Zp,equirect_vert:Kp,equirect_frag:Jp,linedashed_vert:$p,linedashed_frag:Qp,meshbasic_vert:jp,meshbasic_frag:tm,meshlambert_vert:em,meshlambert_frag:nm,meshmatcap_vert:im,meshmatcap_frag:sm,meshnormal_vert:rm,meshnormal_frag:am,meshphong_vert:om,meshphong_frag:cm,meshphysical_vert:lm,meshphysical_frag:hm,meshtoon_vert:um,meshtoon_frag:fm,points_vert:dm,points_frag:pm,shadow_vert:mm,shadow_frag:gm,sprite_vert:xm,sprite_frag:_m},ct={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},Dn={basic:{uniforms:Oe([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:Oe([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new Ct(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:Oe([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:Oe([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:Oe([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new Ct(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:Oe([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:Oe([ct.points,ct.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:Oe([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:Oe([ct.common,ct.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:Oe([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:Oe([ct.sprite,ct.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:Oe([ct.common,ct.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:Oe([ct.lights,ct.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};Dn.physical={uniforms:Oe([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var mo={r:0,b:0,g:0},Hi=new Xe,ym=new Ft;function vm(i,t,e,n,s,r,a){let o=new Ct(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function m(S){let M=S.isScene===!0?S.background:null;return M&&M.isTexture&&(M=(S.backgroundBlurriness>0?e:t).get(M)),M}function x(S){let M=!1,y=m(S);y===null?p(o,l):y&&y.isColor&&(p(y,1),M=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(S,M){let y=m(M);y&&(y.isCubeTexture||y.mapping===hr)?(h===void 0&&(h=new ce(new ms(1,1,1),new be({name:"BackgroundCubeMaterial",uniforms:Vi(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Hi.copy(M.backgroundRotation),Hi.x*=-1,Hi.y*=-1,Hi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Hi.y*=-1,Hi.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ym.makeRotationFromEuler(Hi)),h.material.toneMapped=$t.getTransfer(y.colorSpace)!==ie,(u!==y||d!==y.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,f=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new ce(new Pn(2,2),new be({name:"BackgroundMaterial",uniforms:Vi(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=$t.getTransfer(y.colorSpace)!==ie,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,f=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,M){S.getRGB(mo,zc(i)),n.buffers.color.setClear(mo.r,mo.g,mo.b,M,a)}function T(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,M=1){o.set(S),l=M,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(o,l)},render:x,addToRenderList:g,dispose:T}}function Mm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(v,C,k,N,L){let F=!1,D=u(N,k,C);r!==D&&(r=D,c(r.object)),F=f(v,N,k,L),F&&m(v,N,k,L),L!==null&&t.update(L,i.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,M(v,C,k,N),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,C,k){let N=k.wireframe===!0,L=n[v.id];L===void 0&&(L={},n[v.id]=L);let F=L[C.id];F===void 0&&(F={},L[C.id]=F);let D=F[N];return D===void 0&&(D=d(l()),F[N]=D),D}function d(v){let C=[],k=[],N=[];for(let L=0;L<e;L++)C[L]=0,k[L]=0,N[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:k,attributeDivisors:N,object:v,attributes:{},index:null}}function f(v,C,k,N){let L=r.attributes,F=C.attributes,D=0,G=k.getAttributes();for(let U in G)if(G[U].location>=0){let et=L[U],tt=F[U];if(tt===void 0&&(U==="instanceMatrix"&&v.instanceMatrix&&(tt=v.instanceMatrix),U==="instanceColor"&&v.instanceColor&&(tt=v.instanceColor)),et===void 0||et.attribute!==tt||tt&&et.data!==tt.data)return!0;D++}return r.attributesNum!==D||r.index!==N}function m(v,C,k,N){let L={},F=C.attributes,D=0,G=k.getAttributes();for(let U in G)if(G[U].location>=0){let et=F[U];et===void 0&&(U==="instanceMatrix"&&v.instanceMatrix&&(et=v.instanceMatrix),U==="instanceColor"&&v.instanceColor&&(et=v.instanceColor));let tt={};tt.attribute=et,et&&et.data&&(tt.data=et.data),L[U]=tt,D++}r.attributes=L,r.attributesNum=D,r.index=N}function x(){let v=r.newAttributes;for(let C=0,k=v.length;C<k;C++)v[C]=0}function g(v){p(v,0)}function p(v,C){let k=r.newAttributes,N=r.enabledAttributes,L=r.attributeDivisors;k[v]=1,N[v]===0&&(i.enableVertexAttribArray(v),N[v]=1),L[v]!==C&&(i.vertexAttribDivisor(v,C),L[v]=C)}function T(){let v=r.newAttributes,C=r.enabledAttributes;for(let k=0,N=C.length;k<N;k++)C[k]!==v[k]&&(i.disableVertexAttribArray(k),C[k]=0)}function S(v,C,k,N,L,F,D){D===!0?i.vertexAttribIPointer(v,C,k,L,F):i.vertexAttribPointer(v,C,k,N,L,F)}function M(v,C,k,N){x();let L=N.attributes,F=k.getAttributes(),D=C.defaultAttributeValues;for(let G in F){let U=F[G];if(U.location>=0){let $=L[G];if($===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&($=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&($=v.instanceColor)),$!==void 0){let et=$.normalized,tt=$.itemSize,mt=t.get($);if(mt===void 0)continue;let _t=mt.buffer,Et=mt.type,Lt=mt.bytesPerElement,Y=Et===i.INT||Et===i.UNSIGNED_INT||$.gpuType===La;if($.isInterleavedBufferAttribute){let K=$.data,ht=K.stride,Rt=$.offset;if(K.isInstancedInterleavedBuffer){for(let vt=0;vt<U.locationSize;vt++)p(U.location+vt,K.meshPerAttribute);v.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let vt=0;vt<U.locationSize;vt++)g(U.location+vt);i.bindBuffer(i.ARRAY_BUFFER,_t);for(let vt=0;vt<U.locationSize;vt++)S(U.location+vt,tt/U.locationSize,Et,et,ht*Lt,(Rt+tt/U.locationSize*vt)*Lt,Y)}else{if($.isInstancedBufferAttribute){for(let K=0;K<U.locationSize;K++)p(U.location+K,$.meshPerAttribute);v.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let K=0;K<U.locationSize;K++)g(U.location+K);i.bindBuffer(i.ARRAY_BUFFER,_t);for(let K=0;K<U.locationSize;K++)S(U.location+K,tt/U.locationSize,Et,et,tt*Lt,tt/U.locationSize*K*Lt,Y)}}else if(D!==void 0){let et=D[G];if(et!==void 0)switch(et.length){case 2:i.vertexAttrib2fv(U.location,et);break;case 3:i.vertexAttrib3fv(U.location,et);break;case 4:i.vertexAttrib4fv(U.location,et);break;default:i.vertexAttrib1fv(U.location,et)}}}}T()}function y(){R();for(let v in n){let C=n[v];for(let k in C){let N=C[k];for(let L in N)h(N[L].object),delete N[L];delete C[k]}delete n[v]}}function E(v){if(n[v.id]===void 0)return;let C=n[v.id];for(let k in C){let N=C[k];for(let L in N)h(N[L].object),delete N[L];delete C[k]}delete n[v.id]}function A(v){for(let C in n){let k=n[C];if(k[v.id]===void 0)continue;let N=k[v.id];for(let L in N)h(N[L].object),delete N[L];delete k[v.id]}}function R(){_(),a=!0,r!==s&&(r=s,c(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:_,dispose:y,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:T}}function bm(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)a(c[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*d[x];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Sm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==ln&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let R=A===pi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==cn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==gn&&!R)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=m>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:T,maxVaryings:S,maxFragmentUniforms:M,vertexTextures:y,maxSamples:E}}function Tm(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Rn,o=new zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let T=r?0:n,S=T*4,M=p.clippingState||null;l.value=M,M=h(m,d,S,f);for(let y=0;y!==S;++y)M[y]=e[y];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=f+x*4,T=d.matrixWorldInverse;o.getNormalMatrix(T),(g===null||g.length<p)&&(g=new Float32Array(p));for(let S=0,M=f;S!==x;++S,M+=4)a.copy(u[S]).applyMatrix4(T,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function wm(i){let t=new WeakMap;function e(a,o){return o===Ca?a.mapping=Oi:o===Ia&&(a.mapping=Bi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ca||o===Ia)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new ra(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ws=4,Nh=[.125,.215,.35,.446,.526,.582],Xi=20,Gc=new cr,Fh=new Ct,Wc=null,Xc=0,qc=0,Yc=!1,Wi=(1+Math.sqrt(5))/2,Ts=1/Wi,zh=[new O(-Wi,Ts,0),new O(Wi,Ts,0),new O(-Ts,0,Wi),new O(Ts,0,Wi),new O(0,Wi,-Ts),new O(0,Wi,Ts),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],Em=new O,_o=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Em}=r;Wc=this._renderer.getRenderTarget(),Xc=this._renderer.getActiveCubeFace(),qc=this._renderer.getActiveMipmapLevel(),Yc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Wc,Xc,qc),this._renderer.xr.enabled=Yc,t.scissorTest=!1,go(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Oi||t.mapping===Bi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Wc=this._renderer.getRenderTarget(),Xc=this._renderer.getActiveCubeFace(),qc=this._renderer.getActiveMipmapLevel(),Yc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:He,minFilter:He,generateMipmaps:!1,type:pi,format:ln,colorSpace:Pi,depthBuffer:!1},s=Oh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Oh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Am(r)),this._blurMaterial=Rm(r,t,e)}return s}_compileMaterial(t){let e=new ce(this._lodPlanes[0],t);this._renderer.compile(e,Gc)}_sceneToCubeUV(t,e,n,s,r){let l=new Ne(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Fh),u.toneMapping=Yn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new $s({name:"PMREM.Background",side:Ye,depthWrite:!1,depthTest:!1}),g=new ce(new ms,x),p=!1,T=t.background;T?T.isColor&&(x.color.copy(T),t.background=null,p=!0):(x.color.copy(Fh),p=!0);for(let S=0;S<6;S++){let M=S%3;M===0?(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[S],r.y,r.z)):M===1?(l.up.set(0,0,c[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[S],r.z)):(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[S]));let y=this._cubeSize;go(s,M*y,S>2?y:0,y,y),u.setRenderTarget(s),p&&u.render(g,l),u.render(t,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=T}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Oi||t.mapping===Bi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ce(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;go(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Gc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=zh[(s-r-1)%zh.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ce(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Xi-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):Xi;g>Xi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Xi}`);let p=[],T=0;for(let A=0;A<Xi;++A){let R=A/x,_=Math.exp(-R*R/2);p.push(_),A===0?T+=_:A<g&&(T+=2*_)}for(let A=0;A<p.length;A++)p[A]=p[A]/T;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:S}=this;d.dTheta.value=m,d.mipInt.value=S-n;let M=this._sizeLods[s],y=3*M*(s>S-ws?s-S+ws:0),E=4*(this._cubeSize-M);go(e,y,E,3*M,2*M),l.setRenderTarget(e),l.render(u,Gc)}};function Am(i){let t=[],e=[],n=[],s=i,r=i-ws+1+Nh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-ws?l=Nh[a-i+ws-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,x=3,g=2,p=1,T=new Float32Array(x*m*f),S=new Float32Array(g*m*f),M=new Float32Array(p*m*f);for(let E=0;E<f;E++){let A=E%3*2/3-1,R=E>2?0:-1,_=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];T.set(_,x*m*E),S.set(d,g*m*E);let v=[E,E,E,E,E,E];M.set(v,p*m*E)}let y=new qe;y.setAttribute("position",new oe(T,x)),y.setAttribute("uv",new oe(S,g)),y.setAttribute("faceIndex",new oe(M,p)),t.push(y),s>ws&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Oh(i,t,e){let n=new pn(i,t,e);return n.texture.mapping=hr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function go(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Rm(i,t,e){let n=new Float32Array(Xi),s=new O(0,1,0);return new be({name:"SphericalGaussianBlur",defines:{n:Xi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:il(),fragmentShader:`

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
	`}function Cm(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Ca||l===Ia,h=l===Oi||l===Bi;if(c||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new _o(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new _o(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Im(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ds("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Pm(i,t,e,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)t.update(d[f],i.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,m=u.attributes.position,x=0;if(f!==null){let T=f.array;x=f.version;for(let S=0,M=T.length;S<M;S+=3){let y=T[S+0],E=T[S+1],A=T[S+2];d.push(y,E,E,A,A,y)}}else if(m!==void 0){let T=m.array;x=m.version;for(let S=0,M=T.length/3-1;S<M;S+=3){let y=S+0,E=S+1,A=S+2;d.push(y,E,E,A,A,y)}}else return;let g=new(Fc(d)?js:Qs)(d,1);g.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Lm(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),e.update(f,n,1)}function c(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*a,m),e.update(f,n,m))}function h(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,n,1)}function u(d,f,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,m);let p=0;for(let T=0;T<m;T++)p+=f[T]*x[T];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function km(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Dm(i,t,e){let n=new WeakMap,s=new Jt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let _=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],S=0;f===!0&&(S=1),m===!0&&(S=2),x===!0&&(S=3);let M=o.attributes.position.count*S,y=1;M>t.maxTextureSize&&(y=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let E=new Float32Array(M*y*4*u),A=new Zs(E,M,y,u);A.type=gn,A.needsUpdate=!0;let R=S*4;for(let v=0;v<u;v++){let C=g[v],k=p[v],N=T[v],L=M*y*4*v;for(let F=0;F<C.count;F++){let D=F*R;f===!0&&(s.fromBufferAttribute(C,F),E[L+D+0]=s.x,E[L+D+1]=s.y,E[L+D+2]=s.z,E[L+D+3]=0),m===!0&&(s.fromBufferAttribute(k,F),E[L+D+4]=s.x,E[L+D+5]=s.y,E[L+D+6]=s.z,E[L+D+7]=0),x===!0&&(s.fromBufferAttribute(N,F),E[L+D+8]=s.x,E[L+D+9]=s.y,E[L+D+10]=s.z,E[L+D+11]=N.itemSize===4?s.w:1)}}d={count:u,texture:A,size:new Kt(M,y)},n.set(o,d),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Um(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var au=new Ge,Hh=new sr(1,1),ou=new Zs,cu=new ia,lu=new tr,Gh=[],Wh=[],Xh=new Float32Array(16),qh=new Float32Array(9),Yh=new Float32Array(4);function As(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Gh[s];if(r===void 0&&(r=new Float32Array(s),Gh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ae(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Re(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function vo(i,t){let e=Wh[t];e===void 0&&(e=new Int32Array(t),Wh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Nm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Fm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2fv(this.addr,t),Re(e,t)}}function zm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ae(e,t))return;i.uniform3fv(this.addr,t),Re(e,t)}}function Om(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4fv(this.addr,t),Re(e,t)}}function Bm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,n))return;Yh.set(n),i.uniformMatrix2fv(this.addr,!1,Yh),Re(e,n)}}function Vm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,n))return;qh.set(n),i.uniformMatrix3fv(this.addr,!1,qh),Re(e,n)}}function Hm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,n))return;Xh.set(n),i.uniformMatrix4fv(this.addr,!1,Xh),Re(e,n)}}function Gm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Wm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2iv(this.addr,t),Re(e,t)}}function Xm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;i.uniform3iv(this.addr,t),Re(e,t)}}function qm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4iv(this.addr,t),Re(e,t)}}function Ym(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Zm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2uiv(this.addr,t),Re(e,t)}}function Km(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;i.uniform3uiv(this.addr,t),Re(e,t)}}function Jm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4uiv(this.addr,t),Re(e,t)}}function $m(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Hh.compareFunction=Uc,r=Hh):r=au,e.setTexture2D(t||r,s)}function Qm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||cu,s)}function jm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||lu,s)}function t0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ou,s)}function e0(i){switch(i){case 5126:return Nm;case 35664:return Fm;case 35665:return zm;case 35666:return Om;case 35674:return Bm;case 35675:return Vm;case 35676:return Hm;case 5124:case 35670:return Gm;case 35667:case 35671:return Wm;case 35668:case 35672:return Xm;case 35669:case 35673:return qm;case 5125:return Ym;case 36294:return Zm;case 36295:return Km;case 36296:return Jm;case 35678:case 36198:case 36298:case 36306:case 35682:return $m;case 35679:case 36299:case 36307:return Qm;case 35680:case 36300:case 36308:case 36293:return jm;case 36289:case 36303:case 36311:case 36292:return t0}}function n0(i,t){i.uniform1fv(this.addr,t)}function i0(i,t){let e=As(t,this.size,2);i.uniform2fv(this.addr,e)}function s0(i,t){let e=As(t,this.size,3);i.uniform3fv(this.addr,e)}function r0(i,t){let e=As(t,this.size,4);i.uniform4fv(this.addr,e)}function a0(i,t){let e=As(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function o0(i,t){let e=As(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function c0(i,t){let e=As(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function l0(i,t){i.uniform1iv(this.addr,t)}function h0(i,t){i.uniform2iv(this.addr,t)}function u0(i,t){i.uniform3iv(this.addr,t)}function f0(i,t){i.uniform4iv(this.addr,t)}function d0(i,t){i.uniform1uiv(this.addr,t)}function p0(i,t){i.uniform2uiv(this.addr,t)}function m0(i,t){i.uniform3uiv(this.addr,t)}function g0(i,t){i.uniform4uiv(this.addr,t)}function x0(i,t,e){let n=this.cache,s=t.length,r=vo(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||au,r[a])}function _0(i,t,e){let n=this.cache,s=t.length,r=vo(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||cu,r[a])}function y0(i,t,e){let n=this.cache,s=t.length,r=vo(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||lu,r[a])}function v0(i,t,e){let n=this.cache,s=t.length,r=vo(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ou,r[a])}function M0(i){switch(i){case 5126:return n0;case 35664:return i0;case 35665:return s0;case 35666:return r0;case 35674:return a0;case 35675:return o0;case 35676:return c0;case 5124:case 35670:return l0;case 35667:case 35671:return h0;case 35668:case 35672:return u0;case 35669:case 35673:return f0;case 5125:return d0;case 36294:return p0;case 36295:return m0;case 36296:return g0;case 35678:case 36198:case 36298:case 36306:case 35682:return x0;case 35679:case 36299:case 36307:return _0;case 35680:case 36300:case 36308:case 36293:return y0;case 36289:case 36303:case 36311:case 36292:return v0}}var Kc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=e0(e.type)}},Jc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=M0(e.type)}},$c=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Zc=/(\w+)(\])?(\[|\.)?/g;function Zh(i,t){i.seq.push(t),i.map[t.id]=t}function b0(i,t,e){let n=i.name,s=n.length;for(Zc.lastIndex=0;;){let r=Zc.exec(n),a=Zc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Zh(e,c===void 0?new Kc(o,i,t):new Jc(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new $c(o),Zh(e,u)),e=u}}}var Es=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);b0(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Kh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var S0=37297,T0=0;function w0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Jh=new zt;function E0(i){$t._getMatrix(Jh,$t.workingColorSpace,i);let t=`mat3( ${Jh.elements.map(e=>e.toFixed(4))} )`;switch($t.getTransfer(i)){case Xs:return[t,"LinearTransferOETF"];case ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function $h(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+w0(i.getShaderSource(t),o)}else return r}function A0(i,t){let e=E0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function R0(i,t){let e;switch(t){case fh:e="Linear";break;case dh:e="Reinhard";break;case ph:e="Cineon";break;case mh:e="ACESFilmic";break;case xh:e="AgX";break;case _h:e="Neutral";break;case gh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var xo=new O;function C0(){$t.getLuminanceCoefficients(xo);let i=xo.x.toFixed(4),t=xo.y.toFixed(4),e=xo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function I0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gr).join(`
`)}function P0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function L0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function gr(i){return i!==""}function Qh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function jh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var k0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qc(i){return i.replace(k0,U0)}var D0=new Map;function U0(i,t){let e=Wt[t];if(e===void 0){let n=D0.get(t);if(n!==void 0)e=Wt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Qc(e)}var N0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tu(i){return i.replace(N0,F0)}function F0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function eu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function z0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Sc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===va?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ln&&(t="SHADOWMAP_TYPE_VSM"),t}function O0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Oi:case Bi:t="ENVMAP_TYPE_CUBE";break;case hr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function B0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Bi:t="ENVMAP_MODE_REFRACTION";break}return t}function V0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ec:t="ENVMAP_BLENDING_MULTIPLY";break;case hh:t="ENVMAP_BLENDING_MIX";break;case uh:t="ENVMAP_BLENDING_ADD";break}return t}function H0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function G0(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=z0(e),c=O0(e),h=B0(e),u=V0(e),d=H0(e),f=I0(e),m=P0(r),x=s.createProgram(),g,p,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(gr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(gr).join(`
`),p.length>0&&(p+=`
`)):(g=[eu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gr).join(`
`),p=[eu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yn?"#define TONE_MAPPING":"",e.toneMapping!==Yn?Wt.tonemapping_pars_fragment:"",e.toneMapping!==Yn?R0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,A0("linearToOutputTexel",e.outputColorSpace),C0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(gr).join(`
`)),a=Qc(a),a=Qh(a,e),a=jh(a,e),o=Qc(o),o=Qh(o,e),o=jh(o,e),a=tu(a),o=tu(o),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Nc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=T+g+a,M=T+p+o,y=Kh(s,s.VERTEX_SHADER,S),E=Kh(s,s.FRAGMENT_SHADER,M);s.attachShader(x,y),s.attachShader(x,E),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(C){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(x)||"",N=s.getShaderInfoLog(y)||"",L=s.getShaderInfoLog(E)||"",F=k.trim(),D=N.trim(),G=L.trim(),U=!0,$=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,y,E);else{let et=$h(s,y,"vertex"),tt=$h(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+F+`
`+et+`
`+tt)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(D===""||G==="")&&($=!1);$&&(C.diagnostics={runnable:U,programLog:F,vertexShader:{log:D,prefix:g},fragmentShader:{log:G,prefix:p}})}s.deleteShader(y),s.deleteShader(E),R=new Es(s,x),_=L0(s,x)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let _;this.getAttributes=function(){return _===void 0&&A(this),_};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,S0)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=T0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=y,this.fragmentShader=E,this}var W0=0,jc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new tl(t),e.set(t,n)),n}},tl=class{constructor(t){this.id=W0++,this.code=t,this.usedTimes=0}};function X0(i,t,e,n,s,r,a){let o=new Js,l=new jc,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return c.add(_),_===0?"uv":`uv${_}`}function g(_,v,C,k,N){let L=k.fog,F=N.geometry,D=_.isMeshStandardMaterial?k.environment:null,G=(_.isMeshStandardMaterial?e:t).get(_.envMap||D),U=G&&G.mapping===hr?G.image.height:null,$=m[_.type];_.precision!==null&&(f=s.getMaxPrecision(_.precision),f!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));let et=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,tt=et!==void 0?et.length:0,mt=0;F.morphAttributes.position!==void 0&&(mt=1),F.morphAttributes.normal!==void 0&&(mt=2),F.morphAttributes.color!==void 0&&(mt=3);let _t,Et,Lt,Y;if($){let ne=Dn[$];_t=ne.vertexShader,Et=ne.fragmentShader}else _t=_.vertexShader,Et=_.fragmentShader,l.update(_),Lt=l.getVertexShaderID(_),Y=l.getFragmentShaderID(_);let K=i.getRenderTarget(),ht=i.state.buffers.depth.getReversed(),Rt=N.isInstancedMesh===!0,vt=N.isBatchedMesh===!0,qt=!!_.map,ke=!!_.matcap,P=!!G,de=!!_.aoMap,Bt=!!_.lightMap,Ut=!!_.bumpMap,Mt=!!_.normalMap,pe=!!_.displacementMap,bt=!!_.emissiveMap,Gt=!!_.metalnessMap,Ce=!!_.roughnessMap,Me=_.anisotropy>0,I=_.clearcoat>0,b=_.dispersion>0,W=_.iridescence>0,J=_.sheen>0,j=_.transmission>0,Z=Me&&!!_.anisotropyMap,At=I&&!!_.clearcoatMap,at=I&&!!_.clearcoatNormalMap,St=I&&!!_.clearcoatRoughnessMap,Tt=W&&!!_.iridescenceMap,st=W&&!!_.iridescenceThicknessMap,dt=J&&!!_.sheenColorMap,Dt=J&&!!_.sheenRoughnessMap,wt=!!_.specularMap,lt=!!_.specularColorMap,Ht=!!_.specularIntensityMap,z=j&&!!_.transmissionMap,rt=j&&!!_.thicknessMap,ot=!!_.gradientMap,gt=!!_.alphaMap,nt=_.alphaTest>0,Q=!!_.alphaHash,yt=!!_.extensions,Ot=Yn;_.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Ot=i.toneMapping);let he={shaderID:$,shaderType:_.type,shaderName:_.name,vertexShader:_t,fragmentShader:Et,defines:_.defines,customVertexShaderID:Lt,customFragmentShaderID:Y,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:vt,batchingColor:vt&&N._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&N.instanceColor!==null,instancingMorph:Rt&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Pi,alphaToCoverage:!!_.alphaToCoverage,map:qt,matcap:ke,envMap:P,envMapMode:P&&G.mapping,envMapCubeUVHeight:U,aoMap:de,lightMap:Bt,bumpMap:Ut,normalMap:Mt,displacementMap:d&&pe,emissiveMap:bt,normalMapObjectSpace:Mt&&_.normalMapType===Th,normalMapTangentSpace:Mt&&_.normalMapType===Sh,metalnessMap:Gt,roughnessMap:Ce,anisotropy:Me,anisotropyMap:Z,clearcoat:I,clearcoatMap:At,clearcoatNormalMap:at,clearcoatRoughnessMap:St,dispersion:b,iridescence:W,iridescenceMap:Tt,iridescenceThicknessMap:st,sheen:J,sheenColorMap:dt,sheenRoughnessMap:Dt,specularMap:wt,specularColorMap:lt,specularIntensityMap:Ht,transmission:j,transmissionMap:z,thicknessMap:rt,gradientMap:ot,opaque:_.transparent===!1&&_.blending===Ci&&_.alphaToCoverage===!1,alphaMap:gt,alphaTest:nt,alphaHash:Q,combine:_.combine,mapUv:qt&&x(_.map.channel),aoMapUv:de&&x(_.aoMap.channel),lightMapUv:Bt&&x(_.lightMap.channel),bumpMapUv:Ut&&x(_.bumpMap.channel),normalMapUv:Mt&&x(_.normalMap.channel),displacementMapUv:pe&&x(_.displacementMap.channel),emissiveMapUv:bt&&x(_.emissiveMap.channel),metalnessMapUv:Gt&&x(_.metalnessMap.channel),roughnessMapUv:Ce&&x(_.roughnessMap.channel),anisotropyMapUv:Z&&x(_.anisotropyMap.channel),clearcoatMapUv:At&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:at&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:St&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:st&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:Dt&&x(_.sheenRoughnessMap.channel),specularMapUv:wt&&x(_.specularMap.channel),specularColorMapUv:lt&&x(_.specularColorMap.channel),specularIntensityMapUv:Ht&&x(_.specularIntensityMap.channel),transmissionMapUv:z&&x(_.transmissionMap.channel),thicknessMapUv:rt&&x(_.thicknessMap.channel),alphaMapUv:gt&&x(_.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Mt||Me),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!F.attributes.uv&&(qt||gt),fog:!!L,useFog:_.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ht,skinning:N.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:mt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ot,decodeVideoTexture:qt&&_.map.isVideoTexture===!0&&$t.getTransfer(_.map.colorSpace)===ie,decodeVideoTextureEmissive:bt&&_.emissiveMap.isVideoTexture===!0&&$t.getTransfer(_.emissiveMap.colorSpace)===ie,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ze,flipSided:_.side===Ye,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:yt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(yt&&_.extensions.multiDraw===!0||vt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return he.vertexUv1s=c.has(1),he.vertexUv2s=c.has(2),he.vertexUv3s=c.has(3),c.clear(),he}function p(_){let v=[];if(_.shaderID?v.push(_.shaderID):(v.push(_.customVertexShaderID),v.push(_.customFragmentShaderID)),_.defines!==void 0)for(let C in _.defines)v.push(C),v.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(T(v,_),S(v,_),v.push(i.outputColorSpace)),v.push(_.customProgramCacheKey),v.join()}function T(_,v){_.push(v.precision),_.push(v.outputColorSpace),_.push(v.envMapMode),_.push(v.envMapCubeUVHeight),_.push(v.mapUv),_.push(v.alphaMapUv),_.push(v.lightMapUv),_.push(v.aoMapUv),_.push(v.bumpMapUv),_.push(v.normalMapUv),_.push(v.displacementMapUv),_.push(v.emissiveMapUv),_.push(v.metalnessMapUv),_.push(v.roughnessMapUv),_.push(v.anisotropyMapUv),_.push(v.clearcoatMapUv),_.push(v.clearcoatNormalMapUv),_.push(v.clearcoatRoughnessMapUv),_.push(v.iridescenceMapUv),_.push(v.iridescenceThicknessMapUv),_.push(v.sheenColorMapUv),_.push(v.sheenRoughnessMapUv),_.push(v.specularMapUv),_.push(v.specularColorMapUv),_.push(v.specularIntensityMapUv),_.push(v.transmissionMapUv),_.push(v.thicknessMapUv),_.push(v.combine),_.push(v.fogExp2),_.push(v.sizeAttenuation),_.push(v.morphTargetsCount),_.push(v.morphAttributeCount),_.push(v.numDirLights),_.push(v.numPointLights),_.push(v.numSpotLights),_.push(v.numSpotLightMaps),_.push(v.numHemiLights),_.push(v.numRectAreaLights),_.push(v.numDirLightShadows),_.push(v.numPointLightShadows),_.push(v.numSpotLightShadows),_.push(v.numSpotLightShadowsWithMaps),_.push(v.numLightProbes),_.push(v.shadowMapType),_.push(v.toneMapping),_.push(v.numClippingPlanes),_.push(v.numClipIntersection),_.push(v.depthPacking)}function S(_,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),v.gradientMap&&o.enable(22),_.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),_.push(o.mask)}function M(_){let v=m[_.type],C;if(v){let k=Dn[v];C=po.clone(k.uniforms)}else C=_.uniforms;return C}function y(_,v){let C;for(let k=0,N=h.length;k<N;k++){let L=h[k];if(L.cacheKey===v){C=L,++C.usedTimes;break}}return C===void 0&&(C=new G0(i,v,_,r),h.push(C)),C}function E(_){if(--_.usedTimes===0){let v=h.indexOf(_);h[v]=h[h.length-1],h.pop(),_.destroy()}}function A(_){l.remove(_)}function R(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:M,acquireProgram:y,releaseProgram:E,releaseShaderCache:A,programs:h,dispose:R}}function q0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Y0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function nu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function iu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,f,m,x,g){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),t++,p}function o(u,d,f,m,x,g){let p=a(u,d,f,m,x,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,m,x,g){let p=a(u,d,f,m,x,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||Y0),n.length>1&&n.sort(d||nu),s.length>1&&s.sort(d||nu)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Z0(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new iu,i.set(n,[a])):s>=r.length?(a=new iu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function K0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new Ct};break;case"SpotLight":e={position:new O,direction:new O,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":e={color:new Ct,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function J0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var $0=0;function Q0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function j0(i){let t=new K0,e=J0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let s=new O,r=new Ft,a=new Ft;function o(c){let h=0,u=0,d=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,T=0,S=0,M=0,y=0,E=0,A=0;c.sort(Q0);for(let _=0,v=c.length;_<v;_++){let C=c[_],k=C.color,N=C.intensity,L=C.distance,F=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=k.r*N,u+=k.g*N,d+=k.b*N;else if(C.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(C.sh.coefficients[D],N);A++}else if(C.isDirectionalLight){let D=t.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let G=C.shadow,U=e.get(C);U.shadowIntensity=G.intensity,U.shadowBias=G.bias,U.shadowNormalBias=G.normalBias,U.shadowRadius=G.radius,U.shadowMapSize=G.mapSize,n.directionalShadow[f]=U,n.directionalShadowMap[f]=F,n.directionalShadowMatrix[f]=C.shadow.matrix,T++}n.directional[f]=D,f++}else if(C.isSpotLight){let D=t.get(C);D.position.setFromMatrixPosition(C.matrixWorld),D.color.copy(k).multiplyScalar(N),D.distance=L,D.coneCos=Math.cos(C.angle),D.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),D.decay=C.decay,n.spot[x]=D;let G=C.shadow;if(C.map&&(n.spotLightMap[y]=C.map,y++,G.updateMatrices(C),C.castShadow&&E++),n.spotLightMatrix[x]=G.matrix,C.castShadow){let U=e.get(C);U.shadowIntensity=G.intensity,U.shadowBias=G.bias,U.shadowNormalBias=G.normalBias,U.shadowRadius=G.radius,U.shadowMapSize=G.mapSize,n.spotShadow[x]=U,n.spotShadowMap[x]=F,M++}x++}else if(C.isRectAreaLight){let D=t.get(C);D.color.copy(k).multiplyScalar(N),D.halfWidth.set(C.width*.5,0,0),D.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=D,g++}else if(C.isPointLight){let D=t.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),D.distance=C.distance,D.decay=C.decay,C.castShadow){let G=C.shadow,U=e.get(C);U.shadowIntensity=G.intensity,U.shadowBias=G.bias,U.shadowNormalBias=G.normalBias,U.shadowRadius=G.radius,U.shadowMapSize=G.mapSize,U.shadowCameraNear=G.camera.near,U.shadowCameraFar=G.camera.far,n.pointShadow[m]=U,n.pointShadowMap[m]=F,n.pointShadowMatrix[m]=C.shadow.matrix,S++}n.point[m]=D,m++}else if(C.isHemisphereLight){let D=t.get(C);D.skyColor.copy(C.color).multiplyScalar(N),D.groundColor.copy(C.groundColor).multiplyScalar(N),n.hemi[p]=D,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ct.LTC_FLOAT_1,n.rectAreaLTC2=ct.LTC_FLOAT_2):(n.rectAreaLTC1=ct.LTC_HALF_1,n.rectAreaLTC2=ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.directionalLength!==f||R.pointLength!==m||R.spotLength!==x||R.rectAreaLength!==g||R.hemiLength!==p||R.numDirectionalShadows!==T||R.numPointShadows!==S||R.numSpotShadows!==M||R.numSpotMaps!==y||R.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=M+y-E,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,R.directionalLength=f,R.pointLength=m,R.spotLength=x,R.rectAreaLength=g,R.hemiLength=p,R.numDirectionalShadows=T,R.numPointShadows=S,R.numSpotShadows=M,R.numSpotMaps=y,R.numLightProbes=A,n.version=$0++)}function l(c,h){let u=0,d=0,f=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,T=c.length;p<T;p++){let S=c[p];if(S.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),u++}else if(S.isSpotLight){let M=n.spot[f];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),f++}else if(S.isRectAreaLight){let M=n.rectArea[m];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(g),a.identity(),r.copy(S.matrixWorld),r.premultiply(g),a.extractRotation(r),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),m++}else if(S.isPointLight){let M=n.point[d];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(g),d++}else if(S.isHemisphereLight){let M=n.hemi[x];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:n}}function su(i){let t=new j0(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function tg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new su(i),t.set(s,[o])):r>=a.length?(o=new su(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var eg=`void main() {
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
}`;function ig(i,t,e){let n=new ys,s=new Kt,r=new Kt,a=new Jt,o=new oa({depthPacking:bh}),l=new ca,c={},h=e.maxTextureSize,u={[Gn]:Ye,[Ye]:Gn,[Ze]:Ze},d=new be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:eg,fragmentShader:ng}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new qe;m.setAttribute("position",new oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ce(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sc;let p=this.type;this.render=function(E,A,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let _=i.getRenderTarget(),v=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),k=i.state;k.setBlending(qn),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let N=p!==Ln&&this.type===Ln,L=p===Ln&&this.type!==Ln;for(let F=0,D=E.length;F<D;F++){let G=E[F],U=G.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let $=U.getFrameExtents();if(s.multiply($),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,U.mapSize.y=r.y)),U.map===null||N===!0||L===!0){let tt=this.type!==Ln?{minFilter:je,magFilter:je}:{};U.map!==null&&U.map.dispose(),U.map=new pn(s.x,s.y,tt),U.map.texture.name=G.name+".shadowMap",U.camera.updateProjectionMatrix()}i.setRenderTarget(U.map),i.clear();let et=U.getViewportCount();for(let tt=0;tt<et;tt++){let mt=U.getViewport(tt);a.set(r.x*mt.x,r.y*mt.y,r.x*mt.z,r.y*mt.w),k.viewport(a),U.updateMatrices(G,tt),n=U.getFrustum(),M(A,R,U.camera,G,this.type)}U.isPointLightShadow!==!0&&this.type===Ln&&T(U,R),U.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(_,v,C)};function T(E,A){let R=t.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new pn(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(A,null,R,d,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(A,null,R,f,x,null)}function S(E,A,R,_){let v=null,C=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)v=C;else if(v=R.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let k=v.uuid,N=A.uuid,L=c[k];L===void 0&&(L={},c[k]=L);let F=L[N];F===void 0&&(F=v.clone(),L[N]=F,A.addEventListener("dispose",y)),v=F}if(v.visible=A.visible,v.wireframe=A.wireframe,_===Ln?v.side=A.shadowSide!==null?A.shadowSide:A.side:v.side=A.shadowSide!==null?A.shadowSide:u[A.side],v.alphaMap=A.alphaMap,v.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,v.map=A.map,v.clipShadows=A.clipShadows,v.clippingPlanes=A.clippingPlanes,v.clipIntersection=A.clipIntersection,v.displacementMap=A.displacementMap,v.displacementScale=A.displacementScale,v.displacementBias=A.displacementBias,v.wireframeLinewidth=A.wireframeLinewidth,v.linewidth=A.linewidth,R.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let k=i.properties.get(v);k.light=R}return v}function M(E,A,R,_,v){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&v===Ln)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);let N=t.update(E),L=E.material;if(Array.isArray(L)){let F=N.groups;for(let D=0,G=F.length;D<G;D++){let U=F[D],$=L[U.materialIndex];if($&&$.visible){let et=S(E,$,_,v);E.onBeforeShadow(i,E,A,R,N,et,U),i.renderBufferDirect(R,null,N,et,E,U),E.onAfterShadow(i,E,A,R,N,et,U)}}}else if(L.visible){let F=S(E,L,_,v);E.onBeforeShadow(i,E,A,R,N,F,null),i.renderBufferDirect(R,null,N,F,E,null),E.onAfterShadow(i,E,A,R,N,F,null)}}let k=E.children;for(let N=0,L=k.length;N<L;N++)M(k[N],A,R,_,v)}function y(E){E.target.removeEventListener("dispose",y);for(let R in c){let _=c[R],v=E.target.uuid;v in _&&(_[v].dispose(),delete _[v])}}}var sg={[ba]:Sa,[Ta]:Aa,[wa]:Ra,[Ii]:Ea,[Sa]:ba,[Aa]:Ta,[Ra]:wa,[Ea]:Ii};function rg(i,t){function e(){let z=!1,rt=new Jt,ot=null,gt=new Jt(0,0,0,0);return{setMask:function(nt){ot!==nt&&!z&&(i.colorMask(nt,nt,nt,nt),ot=nt)},setLocked:function(nt){z=nt},setClear:function(nt,Q,yt,Ot,he){he===!0&&(nt*=Ot,Q*=Ot,yt*=Ot),rt.set(nt,Q,yt,Ot),gt.equals(rt)===!1&&(i.clearColor(nt,Q,yt,Ot),gt.copy(rt))},reset:function(){z=!1,ot=null,gt.set(-1,0,0,0)}}}function n(){let z=!1,rt=!1,ot=null,gt=null,nt=null;return{setReversed:function(Q){if(rt!==Q){let yt=t.get("EXT_clip_control");Q?yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.ZERO_TO_ONE_EXT):yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.NEGATIVE_ONE_TO_ONE_EXT),rt=Q;let Ot=nt;nt=null,this.setClear(Ot)}},getReversed:function(){return rt},setTest:function(Q){Q?K(i.DEPTH_TEST):ht(i.DEPTH_TEST)},setMask:function(Q){ot!==Q&&!z&&(i.depthMask(Q),ot=Q)},setFunc:function(Q){if(rt&&(Q=sg[Q]),gt!==Q){switch(Q){case ba:i.depthFunc(i.NEVER);break;case Sa:i.depthFunc(i.ALWAYS);break;case Ta:i.depthFunc(i.LESS);break;case Ii:i.depthFunc(i.LEQUAL);break;case wa:i.depthFunc(i.EQUAL);break;case Ea:i.depthFunc(i.GEQUAL);break;case Aa:i.depthFunc(i.GREATER);break;case Ra:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}gt=Q}},setLocked:function(Q){z=Q},setClear:function(Q){nt!==Q&&(rt&&(Q=1-Q),i.clearDepth(Q),nt=Q)},reset:function(){z=!1,ot=null,gt=null,nt=null,rt=!1}}}function s(){let z=!1,rt=null,ot=null,gt=null,nt=null,Q=null,yt=null,Ot=null,he=null;return{setTest:function(ne){z||(ne?K(i.STENCIL_TEST):ht(i.STENCIL_TEST))},setMask:function(ne){rt!==ne&&!z&&(i.stencilMask(ne),rt=ne)},setFunc:function(ne,Nn,An){(ot!==ne||gt!==Nn||nt!==An)&&(i.stencilFunc(ne,Nn,An),ot=ne,gt=Nn,nt=An)},setOp:function(ne,Nn,An){(Q!==ne||yt!==Nn||Ot!==An)&&(i.stencilOp(ne,Nn,An),Q=ne,yt=Nn,Ot=An)},setLocked:function(ne){z=ne},setClear:function(ne){he!==ne&&(i.clearStencil(ne),he=ne)},reset:function(){z=!1,rt=null,ot=null,gt=null,nt=null,Q=null,yt=null,Ot=null,he=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,T=null,S=null,M=null,y=null,E=null,A=new Ct(0,0,0),R=0,_=!1,v=null,C=null,k=null,N=null,L=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,G=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(U)[1]),D=G>=1):U.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),D=G>=2);let $=null,et={},tt=i.getParameter(i.SCISSOR_BOX),mt=i.getParameter(i.VIEWPORT),_t=new Jt().fromArray(tt),Et=new Jt().fromArray(mt);function Lt(z,rt,ot,gt){let nt=new Uint8Array(4),Q=i.createTexture();i.bindTexture(z,Q),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let yt=0;yt<ot;yt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,gt,0,i.RGBA,i.UNSIGNED_BYTE,nt):i.texImage2D(rt+yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,nt);return Q}let Y={};Y[i.TEXTURE_2D]=Lt(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=Lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=Lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=Lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),K(i.DEPTH_TEST),a.setFunc(Ii),Ut(!1),Mt(bc),K(i.CULL_FACE),de(qn);function K(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function ht(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function Rt(z,rt){return u[z]!==rt?(i.bindFramebuffer(z,rt),u[z]=rt,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=rt),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=rt),!0):!1}function vt(z,rt){let ot=f,gt=!1;if(z){ot=d.get(rt),ot===void 0&&(ot=[],d.set(rt,ot));let nt=z.textures;if(ot.length!==nt.length||ot[0]!==i.COLOR_ATTACHMENT0){for(let Q=0,yt=nt.length;Q<yt;Q++)ot[Q]=i.COLOR_ATTACHMENT0+Q;ot.length=nt.length,gt=!0}}else ot[0]!==i.BACK&&(ot[0]=i.BACK,gt=!0);gt&&i.drawBuffers(ot)}function qt(z){return m!==z?(i.useProgram(z),m=z,!0):!1}let ke={[In]:i.FUNC_ADD,[Zl]:i.FUNC_SUBTRACT,[Kl]:i.FUNC_REVERSE_SUBTRACT};ke[Jl]=i.MIN,ke[$l]=i.MAX;let P={[Ql]:i.ZERO,[zi]:i.ONE,[jl]:i.SRC_COLOR,[Kr]:i.SRC_ALPHA,[rh]:i.SRC_ALPHA_SATURATE,[ih]:i.DST_COLOR,[eh]:i.DST_ALPHA,[th]:i.ONE_MINUS_SRC_COLOR,[Jr]:i.ONE_MINUS_SRC_ALPHA,[sh]:i.ONE_MINUS_DST_COLOR,[nh]:i.ONE_MINUS_DST_ALPHA,[ah]:i.CONSTANT_COLOR,[oh]:i.ONE_MINUS_CONSTANT_COLOR,[ch]:i.CONSTANT_ALPHA,[lh]:i.ONE_MINUS_CONSTANT_ALPHA};function de(z,rt,ot,gt,nt,Q,yt,Ot,he,ne){if(z===qn){x===!0&&(ht(i.BLEND),x=!1);return}if(x===!1&&(K(i.BLEND),x=!0),z!==Ma){if(z!==g||ne!==_){if((p!==In||M!==In)&&(i.blendEquation(i.FUNC_ADD),p=In,M=In),ne)switch(z){case Ci:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fi:i.blendFunc(i.ONE,i.ONE);break;case Tc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Ci:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Tc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}T=null,S=null,y=null,E=null,A.set(0,0,0),R=0,g=z,_=ne}return}nt=nt||rt,Q=Q||ot,yt=yt||gt,(rt!==p||nt!==M)&&(i.blendEquationSeparate(ke[rt],ke[nt]),p=rt,M=nt),(ot!==T||gt!==S||Q!==y||yt!==E)&&(i.blendFuncSeparate(P[ot],P[gt],P[Q],P[yt]),T=ot,S=gt,y=Q,E=yt),(Ot.equals(A)===!1||he!==R)&&(i.blendColor(Ot.r,Ot.g,Ot.b,he),A.copy(Ot),R=he),g=z,_=!1}function Bt(z,rt){z.side===Ze?ht(i.CULL_FACE):K(i.CULL_FACE);let ot=z.side===Ye;rt&&(ot=!ot),Ut(ot),z.blending===Ci&&z.transparent===!1?de(qn):de(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let gt=z.stencilWrite;o.setTest(gt),gt&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),bt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ut(z){v!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),v=z)}function Mt(z){z!==ql?(K(i.CULL_FACE),z!==C&&(z===bc?i.cullFace(i.BACK):z===Yl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ht(i.CULL_FACE),C=z}function pe(z){z!==k&&(D&&i.lineWidth(z),k=z)}function bt(z,rt,ot){z?(K(i.POLYGON_OFFSET_FILL),(N!==rt||L!==ot)&&(i.polygonOffset(rt,ot),N=rt,L=ot)):ht(i.POLYGON_OFFSET_FILL)}function Gt(z){z?K(i.SCISSOR_TEST):ht(i.SCISSOR_TEST)}function Ce(z){z===void 0&&(z=i.TEXTURE0+F-1),$!==z&&(i.activeTexture(z),$=z)}function Me(z,rt,ot){ot===void 0&&($===null?ot=i.TEXTURE0+F-1:ot=$);let gt=et[ot];gt===void 0&&(gt={type:void 0,texture:void 0},et[ot]=gt),(gt.type!==z||gt.texture!==rt)&&($!==ot&&(i.activeTexture(ot),$=ot),i.bindTexture(z,rt||Y[z]),gt.type=z,gt.texture=rt)}function I(){let z=et[$];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function W(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function J(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function j(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Z(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function At(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function at(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function St(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Tt(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function st(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function dt(z){_t.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),_t.copy(z))}function Dt(z){Et.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),Et.copy(z))}function wt(z,rt){let ot=c.get(rt);ot===void 0&&(ot=new WeakMap,c.set(rt,ot));let gt=ot.get(z);gt===void 0&&(gt=i.getUniformBlockIndex(rt,z.name),ot.set(z,gt))}function lt(z,rt){let gt=c.get(rt).get(z);l.get(rt)!==gt&&(i.uniformBlockBinding(rt,gt,z.__bindingPointIndex),l.set(rt,gt))}function Ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},$=null,et={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,T=null,S=null,M=null,y=null,E=null,A=new Ct(0,0,0),R=0,_=!1,v=null,C=null,k=null,N=null,L=null,_t.set(0,0,i.canvas.width,i.canvas.height),Et.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:K,disable:ht,bindFramebuffer:Rt,drawBuffers:vt,useProgram:qt,setBlending:de,setMaterial:Bt,setFlipSided:Ut,setCullFace:Mt,setLineWidth:pe,setPolygonOffset:bt,setScissorTest:Gt,activeTexture:Ce,bindTexture:Me,unbindTexture:I,compressedTexImage2D:b,compressedTexImage3D:W,texImage2D:Tt,texImage3D:st,updateUBOMapping:wt,uniformBlockBinding:lt,texStorage2D:at,texStorage3D:St,texSubImage2D:J,texSubImage3D:j,compressedTexSubImage2D:Z,compressedTexSubImage3D:At,scissor:dt,viewport:Dt,reset:Ht}}function ag(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Kt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,b){return f?new OffscreenCanvas(I,b):Ys("canvas")}function x(I,b,W){let J=1,j=Me(I);if((j.width>W||j.height>W)&&(J=W/Math.max(j.width,j.height)),J<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Z=Math.floor(J*j.width),At=Math.floor(J*j.height);u===void 0&&(u=m(Z,At));let at=b?m(Z,At):u;return at.width=Z,at.height=At,at.getContext("2d").drawImage(I,0,0,Z,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+Z+"x"+At+")."),at}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),I;return I}function g(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function T(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(I,b,W,J,j=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Z=b;if(b===i.RED&&(W===i.FLOAT&&(Z=i.R32F),W===i.HALF_FLOAT&&(Z=i.R16F),W===i.UNSIGNED_BYTE&&(Z=i.R8)),b===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(Z=i.R8UI),W===i.UNSIGNED_SHORT&&(Z=i.R16UI),W===i.UNSIGNED_INT&&(Z=i.R32UI),W===i.BYTE&&(Z=i.R8I),W===i.SHORT&&(Z=i.R16I),W===i.INT&&(Z=i.R32I)),b===i.RG&&(W===i.FLOAT&&(Z=i.RG32F),W===i.HALF_FLOAT&&(Z=i.RG16F),W===i.UNSIGNED_BYTE&&(Z=i.RG8)),b===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(Z=i.RG8UI),W===i.UNSIGNED_SHORT&&(Z=i.RG16UI),W===i.UNSIGNED_INT&&(Z=i.RG32UI),W===i.BYTE&&(Z=i.RG8I),W===i.SHORT&&(Z=i.RG16I),W===i.INT&&(Z=i.RG32I)),b===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),W===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),W===i.UNSIGNED_INT&&(Z=i.RGB32UI),W===i.BYTE&&(Z=i.RGB8I),W===i.SHORT&&(Z=i.RGB16I),W===i.INT&&(Z=i.RGB32I)),b===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),W===i.UNSIGNED_INT&&(Z=i.RGBA32UI),W===i.BYTE&&(Z=i.RGBA8I),W===i.SHORT&&(Z=i.RGBA16I),W===i.INT&&(Z=i.RGBA32I)),b===i.RGB&&(W===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),b===i.RGBA){let At=j?Xs:$t.getTransfer(J);W===i.FLOAT&&(Z=i.RGBA32F),W===i.HALF_FLOAT&&(Z=i.RGBA16F),W===i.UNSIGNED_BYTE&&(Z=At===ie?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function M(I,b){let W;return I?b===null||b===di||b===Ms?W=i.DEPTH24_STENCIL8:b===gn?W=i.DEPTH32F_STENCIL8:b===vs&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===di||b===Ms?W=i.DEPTH_COMPONENT24:b===gn?W=i.DEPTH_COMPONENT32F:b===vs&&(W=i.DEPTH_COMPONENT16),W}function y(I,b){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==je&&I.minFilter!==He?Math.log2(Math.max(b.width,b.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?b.mipmaps.length:1}function E(I){let b=I.target;b.removeEventListener("dispose",E),R(b),b.isVideoTexture&&h.delete(b)}function A(I){let b=I.target;b.removeEventListener("dispose",A),v(b)}function R(I){let b=n.get(I);if(b.__webglInit===void 0)return;let W=I.source,J=d.get(W);if(J){let j=J[b.__cacheKey];j.usedTimes--,j.usedTimes===0&&_(I),Object.keys(J).length===0&&d.delete(W)}n.remove(I)}function _(I){let b=n.get(I);i.deleteTexture(b.__webglTexture);let W=I.source,J=d.get(W);delete J[b.__cacheKey],a.memory.textures--}function v(I){let b=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(b.__webglFramebuffer[J]))for(let j=0;j<b.__webglFramebuffer[J].length;j++)i.deleteFramebuffer(b.__webglFramebuffer[J][j]);else i.deleteFramebuffer(b.__webglFramebuffer[J]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[J])}else{if(Array.isArray(b.__webglFramebuffer))for(let J=0;J<b.__webglFramebuffer.length;J++)i.deleteFramebuffer(b.__webglFramebuffer[J]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let J=0;J<b.__webglColorRenderbuffer.length;J++)b.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[J]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let W=I.textures;for(let J=0,j=W.length;J<j;J++){let Z=n.get(W[J]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(W[J])}n.remove(I)}let C=0;function k(){C=0}function N(){let I=C;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),C+=1,I}function L(I){let b=[];return b.push(I.wrapS),b.push(I.wrapT),b.push(I.wrapR||0),b.push(I.magFilter),b.push(I.minFilter),b.push(I.anisotropy),b.push(I.internalFormat),b.push(I.format),b.push(I.type),b.push(I.generateMipmaps),b.push(I.premultiplyAlpha),b.push(I.flipY),b.push(I.unpackAlignment),b.push(I.colorSpace),b.join()}function F(I,b){let W=n.get(I);if(I.isVideoTexture&&Gt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&W.__version!==I.version){let J=I.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(W,I,b);return}}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+b)}function D(I,b){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){Y(W,I,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+b)}function G(I,b){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){Y(W,I,b);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+b)}function U(I,b){let W=n.get(I);if(I.version>0&&W.__version!==I.version){K(W,I,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+b)}let $={[$r]:i.REPEAT,[hi]:i.CLAMP_TO_EDGE,[Qr]:i.MIRRORED_REPEAT},et={[je]:i.NEAREST,[vh]:i.NEAREST_MIPMAP_NEAREST,[ur]:i.NEAREST_MIPMAP_LINEAR,[He]:i.LINEAR,[Pa]:i.LINEAR_MIPMAP_NEAREST,[kn]:i.LINEAR_MIPMAP_LINEAR},tt={[wh]:i.NEVER,[Ph]:i.ALWAYS,[Eh]:i.LESS,[Uc]:i.LEQUAL,[Ah]:i.EQUAL,[Ih]:i.GEQUAL,[Rh]:i.GREATER,[Ch]:i.NOTEQUAL};function mt(I,b){if(b.type===gn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===He||b.magFilter===Pa||b.magFilter===ur||b.magFilter===kn||b.minFilter===He||b.minFilter===Pa||b.minFilter===ur||b.minFilter===kn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,$[b.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,$[b.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,$[b.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,et[b.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,et[b.minFilter]),b.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,tt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===je||b.minFilter!==ur&&b.minFilter!==kn||b.type===gn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function _t(I,b){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,b.addEventListener("dispose",E));let J=b.source,j=d.get(J);j===void 0&&(j={},d.set(J,j));let Z=L(b);if(Z!==I.__cacheKey){j[Z]===void 0&&(j[Z]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),j[Z].usedTimes++;let At=j[I.__cacheKey];At!==void 0&&(j[I.__cacheKey].usedTimes--,At.usedTimes===0&&_(b)),I.__cacheKey=Z,I.__webglTexture=j[Z].texture}return W}function Et(I,b,W){return Math.floor(Math.floor(I/W)/b)}function Lt(I,b,W,J){let Z=I.updateRanges;if(Z.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,W,J,b.data);else{Z.sort((st,dt)=>st.start-dt.start);let At=0;for(let st=1;st<Z.length;st++){let dt=Z[At],Dt=Z[st],wt=dt.start+dt.count,lt=Et(Dt.start,b.width,4),Ht=Et(dt.start,b.width,4);Dt.start<=wt+1&&lt===Ht&&Et(Dt.start+Dt.count-1,b.width,4)===lt?dt.count=Math.max(dt.count,Dt.start+Dt.count-dt.start):(++At,Z[At]=Dt)}Z.length=At+1;let at=i.getParameter(i.UNPACK_ROW_LENGTH),St=i.getParameter(i.UNPACK_SKIP_PIXELS),Tt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let st=0,dt=Z.length;st<dt;st++){let Dt=Z[st],wt=Math.floor(Dt.start/4),lt=Math.ceil(Dt.count/4),Ht=wt%b.width,z=Math.floor(wt/b.width),rt=lt,ot=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ht),i.pixelStorei(i.UNPACK_SKIP_ROWS,z),e.texSubImage2D(i.TEXTURE_2D,0,Ht,z,rt,ot,W,J,b.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,at),i.pixelStorei(i.UNPACK_SKIP_PIXELS,St),i.pixelStorei(i.UNPACK_SKIP_ROWS,Tt)}}function Y(I,b,W){let J=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(J=i.TEXTURE_3D);let j=_t(I,b),Z=b.source;e.bindTexture(J,I.__webglTexture,i.TEXTURE0+W);let At=n.get(Z);if(Z.version!==At.__version||j===!0){e.activeTexture(i.TEXTURE0+W);let at=$t.getPrimaries($t.workingColorSpace),St=b.colorSpace===Zn?null:$t.getPrimaries(b.colorSpace),Tt=b.colorSpace===Zn||at===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let st=x(b.image,!1,s.maxTextureSize);st=Ce(b,st);let dt=r.convert(b.format,b.colorSpace),Dt=r.convert(b.type),wt=S(b.internalFormat,dt,Dt,b.colorSpace,b.isVideoTexture);mt(J,b);let lt,Ht=b.mipmaps,z=b.isVideoTexture!==!0,rt=At.__version===void 0||j===!0,ot=Z.dataReady,gt=y(b,st);if(b.isDepthTexture)wt=M(b.format===bs,b.type),rt&&(z?e.texStorage2D(i.TEXTURE_2D,1,wt,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,wt,st.width,st.height,0,dt,Dt,null));else if(b.isDataTexture)if(Ht.length>0){z&&rt&&e.texStorage2D(i.TEXTURE_2D,gt,wt,Ht[0].width,Ht[0].height);for(let nt=0,Q=Ht.length;nt<Q;nt++)lt=Ht[nt],z?ot&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,lt.width,lt.height,dt,Dt,lt.data):e.texImage2D(i.TEXTURE_2D,nt,wt,lt.width,lt.height,0,dt,Dt,lt.data);b.generateMipmaps=!1}else z?(rt&&e.texStorage2D(i.TEXTURE_2D,gt,wt,st.width,st.height),ot&&Lt(b,st,dt,Dt)):e.texImage2D(i.TEXTURE_2D,0,wt,st.width,st.height,0,dt,Dt,st.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){z&&rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,wt,Ht[0].width,Ht[0].height,st.depth);for(let nt=0,Q=Ht.length;nt<Q;nt++)if(lt=Ht[nt],b.format!==ln)if(dt!==null)if(z){if(ot)if(b.layerUpdates.size>0){let yt=Hc(lt.width,lt.height,b.format,b.type);for(let Ot of b.layerUpdates){let he=lt.data.subarray(Ot*yt/lt.data.BYTES_PER_ELEMENT,(Ot+1)*yt/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,Ot,lt.width,lt.height,1,dt,he)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,lt.width,lt.height,st.depth,dt,lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,wt,lt.width,lt.height,st.depth,0,lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?ot&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,lt.width,lt.height,st.depth,dt,Dt,lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,wt,lt.width,lt.height,st.depth,0,dt,Dt,lt.data)}else{z&&rt&&e.texStorage2D(i.TEXTURE_2D,gt,wt,Ht[0].width,Ht[0].height);for(let nt=0,Q=Ht.length;nt<Q;nt++)lt=Ht[nt],b.format!==ln?dt!==null?z?ot&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,lt.width,lt.height,dt,lt.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,wt,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?ot&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,lt.width,lt.height,dt,Dt,lt.data):e.texImage2D(i.TEXTURE_2D,nt,wt,lt.width,lt.height,0,dt,Dt,lt.data)}else if(b.isDataArrayTexture)if(z){if(rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,wt,st.width,st.height,st.depth),ot)if(b.layerUpdates.size>0){let nt=Hc(st.width,st.height,b.format,b.type);for(let Q of b.layerUpdates){let yt=st.data.subarray(Q*nt/st.data.BYTES_PER_ELEMENT,(Q+1)*nt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,st.width,st.height,1,dt,Dt,yt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,dt,Dt,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,wt,st.width,st.height,st.depth,0,dt,Dt,st.data);else if(b.isData3DTexture)z?(rt&&e.texStorage3D(i.TEXTURE_3D,gt,wt,st.width,st.height,st.depth),ot&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,dt,Dt,st.data)):e.texImage3D(i.TEXTURE_3D,0,wt,st.width,st.height,st.depth,0,dt,Dt,st.data);else if(b.isFramebufferTexture){if(rt)if(z)e.texStorage2D(i.TEXTURE_2D,gt,wt,st.width,st.height);else{let nt=st.width,Q=st.height;for(let yt=0;yt<gt;yt++)e.texImage2D(i.TEXTURE_2D,yt,wt,nt,Q,0,dt,Dt,null),nt>>=1,Q>>=1}}else if(Ht.length>0){if(z&&rt){let nt=Me(Ht[0]);e.texStorage2D(i.TEXTURE_2D,gt,wt,nt.width,nt.height)}for(let nt=0,Q=Ht.length;nt<Q;nt++)lt=Ht[nt],z?ot&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,dt,Dt,lt):e.texImage2D(i.TEXTURE_2D,nt,wt,dt,Dt,lt);b.generateMipmaps=!1}else if(z){if(rt){let nt=Me(st);e.texStorage2D(i.TEXTURE_2D,gt,wt,nt.width,nt.height)}ot&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,Dt,st)}else e.texImage2D(i.TEXTURE_2D,0,wt,dt,Dt,st);g(b)&&p(J),At.__version=Z.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function K(I,b,W){if(b.image.length!==6)return;let J=_t(I,b),j=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+W);let Z=n.get(j);if(j.version!==Z.__version||J===!0){e.activeTexture(i.TEXTURE0+W);let At=$t.getPrimaries($t.workingColorSpace),at=b.colorSpace===Zn?null:$t.getPrimaries(b.colorSpace),St=b.colorSpace===Zn||At===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let Tt=b.isCompressedTexture||b.image[0].isCompressedTexture,st=b.image[0]&&b.image[0].isDataTexture,dt=[];for(let Q=0;Q<6;Q++)!Tt&&!st?dt[Q]=x(b.image[Q],!0,s.maxCubemapSize):dt[Q]=st?b.image[Q].image:b.image[Q],dt[Q]=Ce(b,dt[Q]);let Dt=dt[0],wt=r.convert(b.format,b.colorSpace),lt=r.convert(b.type),Ht=S(b.internalFormat,wt,lt,b.colorSpace),z=b.isVideoTexture!==!0,rt=Z.__version===void 0||J===!0,ot=j.dataReady,gt=y(b,Dt);mt(i.TEXTURE_CUBE_MAP,b);let nt;if(Tt){z&&rt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,Ht,Dt.width,Dt.height);for(let Q=0;Q<6;Q++){nt=dt[Q].mipmaps;for(let yt=0;yt<nt.length;yt++){let Ot=nt[yt];b.format!==ln?wt!==null?z?ot&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,yt,0,0,Ot.width,Ot.height,wt,Ot.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,yt,Ht,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,yt,0,0,Ot.width,Ot.height,wt,lt,Ot.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,yt,Ht,Ot.width,Ot.height,0,wt,lt,Ot.data)}}}else{if(nt=b.mipmaps,z&&rt){nt.length>0&&gt++;let Q=Me(dt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,Ht,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(st){z?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,dt[Q].width,dt[Q].height,wt,lt,dt[Q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ht,dt[Q].width,dt[Q].height,0,wt,lt,dt[Q].data);for(let yt=0;yt<nt.length;yt++){let he=nt[yt].image[Q].image;z?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,yt+1,0,0,he.width,he.height,wt,lt,he.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,yt+1,Ht,he.width,he.height,0,wt,lt,he.data)}}else{z?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,wt,lt,dt[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ht,wt,lt,dt[Q]);for(let yt=0;yt<nt.length;yt++){let Ot=nt[yt];z?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,yt+1,0,0,wt,lt,Ot.image[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,yt+1,Ht,wt,lt,Ot.image[Q])}}}g(b)&&p(i.TEXTURE_CUBE_MAP),Z.__version=j.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function ht(I,b,W,J,j,Z){let At=r.convert(W.format,W.colorSpace),at=r.convert(W.type),St=S(W.internalFormat,At,at,W.colorSpace),Tt=n.get(b),st=n.get(W);if(st.__renderTarget=b,!Tt.__hasExternalTextures){let dt=Math.max(1,b.width>>Z),Dt=Math.max(1,b.height>>Z);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,Z,St,dt,Dt,b.depth,0,At,at,null):e.texImage2D(j,Z,St,dt,Dt,0,At,at,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),bt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,j,st.__webglTexture,0,pe(b)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,j,st.__webglTexture,Z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Rt(I,b,W){if(i.bindRenderbuffer(i.RENDERBUFFER,I),b.depthBuffer){let J=b.depthTexture,j=J&&J.isDepthTexture?J.type:null,Z=M(b.stencilBuffer,j),At=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=pe(b);bt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at,Z,b.width,b.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,at,Z,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Z,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,I)}else{let J=b.textures;for(let j=0;j<J.length;j++){let Z=J[j],At=r.convert(Z.format,Z.colorSpace),at=r.convert(Z.type),St=S(Z.internalFormat,At,at,Z.colorSpace),Tt=pe(b);W&&bt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt,St,b.width,b.height):bt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt,St,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,St,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function vt(I,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(b.depthTexture);J.__renderTarget=b,(!J.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),F(b.depthTexture,0);let j=J.__webglTexture,Z=pe(b);if(b.depthTexture.format===fs)bt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0);else if(b.depthTexture.format===bs)bt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function qt(I){let b=n.get(I),W=I.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==I.depthTexture){let J=I.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),J){let j=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,J.removeEventListener("dispose",j)};J.addEventListener("dispose",j),b.__depthDisposeCallback=j}b.__boundDepthTexture=J}if(I.depthTexture&&!b.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let J=I.texture.mipmaps;J&&J.length>0?vt(b.__webglFramebuffer[0],I):vt(b.__webglFramebuffer,I)}else if(W){b.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[J]),b.__webglDepthbuffer[J]===void 0)b.__webglDepthbuffer[J]=i.createRenderbuffer(),Rt(b.__webglDepthbuffer[J],I,!1);else{let j=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=b.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,Z)}}else{let J=I.texture.mipmaps;if(J&&J.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Rt(b.__webglDepthbuffer,I,!1);else{let j=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,Z)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ke(I,b,W){let J=n.get(I);b!==void 0&&ht(J.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&qt(I)}function P(I){let b=I.texture,W=n.get(I),J=n.get(b);I.addEventListener("dispose",A);let j=I.textures,Z=I.isWebGLCubeRenderTarget===!0,At=j.length>1;if(At||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=b.version,a.memory.textures++),Z){W.__webglFramebuffer=[];for(let at=0;at<6;at++)if(b.mipmaps&&b.mipmaps.length>0){W.__webglFramebuffer[at]=[];for(let St=0;St<b.mipmaps.length;St++)W.__webglFramebuffer[at][St]=i.createFramebuffer()}else W.__webglFramebuffer[at]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){W.__webglFramebuffer=[];for(let at=0;at<b.mipmaps.length;at++)W.__webglFramebuffer[at]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(At)for(let at=0,St=j.length;at<St;at++){let Tt=n.get(j[at]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&bt(I)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let at=0;at<j.length;at++){let St=j[at];W.__webglColorRenderbuffer[at]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[at]);let Tt=r.convert(St.format,St.colorSpace),st=r.convert(St.type),dt=S(St.internalFormat,Tt,st,St.colorSpace,I.isXRRenderTarget===!0),Dt=pe(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,dt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,W.__webglColorRenderbuffer[at])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Rt(W.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),mt(i.TEXTURE_CUBE_MAP,b);for(let at=0;at<6;at++)if(b.mipmaps&&b.mipmaps.length>0)for(let St=0;St<b.mipmaps.length;St++)ht(W.__webglFramebuffer[at][St],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,St);else ht(W.__webglFramebuffer[at],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);g(b)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let at=0,St=j.length;at<St;at++){let Tt=j[at],st=n.get(Tt),dt=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(dt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,st.__webglTexture),mt(dt,Tt),ht(W.__webglFramebuffer,I,Tt,i.COLOR_ATTACHMENT0+at,dt,0),g(Tt)&&p(dt)}e.unbindTexture()}else{let at=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(at=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,J.__webglTexture),mt(at,b),b.mipmaps&&b.mipmaps.length>0)for(let St=0;St<b.mipmaps.length;St++)ht(W.__webglFramebuffer[St],I,b,i.COLOR_ATTACHMENT0,at,St);else ht(W.__webglFramebuffer,I,b,i.COLOR_ATTACHMENT0,at,0);g(b)&&p(at),e.unbindTexture()}I.depthBuffer&&qt(I)}function de(I){let b=I.textures;for(let W=0,J=b.length;W<J;W++){let j=b[W];if(g(j)){let Z=T(I),At=n.get(j).__webglTexture;e.bindTexture(Z,At),p(Z),e.unbindTexture()}}}let Bt=[],Ut=[];function Mt(I){if(I.samples>0){if(bt(I)===!1){let b=I.textures,W=I.width,J=I.height,j=i.COLOR_BUFFER_BIT,Z=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(I),at=b.length>1;if(at)for(let Tt=0;Tt<b.length;Tt++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer);let St=I.texture.mipmaps;St&&St.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Tt=0;Tt<b.length;Tt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),at){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[Tt]);let st=n.get(b[Tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,st,0)}i.blitFramebuffer(0,0,W,J,0,0,W,J,j,i.NEAREST),l===!0&&(Bt.length=0,Ut.length=0,Bt.push(i.COLOR_ATTACHMENT0+Tt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Bt.push(Z),Ut.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ut)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Bt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),at)for(let Tt=0;Tt<b.length;Tt++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,At.__webglColorRenderbuffer[Tt]);let st=n.get(b[Tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,st,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let b=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function pe(I){return Math.min(s.maxSamples,I.samples)}function bt(I){let b=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Gt(I){let b=a.render.frame;h.get(I)!==b&&(h.set(I,b),I.update())}function Ce(I,b){let W=I.colorSpace,J=I.format,j=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==Pi&&W!==Zn&&($t.getTransfer(W)===ie?(J!==ln||j!==cn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),b}function Me(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=k,this.setTexture2D=F,this.setTexture2DArray=D,this.setTexture3D=G,this.setTextureCube=U,this.rebindTextures=ke,this.setupRenderTarget=P,this.updateRenderTargetMipmap=de,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=qt,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=bt}function og(i,t){function e(n,s=Zn){let r,a=$t.getTransfer(s);if(n===cn)return i.UNSIGNED_BYTE;if(n===ka)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Da)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ic)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Pc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Rc)return i.BYTE;if(n===Cc)return i.SHORT;if(n===vs)return i.UNSIGNED_SHORT;if(n===La)return i.INT;if(n===di)return i.UNSIGNED_INT;if(n===gn)return i.FLOAT;if(n===pi)return i.HALF_FLOAT;if(n===Lc)return i.ALPHA;if(n===kc)return i.RGB;if(n===ln)return i.RGBA;if(n===fs)return i.DEPTH_COMPONENT;if(n===bs)return i.DEPTH_STENCIL;if(n===Ua)return i.RED;if(n===Na)return i.RED_INTEGER;if(n===Dc)return i.RG;if(n===Fa)return i.RG_INTEGER;if(n===za)return i.RGBA_INTEGER;if(n===fr||n===dr||n===pr||n===mr)if(a===ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===mr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Oa||n===Ba||n===Va||n===Ha)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Oa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ba)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Va)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ha)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ga||n===Wa||n===Xa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ga||n===Wa)return a===ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xa)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===qa||n===Ya||n===Za||n===Ka||n===Ja||n===$a||n===Qa||n===ja||n===to||n===eo||n===no||n===io||n===so||n===ro)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===qa)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ya)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Za)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ka)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ja)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$a)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qa)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ja)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===to)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===eo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===no)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===io)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===so)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ro)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ao||n===oo||n===co)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ao)return a===ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===oo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===co)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===lo||n===ho||n===uo||n===fo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===lo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ho)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===uo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ms?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var cg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lg=`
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

}`,el=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new rr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new be({vertexShader:cg,fragmentShader:lg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ce(new Pn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nl=class extends Wn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,x=typeof XRWebGLBinding<"u",g=new el,p={},T=e.getContextAttributes(),S=null,M=null,y=[],E=[],A=new Kt,R=null,_=new Ne;_.viewport=new Jt;let v=new Ne;v.viewport=new Jt;let C=[_,v],k=new ya,N=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let K=y[Y];return K===void 0&&(K=new gs,y[Y]=K),K.getTargetRaySpace()},this.getControllerGrip=function(Y){let K=y[Y];return K===void 0&&(K=new gs,y[Y]=K),K.getGripSpace()},this.getHand=function(Y){let K=y[Y];return K===void 0&&(K=new gs,y[Y]=K),K.getHandSpace()};function F(Y){let K=E.indexOf(Y.inputSource);if(K===-1)return;let ht=y[K];ht!==void 0&&(ht.update(Y.inputSource,Y.frame,c||a),ht.dispatchEvent({type:Y.type,data:Y.inputSource}))}function D(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",G);for(let Y=0;Y<y.length;Y++){let K=E[Y];K!==null&&(E[Y]=null,y[Y].disconnect(K))}N=null,L=null,g.reset();for(let Y in p)delete p[Y];t.setRenderTarget(S),f=null,d=null,u=null,s=null,M=null,Lt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",D),s.addEventListener("inputsourceschange",G),T.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,Rt=null,vt=null;T.depth&&(vt=T.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=T.stencil?bs:fs,Rt=T.stencil?Ms:di);let qt={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(qt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new pn(d.textureWidth,d.textureHeight,{format:ln,type:cn,depthTexture:new sr(d.textureWidth,d.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:T.stencil,colorSpace:t.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ht={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new pn(f.framebufferWidth,f.framebufferHeight,{format:ln,type:cn,colorSpace:t.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Lt.setContext(s),Lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function G(Y){for(let K=0;K<Y.removed.length;K++){let ht=Y.removed[K],Rt=E.indexOf(ht);Rt>=0&&(E[Rt]=null,y[Rt].disconnect(ht))}for(let K=0;K<Y.added.length;K++){let ht=Y.added[K],Rt=E.indexOf(ht);if(Rt===-1){for(let qt=0;qt<y.length;qt++)if(qt>=E.length){E.push(ht),Rt=qt;break}else if(E[qt]===null){E[qt]=ht,Rt=qt;break}if(Rt===-1)break}let vt=y[Rt];vt&&vt.connect(ht)}}let U=new O,$=new O;function et(Y,K,ht){U.setFromMatrixPosition(K.matrixWorld),$.setFromMatrixPosition(ht.matrixWorld);let Rt=U.distanceTo($),vt=K.projectionMatrix.elements,qt=ht.projectionMatrix.elements,ke=vt[14]/(vt[10]-1),P=vt[14]/(vt[10]+1),de=(vt[9]+1)/vt[5],Bt=(vt[9]-1)/vt[5],Ut=(vt[8]-1)/vt[0],Mt=(qt[8]+1)/qt[0],pe=ke*Ut,bt=ke*Mt,Gt=Rt/(-Ut+Mt),Ce=Gt*-Ut;if(K.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Ce),Y.translateZ(Gt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),vt[10]===-1)Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let Me=ke+Gt,I=P+Gt,b=pe-Ce,W=bt+(Rt-Ce),J=de*P/I*Me,j=Bt*P/I*Me;Y.projectionMatrix.makePerspective(b,W,J,j,Me,I),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function tt(Y,K){K===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(K.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let K=Y.near,ht=Y.far;g.texture!==null&&(g.depthNear>0&&(K=g.depthNear),g.depthFar>0&&(ht=g.depthFar)),k.near=v.near=_.near=K,k.far=v.far=_.far=ht,(N!==k.near||L!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),N=k.near,L=k.far),k.layers.mask=Y.layers.mask|6,_.layers.mask=k.layers.mask&3,v.layers.mask=k.layers.mask&5;let Rt=Y.parent,vt=k.cameras;tt(k,Rt);for(let qt=0;qt<vt.length;qt++)tt(vt[qt],Rt);vt.length===2?et(k,_,v):k.projectionMatrix.copy(_.projectionMatrix),mt(Y,k,Rt)};function mt(Y,K,ht){ht===null?Y.matrix.copy(K.matrixWorld):(Y.matrix.copy(ht.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(K.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ta*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function(Y){return p[Y]};let _t=null;function Et(Y,K){if(h=K.getViewerPose(c||a),m=K,h!==null){let ht=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Rt=!1;ht.length!==k.cameras.length&&(k.cameras.length=0,Rt=!0);for(let P=0;P<ht.length;P++){let de=ht[P],Bt=null;if(f!==null)Bt=f.getViewport(de);else{let Mt=u.getViewSubImage(d,de);Bt=Mt.viewport,P===0&&(t.setRenderTargetTextures(M,Mt.colorTexture,Mt.depthStencilTexture),t.setRenderTarget(M))}let Ut=C[P];Ut===void 0&&(Ut=new Ne,Ut.layers.enable(P),Ut.viewport=new Jt,C[P]=Ut),Ut.matrix.fromArray(de.transform.matrix),Ut.matrix.decompose(Ut.position,Ut.quaternion,Ut.scale),Ut.projectionMatrix.fromArray(de.projectionMatrix),Ut.projectionMatrixInverse.copy(Ut.projectionMatrix).invert(),Ut.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),P===0&&(k.matrix.copy(Ut.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Rt===!0&&k.cameras.push(Ut)}let vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let P=u.getDepthInformation(ht[0]);P&&P.isValid&&P.texture&&g.init(P,s.renderState)}if(vt&&vt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let P=0;P<ht.length;P++){let de=ht[P].camera;if(de){let Bt=p[de];Bt||(Bt=new rr,p[de]=Bt);let Ut=u.getCameraImage(de);Bt.sourceTexture=Ut}}}}for(let ht=0;ht<y.length;ht++){let Rt=E[ht],vt=y[ht];Rt!==null&&vt!==void 0&&vt.update(Rt,K,c||a)}_t&&_t(Y,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),m=null}let Lt=new ru;Lt.setAnimationLoop(Et),this.setAnimationLoop=function(Y){_t=Y},this.dispose=function(){}}},Gi=new Xe,hg=new Ft;function ug(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,zc(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,T,S,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,M)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,T,S):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ye&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ye&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let T=t.get(p),S=T.envMap,M=T.envMapRotation;S&&(g.envMap.value=S,Gi.copy(M),Gi.x*=-1,Gi.y*=-1,Gi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Gi.y*=-1,Gi.z*=-1),g.envMapRotation.value.setFromMatrix4(hg.makeRotationFromEuler(Gi)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,T,S){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*T,g.scale.value=S*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,T){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ye&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=T.texture,g.transmissionSamplerSize.value.set(T.width,T.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let T=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(T.matrixWorld),g.nearDistance.value=T.shadow.camera.near,g.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function fg(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,S){let M=S.program;n.uniformBlockBinding(T,M)}function c(T,S){let M=s[T.id];M===void 0&&(m(T),M=h(T),s[T.id]=M,T.addEventListener("dispose",g));let y=S.program;n.updateUBOMapping(T,y);let E=t.render.frame;r[T.id]!==E&&(d(T),r[T.id]=E)}function h(T){let S=u();T.__bindingPointIndex=S;let M=i.createBuffer(),y=T.__size,E=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,y,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,M),M}function u(){for(let T=0;T<o;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(T){let S=s[T.id],M=T.uniforms,y=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let E=0,A=M.length;E<A;E++){let R=Array.isArray(M[E])?M[E]:[M[E]];for(let _=0,v=R.length;_<v;_++){let C=R[_];if(f(C,E,_,y)===!0){let k=C.__offset,N=Array.isArray(C.value)?C.value:[C.value],L=0;for(let F=0;F<N.length;F++){let D=N[F],G=x(D);typeof D=="number"||typeof D=="boolean"?(C.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,k+L,C.__data)):D.isMatrix3?(C.__data[0]=D.elements[0],C.__data[1]=D.elements[1],C.__data[2]=D.elements[2],C.__data[3]=0,C.__data[4]=D.elements[3],C.__data[5]=D.elements[4],C.__data[6]=D.elements[5],C.__data[7]=0,C.__data[8]=D.elements[6],C.__data[9]=D.elements[7],C.__data[10]=D.elements[8],C.__data[11]=0):(D.toArray(C.__data,L),L+=G.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(T,S,M,y){let E=T.value,A=S+"_"+M;if(y[A]===void 0)return typeof E=="number"||typeof E=="boolean"?y[A]=E:y[A]=E.clone(),!0;{let R=y[A];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return y[A]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function m(T){let S=T.uniforms,M=0,y=16;for(let A=0,R=S.length;A<R;A++){let _=Array.isArray(S[A])?S[A]:[S[A]];for(let v=0,C=_.length;v<C;v++){let k=_[v],N=Array.isArray(k.value)?k.value:[k.value];for(let L=0,F=N.length;L<F;L++){let D=N[L],G=x(D),U=M%y,$=U%G.boundary,et=U+$;M+=$,et!==0&&y-et<G.storage&&(M+=y-et),k.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=M,M+=G.storage}}}let E=M%y;return E>0&&(M+=y-E),T.__size=M,T.__cache={},this}function x(T){let S={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(S.boundary=4,S.storage=4):T.isVector2?(S.boundary=8,S.storage=8):T.isVector3||T.isColor?(S.boundary=16,S.storage=12):T.isVector4?(S.boundary=16,S.storage=16):T.isMatrix3?(S.boundary=48,S.storage=48):T.isMatrix4?(S.boundary=64,S.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),S}function g(T){let S=T.target;S.removeEventListener("dispose",g);let M=a.indexOf(S.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let T in s)i.deleteBuffer(s[T]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var yo=class{constructor(t={}){let{canvas:e=Lh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,T=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,y=!1;this._outputColorSpace=an;let E=0,A=0,R=null,_=-1,v=null,C=new Jt,k=new Jt,N=null,L=new Ct(0),F=0,D=e.width,G=e.height,U=1,$=null,et=null,tt=new Jt(0,0,D,G),mt=new Jt(0,0,D,G),_t=!1,Et=new ys,Lt=!1,Y=!1,K=new Ft,ht=new O,Rt=new Jt,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qt=!1;function ke(){return R===null?U:1}let P=n;function de(w,B){return e.getContext(w,B)}try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",gt,!1),e.addEventListener("webglcontextcreationerror",nt,!1),P===null){let B="webgl2";if(P=de(B,w),P===null)throw de(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Bt,Ut,Mt,pe,bt,Gt,Ce,Me,I,b,W,J,j,Z,At,at,St,Tt,st,dt,Dt,wt,lt,Ht;function z(){Bt=new Im(P),Bt.init(),wt=new og(P,Bt),Ut=new Sm(P,Bt,t,wt),Mt=new rg(P,Bt),Ut.reversedDepthBuffer&&d&&Mt.buffers.depth.setReversed(!0),pe=new km(P),bt=new q0,Gt=new ag(P,Bt,Mt,bt,Ut,wt,pe),Ce=new wm(M),Me=new Cm(M),I=new Of(P),lt=new Mm(P,I),b=new Pm(P,I,pe,lt),W=new Um(P,b,I,pe),st=new Dm(P,Ut,Gt),at=new Tm(bt),J=new X0(M,Ce,Me,Bt,Ut,lt,at),j=new ug(M,bt),Z=new Z0,At=new tg(Bt),Tt=new vm(M,Ce,Me,Mt,W,f,l),St=new ig(M,W,Ut),Ht=new fg(P,pe,Ut,Mt),dt=new bm(P,Bt,pe),Dt=new Lm(P,Bt,pe),pe.programs=J.programs,M.capabilities=Ut,M.extensions=Bt,M.properties=bt,M.renderLists=Z,M.shadowMap=St,M.state=Mt,M.info=pe}z();let rt=new nl(M,P);this.xr=rt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let w=Bt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Bt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(w){w!==void 0&&(U=w,this.setSize(D,G,!1))},this.getSize=function(w){return w.set(D,G)},this.setSize=function(w,B,X=!0){if(rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=w,G=B,e.width=Math.floor(w*U),e.height=Math.floor(B*U),X===!0&&(e.style.width=w+"px",e.style.height=B+"px"),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(D*U,G*U).floor()},this.setDrawingBufferSize=function(w,B,X){D=w,G=B,U=X,e.width=Math.floor(w*X),e.height=Math.floor(B*X),this.setViewport(0,0,w,B)},this.getCurrentViewport=function(w){return w.copy(C)},this.getViewport=function(w){return w.copy(tt)},this.setViewport=function(w,B,X,q){w.isVector4?tt.set(w.x,w.y,w.z,w.w):tt.set(w,B,X,q),Mt.viewport(C.copy(tt).multiplyScalar(U).round())},this.getScissor=function(w){return w.copy(mt)},this.setScissor=function(w,B,X,q){w.isVector4?mt.set(w.x,w.y,w.z,w.w):mt.set(w,B,X,q),Mt.scissor(k.copy(mt).multiplyScalar(U).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(w){Mt.setScissorTest(_t=w)},this.setOpaqueSort=function(w){$=w},this.setTransparentSort=function(w){et=w},this.getClearColor=function(w){return w.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(w=!0,B=!0,X=!0){let q=0;if(w){let V=!1;if(R!==null){let it=R.texture.format;V=it===za||it===Fa||it===Na}if(V){let it=R.texture.type,ut=it===cn||it===di||it===vs||it===Ms||it===ka||it===Da,xt=Tt.getClearColor(),pt=Tt.getClearAlpha(),kt=xt.r,Nt=xt.g,It=xt.b;ut?(m[0]=kt,m[1]=Nt,m[2]=It,m[3]=pt,P.clearBufferuiv(P.COLOR,0,m)):(x[0]=kt,x[1]=Nt,x[2]=It,x[3]=pt,P.clearBufferiv(P.COLOR,0,x))}else q|=P.COLOR_BUFFER_BIT}B&&(q|=P.DEPTH_BUFFER_BIT),X&&(q|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",gt,!1),e.removeEventListener("webglcontextcreationerror",nt,!1),Tt.dispose(),Z.dispose(),At.dispose(),bt.dispose(),Ce.dispose(),Me.dispose(),W.dispose(),lt.dispose(),Ht.dispose(),J.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",An),rt.removeEventListener("sessionend",dl),bi.stop()};function ot(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function gt(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let w=pe.autoReset,B=St.enabled,X=St.autoUpdate,q=St.needsUpdate,V=St.type;z(),pe.autoReset=w,St.enabled=B,St.autoUpdate=X,St.needsUpdate=q,St.type=V}function nt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Q(w){let B=w.target;B.removeEventListener("dispose",Q),yt(B)}function yt(w){Ot(w),bt.remove(w)}function Ot(w){let B=bt.get(w).programs;B!==void 0&&(B.forEach(function(X){J.releaseProgram(X)}),w.isShaderMaterial&&J.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,X,q,V,it){B===null&&(B=vt);let ut=V.isMesh&&V.matrixWorld.determinant()<0,xt=Ju(w,B,X,q,V);Mt.setMaterial(q,ut);let pt=X.index,kt=1;if(q.wireframe===!0){if(pt=b.getWireframeAttribute(X),pt===void 0)return;kt=2}let Nt=X.drawRange,It=X.attributes.position,Zt=Nt.start*kt,re=(Nt.start+Nt.count)*kt;it!==null&&(Zt=Math.max(Zt,it.start*kt),re=Math.min(re,(it.start+it.count)*kt)),pt!==null?(Zt=Math.max(Zt,0),re=Math.min(re,pt.count)):It!=null&&(Zt=Math.max(Zt,0),re=Math.min(re,It.count));let ye=re-Zt;if(ye<0||ye===1/0)return;lt.setup(V,q,xt,X,pt);let ue,ae=dt;if(pt!==null&&(ue=I.get(pt),ae=Dt,ae.setIndex(ue)),V.isMesh)q.wireframe===!0?(Mt.setLineWidth(q.wireframeLinewidth*ke()),ae.setMode(P.LINES)):ae.setMode(P.TRIANGLES);else if(V.isLine){let Pt=q.linewidth;Pt===void 0&&(Pt=1),Mt.setLineWidth(Pt*ke()),V.isLineSegments?ae.setMode(P.LINES):V.isLineLoop?ae.setMode(P.LINE_LOOP):ae.setMode(P.LINE_STRIP)}else V.isPoints?ae.setMode(P.POINTS):V.isSprite&&ae.setMode(P.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)ds("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ae.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(Bt.get("WEBGL_multi_draw"))ae.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Pt=V._multiDrawStarts,me=V._multiDrawCounts,te=V._multiDrawCount,en=pt?I.get(pt).bytesPerElement:1,$i=bt.get(q).currentProgram.getUniforms();for(let nn=0;nn<te;nn++)$i.setValue(P,"_gl_DrawID",nn),ae.render(Pt[nn]/en,me[nn])}else if(V.isInstancedMesh)ae.renderInstances(Zt,ye,V.count);else if(X.isInstancedBufferGeometry){let Pt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,me=Math.min(X.instanceCount,Pt);ae.renderInstances(Zt,ye,me)}else ae.render(Zt,ye)};function he(w,B,X){w.transparent===!0&&w.side===Ze&&w.forceSinglePass===!1?(w.side=Ye,w.needsUpdate=!0,Er(w,B,X),w.side=Gn,w.needsUpdate=!0,Er(w,B,X),w.side=Ze):Er(w,B,X)}this.compile=function(w,B,X=null){X===null&&(X=w),p=At.get(X),p.init(B),S.push(p),X.traverseVisible(function(V){V.isLight&&V.layers.test(B.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),w!==X&&w.traverseVisible(function(V){V.isLight&&V.layers.test(B.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();let q=new Set;return w.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let it=V.material;if(it)if(Array.isArray(it))for(let ut=0;ut<it.length;ut++){let xt=it[ut];he(xt,X,V),q.add(xt)}else he(it,X,V),q.add(it)}),p=S.pop(),q},this.compileAsync=function(w,B,X=null){let q=this.compile(w,B,X);return new Promise(V=>{function it(){if(q.forEach(function(ut){bt.get(ut).currentProgram.isReady()&&q.delete(ut)}),q.size===0){V(w);return}setTimeout(it,10)}Bt.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let ne=null;function Nn(w){ne&&ne(w)}function An(){bi.stop()}function dl(){bi.start()}let bi=new ru;bi.setAnimationLoop(Nn),typeof self<"u"&&bi.setContext(self),this.setAnimationLoop=function(w){ne=w,rt.setAnimationLoop(w),w===null?bi.stop():bi.start()},rt.addEventListener("sessionstart",An),rt.addEventListener("sessionend",dl),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(B),B=rt.getCamera()),w.isScene===!0&&w.onBeforeRender(M,w,B,R),p=At.get(w,S.length),p.init(B),S.push(p),K.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Et.setFromProjectionMatrix(K,Tn,B.reversedDepth),Y=this.localClippingEnabled,Lt=at.init(this.clippingPlanes,Y),g=Z.get(w,T.length),g.init(),T.push(g),rt.enabled===!0&&rt.isPresenting===!0){let it=M.xr.getDepthSensingMesh();it!==null&&No(it,B,-1/0,M.sortObjects)}No(w,B,0,M.sortObjects),g.finish(),M.sortObjects===!0&&g.sort($,et),qt=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,qt&&Tt.addToRenderList(g,w),this.info.render.frame++,Lt===!0&&at.beginShadows();let X=p.state.shadowsArray;St.render(X,w,B),Lt===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=g.opaque,V=g.transmissive;if(p.setupLights(),B.isArrayCamera){let it=B.cameras;if(V.length>0)for(let ut=0,xt=it.length;ut<xt;ut++){let pt=it[ut];ml(q,V,w,pt)}qt&&Tt.render(w);for(let ut=0,xt=it.length;ut<xt;ut++){let pt=it[ut];pl(g,w,pt,pt.viewport)}}else V.length>0&&ml(q,V,w,B),qt&&Tt.render(w),pl(g,w,B);R!==null&&A===0&&(Gt.updateMultisampleRenderTarget(R),Gt.updateRenderTargetMipmap(R)),w.isScene===!0&&w.onAfterRender(M,w,B),lt.resetDefaultState(),_=-1,v=null,S.pop(),S.length>0?(p=S[S.length-1],Lt===!0&&at.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,T.pop(),T.length>0?g=T[T.length-1]:g=null};function No(w,B,X,q){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)X=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Et.intersectsSprite(w)){q&&Rt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(K);let ut=W.update(w),xt=w.material;xt.visible&&g.push(w,ut,xt,X,Rt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Et.intersectsObject(w))){let ut=W.update(w),xt=w.material;if(q&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Rt.copy(w.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Rt.copy(ut.boundingSphere.center)),Rt.applyMatrix4(w.matrixWorld).applyMatrix4(K)),Array.isArray(xt)){let pt=ut.groups;for(let kt=0,Nt=pt.length;kt<Nt;kt++){let It=pt[kt],Zt=xt[It.materialIndex];Zt&&Zt.visible&&g.push(w,ut,Zt,X,Rt.z,It)}}else xt.visible&&g.push(w,ut,xt,X,Rt.z,null)}}let it=w.children;for(let ut=0,xt=it.length;ut<xt;ut++)No(it[ut],B,X,q)}function pl(w,B,X,q){let V=w.opaque,it=w.transmissive,ut=w.transparent;p.setupLightsView(X),Lt===!0&&at.setGlobalState(M.clippingPlanes,X),q&&Mt.viewport(C.copy(q)),V.length>0&&wr(V,B,X),it.length>0&&wr(it,B,X),ut.length>0&&wr(ut,B,X),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function ml(w,B,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new pn(1,1,{generateMipmaps:!0,type:Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float")?pi:cn,minFilter:kn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$t.workingColorSpace}));let it=p.state.transmissionRenderTarget[q.id],ut=q.viewport||C;it.setSize(ut.z*M.transmissionResolutionScale,ut.w*M.transmissionResolutionScale);let xt=M.getRenderTarget(),pt=M.getActiveCubeFace(),kt=M.getActiveMipmapLevel();M.setRenderTarget(it),M.getClearColor(L),F=M.getClearAlpha(),F<1&&M.setClearColor(16777215,.5),M.clear(),qt&&Tt.render(X);let Nt=M.toneMapping;M.toneMapping=Yn;let It=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),Lt===!0&&at.setGlobalState(M.clippingPlanes,q),wr(w,X,q),Gt.updateMultisampleRenderTarget(it),Gt.updateRenderTargetMipmap(it),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let re=0,ye=B.length;re<ye;re++){let ue=B[re],ae=ue.object,Pt=ue.geometry,me=ue.material,te=ue.group;if(me.side===Ze&&ae.layers.test(q.layers)){let en=me.side;me.side=Ye,me.needsUpdate=!0,gl(ae,X,q,Pt,me,te),me.side=en,me.needsUpdate=!0,Zt=!0}}Zt===!0&&(Gt.updateMultisampleRenderTarget(it),Gt.updateRenderTargetMipmap(it))}M.setRenderTarget(xt,pt,kt),M.setClearColor(L,F),It!==void 0&&(q.viewport=It),M.toneMapping=Nt}function wr(w,B,X){let q=B.isScene===!0?B.overrideMaterial:null;for(let V=0,it=w.length;V<it;V++){let ut=w[V],xt=ut.object,pt=ut.geometry,kt=ut.group,Nt=ut.material;Nt.allowOverride===!0&&q!==null&&(Nt=q),xt.layers.test(X.layers)&&gl(xt,B,X,pt,Nt,kt)}}function gl(w,B,X,q,V,it){w.onBeforeRender(M,B,X,q,V,it),w.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),V.onBeforeRender(M,B,X,q,w,it),V.transparent===!0&&V.side===Ze&&V.forceSinglePass===!1?(V.side=Ye,V.needsUpdate=!0,M.renderBufferDirect(X,B,q,V,w,it),V.side=Gn,V.needsUpdate=!0,M.renderBufferDirect(X,B,q,V,w,it),V.side=Ze):M.renderBufferDirect(X,B,q,V,w,it),w.onAfterRender(M,B,X,q,V,it)}function Er(w,B,X){B.isScene!==!0&&(B=vt);let q=bt.get(w),V=p.state.lights,it=p.state.shadowsArray,ut=V.state.version,xt=J.getParameters(w,V.state,it,B,X),pt=J.getProgramCacheKey(xt),kt=q.programs;q.environment=w.isMeshStandardMaterial?B.environment:null,q.fog=B.fog,q.envMap=(w.isMeshStandardMaterial?Me:Ce).get(w.envMap||q.environment),q.envMapRotation=q.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,kt===void 0&&(w.addEventListener("dispose",Q),kt=new Map,q.programs=kt);let Nt=kt.get(pt);if(Nt!==void 0){if(q.currentProgram===Nt&&q.lightsStateVersion===ut)return _l(w,xt),Nt}else xt.uniforms=J.getUniforms(w),w.onBeforeCompile(xt,M),Nt=J.acquireProgram(xt,pt),kt.set(pt,Nt),q.uniforms=xt.uniforms;let It=q.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(It.clippingPlanes=at.uniform),_l(w,xt),q.needsLights=Qu(w),q.lightsStateVersion=ut,q.needsLights&&(It.ambientLightColor.value=V.state.ambient,It.lightProbe.value=V.state.probe,It.directionalLights.value=V.state.directional,It.directionalLightShadows.value=V.state.directionalShadow,It.spotLights.value=V.state.spot,It.spotLightShadows.value=V.state.spotShadow,It.rectAreaLights.value=V.state.rectArea,It.ltc_1.value=V.state.rectAreaLTC1,It.ltc_2.value=V.state.rectAreaLTC2,It.pointLights.value=V.state.point,It.pointLightShadows.value=V.state.pointShadow,It.hemisphereLights.value=V.state.hemi,It.directionalShadowMap.value=V.state.directionalShadowMap,It.directionalShadowMatrix.value=V.state.directionalShadowMatrix,It.spotShadowMap.value=V.state.spotShadowMap,It.spotLightMatrix.value=V.state.spotLightMatrix,It.spotLightMap.value=V.state.spotLightMap,It.pointShadowMap.value=V.state.pointShadowMap,It.pointShadowMatrix.value=V.state.pointShadowMatrix),q.currentProgram=Nt,q.uniformsList=null,Nt}function xl(w){if(w.uniformsList===null){let B=w.currentProgram.getUniforms();w.uniformsList=Es.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function _l(w,B){let X=bt.get(w);X.outputColorSpace=B.outputColorSpace,X.batching=B.batching,X.batchingColor=B.batchingColor,X.instancing=B.instancing,X.instancingColor=B.instancingColor,X.instancingMorph=B.instancingMorph,X.skinning=B.skinning,X.morphTargets=B.morphTargets,X.morphNormals=B.morphNormals,X.morphColors=B.morphColors,X.morphTargetsCount=B.morphTargetsCount,X.numClippingPlanes=B.numClippingPlanes,X.numIntersection=B.numClipIntersection,X.vertexAlphas=B.vertexAlphas,X.vertexTangents=B.vertexTangents,X.toneMapping=B.toneMapping}function Ju(w,B,X,q,V){B.isScene!==!0&&(B=vt),Gt.resetTextureUnits();let it=B.fog,ut=q.isMeshStandardMaterial?B.environment:null,xt=R===null?M.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Pi,pt=(q.isMeshStandardMaterial?Me:Ce).get(q.envMap||ut),kt=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Nt=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),It=!!X.morphAttributes.position,Zt=!!X.morphAttributes.normal,re=!!X.morphAttributes.color,ye=Yn;q.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ye=M.toneMapping);let ue=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ae=ue!==void 0?ue.length:0,Pt=bt.get(q),me=p.state.lights;if(Lt===!0&&(Y===!0||w!==v)){let Ve=w===v&&q.id===_;at.setState(q,w,Ve)}let te=!1;q.version===Pt.__version?(Pt.needsLights&&Pt.lightsStateVersion!==me.state.version||Pt.outputColorSpace!==xt||V.isBatchedMesh&&Pt.batching===!1||!V.isBatchedMesh&&Pt.batching===!0||V.isBatchedMesh&&Pt.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Pt.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Pt.instancing===!1||!V.isInstancedMesh&&Pt.instancing===!0||V.isSkinnedMesh&&Pt.skinning===!1||!V.isSkinnedMesh&&Pt.skinning===!0||V.isInstancedMesh&&Pt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Pt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Pt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Pt.instancingMorph===!1&&V.morphTexture!==null||Pt.envMap!==pt||q.fog===!0&&Pt.fog!==it||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==at.numPlanes||Pt.numIntersection!==at.numIntersection)||Pt.vertexAlphas!==kt||Pt.vertexTangents!==Nt||Pt.morphTargets!==It||Pt.morphNormals!==Zt||Pt.morphColors!==re||Pt.toneMapping!==ye||Pt.morphTargetsCount!==ae)&&(te=!0):(te=!0,Pt.__version=q.version);let en=Pt.currentProgram;te===!0&&(en=Er(q,B,V));let $i=!1,nn=!1,Ns=!1,ge=en.getUniforms(),un=Pt.uniforms;if(Mt.useProgram(en.program)&&($i=!0,nn=!0,Ns=!0),q.id!==_&&(_=q.id,nn=!0),$i||v!==w){Mt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ge.setValue(P,"projectionMatrix",w.projectionMatrix),ge.setValue(P,"viewMatrix",w.matrixWorldInverse);let $e=ge.map.cameraPosition;$e!==void 0&&$e.setValue(P,ht.setFromMatrixPosition(w.matrixWorld)),Ut.logarithmicDepthBuffer&&ge.setValue(P,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ge.setValue(P,"isOrthographic",w.isOrthographicCamera===!0),v!==w&&(v=w,nn=!0,Ns=!0)}if(V.isSkinnedMesh){ge.setOptional(P,V,"bindMatrix"),ge.setOptional(P,V,"bindMatrixInverse");let Ve=V.skeleton;Ve&&(Ve.boneTexture===null&&Ve.computeBoneTexture(),ge.setValue(P,"boneTexture",Ve.boneTexture,Gt))}V.isBatchedMesh&&(ge.setOptional(P,V,"batchingTexture"),ge.setValue(P,"batchingTexture",V._matricesTexture,Gt),ge.setOptional(P,V,"batchingIdTexture"),ge.setValue(P,"batchingIdTexture",V._indirectTexture,Gt),ge.setOptional(P,V,"batchingColorTexture"),V._colorsTexture!==null&&ge.setValue(P,"batchingColorTexture",V._colorsTexture,Gt));let fn=X.morphAttributes;if((fn.position!==void 0||fn.normal!==void 0||fn.color!==void 0)&&st.update(V,X,en),(nn||Pt.receiveShadow!==V.receiveShadow)&&(Pt.receiveShadow=V.receiveShadow,ge.setValue(P,"receiveShadow",V.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(un.envMap.value=pt,un.flipEnvMap.value=pt.isCubeTexture&&pt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&B.environment!==null&&(un.envMapIntensity.value=B.environmentIntensity),nn&&(ge.setValue(P,"toneMappingExposure",M.toneMappingExposure),Pt.needsLights&&$u(un,Ns),it&&q.fog===!0&&j.refreshFogUniforms(un,it),j.refreshMaterialUniforms(un,q,U,G,p.state.transmissionRenderTarget[w.id]),Es.upload(P,xl(Pt),un,Gt)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Es.upload(P,xl(Pt),un,Gt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ge.setValue(P,"center",V.center),ge.setValue(P,"modelViewMatrix",V.modelViewMatrix),ge.setValue(P,"normalMatrix",V.normalMatrix),ge.setValue(P,"modelMatrix",V.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let Ve=q.uniformsGroups;for(let $e=0,Fo=Ve.length;$e<Fo;$e++){let Si=Ve[$e];Ht.update(Si,en),Ht.bind(Si,en)}}return en}function $u(w,B){w.ambientLightColor.needsUpdate=B,w.lightProbe.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function Qu(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(w,B,X){let q=bt.get(w);q.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),bt.get(w.texture).__webglTexture=B,bt.get(w.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:X,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,B){let X=bt.get(w);X.__webglFramebuffer=B,X.__useDefaultFramebuffer=B===void 0};let ju=P.createFramebuffer();this.setRenderTarget=function(w,B=0,X=0){R=w,E=B,A=X;let q=!0,V=null,it=!1,ut=!1;if(w){let pt=bt.get(w);if(pt.__useDefaultFramebuffer!==void 0)Mt.bindFramebuffer(P.FRAMEBUFFER,null),q=!1;else if(pt.__webglFramebuffer===void 0)Gt.setupRenderTarget(w);else if(pt.__hasExternalTextures)Gt.rebindTextures(w,bt.get(w.texture).__webglTexture,bt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let It=w.depthTexture;if(pt.__boundDepthTexture!==It){if(It!==null&&bt.has(It)&&(w.width!==It.image.width||w.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(w)}}let kt=w.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(ut=!0);let Nt=bt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Nt[B])?V=Nt[B][X]:V=Nt[B],it=!0):w.samples>0&&Gt.useMultisampledRTT(w)===!1?V=bt.get(w).__webglMultisampledFramebuffer:Array.isArray(Nt)?V=Nt[X]:V=Nt,C.copy(w.viewport),k.copy(w.scissor),N=w.scissorTest}else C.copy(tt).multiplyScalar(U).floor(),k.copy(mt).multiplyScalar(U).floor(),N=_t;if(X!==0&&(V=ju),Mt.bindFramebuffer(P.FRAMEBUFFER,V)&&q&&Mt.drawBuffers(w,V),Mt.viewport(C),Mt.scissor(k),Mt.setScissorTest(N),it){let pt=bt.get(w.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+B,pt.__webglTexture,X)}else if(ut){let pt=B;for(let kt=0;kt<w.textures.length;kt++){let Nt=bt.get(w.textures[kt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+kt,Nt.__webglTexture,X,pt)}}else if(w!==null&&X!==0){let pt=bt.get(w.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,pt.__webglTexture,X)}_=-1},this.readRenderTargetPixels=function(w,B,X,q,V,it,ut,xt=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pt=bt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ut!==void 0&&(pt=pt[ut]),pt){Mt.bindFramebuffer(P.FRAMEBUFFER,pt);try{let kt=w.textures[xt],Nt=kt.format,It=kt.type;if(!Ut.textureFormatReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ut.textureTypeReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-q&&X>=0&&X<=w.height-V&&(w.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+xt),P.readPixels(B,X,q,V,wt.convert(Nt),wt.convert(It),it))}finally{let kt=R!==null?bt.get(R).__webglFramebuffer:null;Mt.bindFramebuffer(P.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(w,B,X,q,V,it,ut,xt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pt=bt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ut!==void 0&&(pt=pt[ut]),pt)if(B>=0&&B<=w.width-q&&X>=0&&X<=w.height-V){Mt.bindFramebuffer(P.FRAMEBUFFER,pt);let kt=w.textures[xt],Nt=kt.format,It=kt.type;if(!Ut.textureFormatReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ut.textureTypeReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Zt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Zt),P.bufferData(P.PIXEL_PACK_BUFFER,it.byteLength,P.STREAM_READ),w.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+xt),P.readPixels(B,X,q,V,wt.convert(Nt),wt.convert(It),0);let re=R!==null?bt.get(R).__webglFramebuffer:null;Mt.bindFramebuffer(P.FRAMEBUFFER,re);let ye=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await kh(P,ye,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Zt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,it),P.deleteBuffer(Zt),P.deleteSync(ye),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,B=null,X=0){let q=Math.pow(2,-X),V=Math.floor(w.image.width*q),it=Math.floor(w.image.height*q),ut=B!==null?B.x:0,xt=B!==null?B.y:0;Gt.setTexture2D(w,0),P.copyTexSubImage2D(P.TEXTURE_2D,X,0,0,ut,xt,V,it),Mt.unbindTexture()};let tf=P.createFramebuffer(),ef=P.createFramebuffer();this.copyTextureToTexture=function(w,B,X=null,q=null,V=0,it=null){it===null&&(V!==0?(ds("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),it=V,V=0):it=0);let ut,xt,pt,kt,Nt,It,Zt,re,ye,ue=w.isCompressedTexture?w.mipmaps[it]:w.image;if(X!==null)ut=X.max.x-X.min.x,xt=X.max.y-X.min.y,pt=X.isBox3?X.max.z-X.min.z:1,kt=X.min.x,Nt=X.min.y,It=X.isBox3?X.min.z:0;else{let fn=Math.pow(2,-V);ut=Math.floor(ue.width*fn),xt=Math.floor(ue.height*fn),w.isDataArrayTexture?pt=ue.depth:w.isData3DTexture?pt=Math.floor(ue.depth*fn):pt=1,kt=0,Nt=0,It=0}q!==null?(Zt=q.x,re=q.y,ye=q.z):(Zt=0,re=0,ye=0);let ae=wt.convert(B.format),Pt=wt.convert(B.type),me;B.isData3DTexture?(Gt.setTexture3D(B,0),me=P.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Gt.setTexture2DArray(B,0),me=P.TEXTURE_2D_ARRAY):(Gt.setTexture2D(B,0),me=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,B.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,B.unpackAlignment);let te=P.getParameter(P.UNPACK_ROW_LENGTH),en=P.getParameter(P.UNPACK_IMAGE_HEIGHT),$i=P.getParameter(P.UNPACK_SKIP_PIXELS),nn=P.getParameter(P.UNPACK_SKIP_ROWS),Ns=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,ue.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ue.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,kt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Nt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,It);let ge=w.isDataArrayTexture||w.isData3DTexture,un=B.isDataArrayTexture||B.isData3DTexture;if(w.isDepthTexture){let fn=bt.get(w),Ve=bt.get(B),$e=bt.get(fn.__renderTarget),Fo=bt.get(Ve.__renderTarget);Mt.bindFramebuffer(P.READ_FRAMEBUFFER,$e.__webglFramebuffer),Mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,Fo.__webglFramebuffer);for(let Si=0;Si<pt;Si++)ge&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,bt.get(w).__webglTexture,V,It+Si),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,bt.get(B).__webglTexture,it,ye+Si)),P.blitFramebuffer(kt,Nt,ut,xt,Zt,re,ut,xt,P.DEPTH_BUFFER_BIT,P.NEAREST);Mt.bindFramebuffer(P.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(V!==0||w.isRenderTargetTexture||bt.has(w)){let fn=bt.get(w),Ve=bt.get(B);Mt.bindFramebuffer(P.READ_FRAMEBUFFER,tf),Mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,ef);for(let $e=0;$e<pt;$e++)ge?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,fn.__webglTexture,V,It+$e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,fn.__webglTexture,V),un?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ve.__webglTexture,it,ye+$e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ve.__webglTexture,it),V!==0?P.blitFramebuffer(kt,Nt,ut,xt,Zt,re,ut,xt,P.COLOR_BUFFER_BIT,P.NEAREST):un?P.copyTexSubImage3D(me,it,Zt,re,ye+$e,kt,Nt,ut,xt):P.copyTexSubImage2D(me,it,Zt,re,kt,Nt,ut,xt);Mt.bindFramebuffer(P.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else un?w.isDataTexture||w.isData3DTexture?P.texSubImage3D(me,it,Zt,re,ye,ut,xt,pt,ae,Pt,ue.data):B.isCompressedArrayTexture?P.compressedTexSubImage3D(me,it,Zt,re,ye,ut,xt,pt,ae,ue.data):P.texSubImage3D(me,it,Zt,re,ye,ut,xt,pt,ae,Pt,ue):w.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,it,Zt,re,ut,xt,ae,Pt,ue.data):w.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,it,Zt,re,ue.width,ue.height,ae,ue.data):P.texSubImage2D(P.TEXTURE_2D,it,Zt,re,ut,xt,ae,Pt,ue);P.pixelStorei(P.UNPACK_ROW_LENGTH,te),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,en),P.pixelStorei(P.UNPACK_SKIP_PIXELS,$i),P.pixelStorei(P.UNPACK_SKIP_ROWS,nn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ns),it===0&&B.generateMipmaps&&P.generateMipmap(me),Mt.unbindTexture()},this.initRenderTarget=function(w){bt.get(w).__webglFramebuffer===void 0&&Gt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Gt.setTextureCube(w,0):w.isData3DTexture?Gt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Gt.setTexture2DArray(w,0):Gt.setTexture2D(w,0),Mt.unbindTexture()},this.resetState=function(){E=0,A=0,R=null,Mt.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=$t._getDrawingBufferColorSpace(t),e.unpackColorSpace=$t._getUnpackColorSpace()}};var hu=window.NobetSim,{WALLS:Jn,FURN:Te,SPOTS:uu,HOMES:fu,PHONE:Rs,CAB:du,TEA:bv,PUDDLE:qi}=hu,Cs=hu.FENER||{r:340,aci:.6,yakin:120},tn={x:0,z:40,w:1280,h:720},xr={x0:32,x1:1248,z0:108,z1:692},pu=41,Yi=35,_r=96,se=(i,t=0,e=1)=>i<t?t:i>e?e:i,Ke=(i,t,e)=>i+(t-i)*e,$n=(i,t,e)=>{let n=se((e-i)/(t-i));return n*n*(3-2*n)},Be=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),Is=(i,t)=>{let e=(t-i)%6.28318530718;return e>Math.PI&&(e-=6.28318530718),e<-Math.PI&&(e+=6.28318530718),e};var we={tIsik:{value:null},tDip:{value:null},uHar:{value:new Jt(tn.x,tn.z,1/tn.w,1/tn.h)},uGok:{value:new Ct},uYer:{value:new Ct},uAy:{value:new Ct},uAyYon:{value:new O(-.5,1,-.42).normalize()},uFener:{value:new Ct("#ffe7bd")},uKar:{value:0},uEkr:{value:new Kt(1,1)},uVin:{value:.5},uZaman:{value:0},uKimlik:{value:0},uSafak:{value:0}},mu=`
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
`,yu=(i,t,e,n={})=>new be({uniforms:{...po.clone(ct.lights),...we,...i},vertexShader:t,fragmentShader:e,lights:!0,...n}),dg=gu+`
attribute vec4 renk; varying vec3 vR; varying vec2 vM;
#ifdef KIP_RENK
  attribute vec3 kipRenk;
#endif
void main(){
  vR = renk.rgb * renk.rgb; float q = floor(renk.a * 255. + .5); vM = vec2(mod(q, 16.) / 15., floor(q / 16.) / 15. * 4.);
  #ifdef KIP_RENK
    vR *= kipRenk;
  #endif
`+xu+_u+"}",pg=mu+`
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
}`,Qn=(i={})=>yu({uEsya:{value:1},uIsima:{value:1},uVurgu:{value:new Ct(0,0,0)}},dg,pg,i),mg=gu+`
attribute vec4 bolge; attribute vec2 yuz; varying vec4 vB; varying vec2 vY; varying float vYuk;
void main(){ vB = bolge * .25; vY = yuz * 2.; vYuk = position.y;
`+xu+_u+"}",gg=mu+`
varying vec4 vB; varying vec2 vY; varying float vYuk;
uniform vec3 uA, uB, uC, uD, uE, uKimlikR; uniform sampler2D tYuz; uniform vec4 uGoz, uAgiz, uBakis; uniform float uAl, uKizar, uTuy, uParla, uTaban, uSol;
float bol(float d){ float w = fwidth(d) * .75 + 1e-5; return smoothstep(-w, w, d); }
vec4 parca(vec2 p, vec2 mer, vec2 boy, vec4 h){ vec2 q = (p - mer) / boy + .5; vec2 k = step(vec2(0.), q) * step(q, vec2(1.)); vec4 t = texture2D(tYuz, h.xy + clamp(q, .004, .996) * h.zw); return t * k.x * k.y; }
void main(){
  vec3 N = normalize(vN), V = normalize(cameraPosition - vW), c = uA;
  c = mix(c, uB, bol(vB.x)); c = mix(c, uE, bol(vB.w)); c = mix(c, uC, bol(vB.y)); float ten = bol(vB.z); c = mix(c, uD, ten); float parlak = 0., gozM = 0.;
  if (vY.x > -1.5) { // y\xFCz: g\xF6z ve a\u011F\u0131z ayr\u0131 h\xFCcre, bak\u0131\u015F kayd\u0131r\u0131r
    vec2 p = vY;
    vec2 yk = vec2(abs(p.x) - .60, p.y + .26); c = mix(c, c * vec3(1.06, .52, .50) + vec3(.10, 0., .02), uAl * exp(-dot(yk, yk) * 26.) * .85);
    c = mix(c, vec3(.86, .16, .13), uKizar * .62);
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
}`,vu=(i,t)=>{let e=n=>({value:new Ct(n)});return yu({uA:e(i.A),uB:e(i.B),uC:e(i.C),uD:e(i.D),uE:e(i.E),uKimlikR:{value:new O},tYuz:{value:t},uGoz:{value:new Jt},uAgiz:{value:new Jt},uBakis:{value:new Jt},uAl:{value:1},uKizar:{value:0},uTuy:{value:i.tuy??1},uParla:{value:i.parla??1},uTaban:{value:i.taban??1},uSol:{value:1}},mg,gg)};var Mu=24,mi=3,xg=[{x:-200,y:xr.z1,w:2e3,h:60},{x:-200,y:xr.z0-60,w:2e3,h:60},{x:xr.x0-60,y:0,w:60,h:900},{x:xr.x1,y:0,w:60,h:900}],_g=Jn.concat(xg);function sl(i,t,e,n,s,r){let a=s;for(let o of _g){let l=-1e9,c=1e9;if(Math.abs(e)>1e-6){let h=(o.x-i)/e,u=(o.x+o.w-i)/e;l=Math.max(l,Math.min(h,u)),c=Math.min(c,Math.max(h,u))}else if(i<o.x||i>o.x+o.w)continue;if(Math.abs(n)>1e-6){let h=(o.y-t)/n,u=(o.y+o.h-t)/n;l=Math.max(l,Math.min(h,u)),c=Math.min(c,Math.max(h,u))}else if(t<o.y||t>o.y+o.h)continue;c>=l&&c>0&&l<a&&(a=Math.max(0,l))}if(r)for(let o of r){let l=o.x-i,c=o.y-t,h=l*e+c*n;if(h<8||h>a)continue;l*l+c*c-h*h<o.r*o.r&&(a=Math.min(a,h+4))}return a}var Mo=class{constructor(t){let e=pi;!t.extensions.has("EXT_color_buffer_half_float")&&!t.extensions.has("EXT_color_buffer_float")&&(e=cn),this.hedef=new pn(320,180,{type:e,minFilter:He,magFilter:He,depthBuffer:!1,generateMipmaps:!1}),this.isik=[],this.renk=Array.from({length:Mu},()=>new Jt),this.P=[],this.M=[],this.I=[],this.malz=new be({uniforms:{uR:{value:this.renk},uH:{value:new Jt(tn.x,tn.z,1/tn.w,1/tn.h)},uYon:{value:new Jt(0,1,.8,.95)},uYak:{value:new Kt(3,.3)}},depthTest:!1,depthWrite:!1,transparent:!0,blending:Ma,blendEquation:In,blendSrc:zi,blendDst:zi,blendSrcAlpha:zi,blendDstAlpha:zi,vertexShader:`attribute vec4 mer; varying vec3 vD; varying vec4 vR; uniform vec4 uR[${Mu}]; uniform vec4 uH; void main(){ vR = uR[int(mer.w + .5)]; vD = vec3((position.xy - mer.xy) / mer.z, mer.w); gl_Position = max(max(vR.r, vR.g), max(vR.b, vR.a)) <= 0. ? vec4(3., 3., 3., 1.) : vec4((position.xy - uH.xy) * uH.zw * 2. - 1., 0., 1.); }`,fragmentShader:"varying vec3 vD; varying vec4 vR; uniform vec4 uYon; uniform vec2 uYak; void main(){ float d = length(vD.xy), f = max(0., 1. - d * d); f *= f; f = f * (.35 + .65 / (1. + d * d * 7.)); if (vD.z < .5) { float c = dot(vD.xy / max(d, .001), uYon.xy); f = (.26 + .74 * pow(max(0., 1. - d), 1.2)) * (1. - smoothstep(.90, 1., d)) * smoothstep(uYon.z, uYon.w, c) * smoothstep(.0, .10, d) + uYak.y * (1. - smoothstep(.45, 1., d * uYak.x)); } gl_FragColor = vR * f; }"}),this.sahne=new Di,this.kam=new ki,this.kurulu=!1,this.fN=96*mi,this.fener={x:625,y:300,r:380}}ekle(t,e,n,s,r,a=0){let o={ad:t,x:e,y:n,r:s,renk:new Ct(r),guc:a,no:this.isik.length+1};return this.isik.push(o),o}kur(){let t=[],e=[],n=[],s=[[0,0],[5,3],[-4,5]];for(let o=0;o<this.fN+mi;o++)t.push(0,0,0),e.push(0,0,1,0);let r=this.fN/mi+1;for(let o=0;o<mi;o++)for(let l=1;l<r-1;l++)n.push(o*r,o*r+l,o*r+l+1);for(let o of this.isik)for(let[l,c]of s){let h=o.x+l,u=o.y+c,d=[];for(let m=0;m<28;m++)d.push(-Math.PI+m/28*2*Math.PI);for(let m of Jn)for(let[x,g]of[[m.x,m.y],[m.x+m.w,m.y],[m.x,m.y+m.h],[m.x+m.w,m.y+m.h]])if(Math.hypot(x-h,g-u)<o.r){let p=Math.atan2(g-u,x-h);d.push(p-3e-4,p+3e-4)}d.sort((m,x)=>m-x);let f=t.length/3;t.push(h,u,0),e.push(o.x,o.y,o.r,o.no);for(let m of d){let x=sl(h,u,Math.cos(m),Math.sin(m),o.r*1.12);t.push(h+Math.cos(m)*x,u+Math.sin(m)*x,0),e.push(o.x,o.y,o.r,o.no)}for(let m=0;m<d.length;m++)n.push(f,f+1+m,f+1+(m+1)%d.length)}let a=new qe;this.pos=new oe(new Float32Array(t),3),this.mer=new oe(new Float32Array(e),4),this.pos.setUsage(Kn),this.mer.setUsage(Kn),a.setAttribute("position",this.pos),a.setAttribute("mer",this.mer),a.setIndex(n),this.ag=new ce(a,this.malz),this.malz.side=Ze,this.ag.frustumCulled=!1,this.sahne.add(this.ag),this.kurulu=!0}fenerKur(t,e,n,s,r,a,o,l,c){let h=this.pos.array,u=this.mer.array,d=this.fN/mi+1,f=r*1.06,m=Math.cos(n),x=Math.sin(n),g=this.aci||(this.aci=[]),p=0;for(let T=0;T<mi;T++){let S=(T-1)*4.5,M=t-x*S,y=e+m*S,E=T<2?c:null;g.length=0;for(let v=0;v<=26;v++)g.push((v/13-1)*f);let A=(v,C,k)=>{let N=Math.atan2(C-y,v-M)-n;N-=Math.round(N/6.28318530718)*6.28318530718;for(let L of k){let F=N+L;Math.abs(F)<f&&g.length<78&&g.push(F)}};if(E)for(let v of E){let C=Math.hypot(v.x-M,v.y-y);if(C>v.r+4&&C<s){let k=Math.asin(v.r/C);A(v.x,v.y,[-k-.004,-k+.004,k-.004,k+.004])}}for(let v of Jn)for(let C of[v.x,v.x+v.w])for(let k of[v.y,v.y+v.h])Math.hypot(C-M,k-y)<s&&A(C,k,[-.002,.002]);g.sort((v,C)=>v-C);let R=g.length,_=d-1-R;for(let v=0;v<d;v++,p++){let C=M,k=y;if(v){let N=v<=R,L=n+(N?g[v-1]:f+(v-R)/_*(2*Math.PI-2*f)),F=Math.cos(L),D=Math.sin(L),G=sl(M,y,F,D,N?s:a*1.02,N?E:null);C+=F*G,k+=D*G}h[p*3]=C,h[p*3+1]=k,u[p*4]=t,u[p*4+1]=e,u[p*4+2]=s,u[p*4+3]=0}}this.pos.clearUpdateRanges(),this.mer.clearUpdateRanges(),this.pos.addUpdateRange(0,p*3),this.mer.addUpdateRange(0,p*4),this.pos.needsUpdate=this.mer.needsUpdate=!0,this.renk[0].set(0,0,0,o/mi),this.malz.uniforms.uYon.value.set(m,x,Math.cos(r*1.03),Math.cos(r*.84)),this.malz.uniforms.uYak.value.set(s/a,l)}ciz(t){for(let n of this.isik)this.renk[n.no].set(n.renk.r,n.renk.g,n.renk.b,0).multiplyScalar(Math.max(0,n.guc)/mi);let e=t.getRenderTarget();t.setRenderTarget(this.hedef),t.setClearColor(0,0),t.clear(!0,!1,!1),t.render(this.sahne,this.kam),t.setRenderTarget(e)}},bo=class{constructor(t,e=10){this.n=e;let n=new qe,s=[],r=[];for(let a=0;a<=e;a++)if(r.push(0,a/e*2-1,1,a/e*2-1),a<e){let o=a*2;s.push(o,o+1,o+3,o,o+3,o+2)}this.pos=new oe(new Float32Array((e+1)*6),3),this.pos.setUsage(Kn),this.uv=new oe(new Float32Array(r),2),this.uv.setUsage(Kn),n.setAttribute("position",this.pos),n.setAttribute("uv",this.uv),n.setIndex(s),this.malz=new be({transparent:!0,depthWrite:!1,side:Ze,blending:Fi,uniforms:{uR:{value:new Ct},uG:{value:0}},vertexShader:"varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"varying vec2 vU; uniform vec3 uR; uniform float uG; void main(){ float u = clamp(vU.x, 0., 1.), k = max(0., 1. - vU.y * vU.y); gl_FragColor = vec4(uR * uG * pow(1. - u, 1.7) * k * k * smoothstep(0., .04, u), 1.); }"}),this.ag=new ce(n,this.malz),this.ag.frustumCulled=!1,this.ag.renderOrder=5,t.add(this.ag)}kur(t,e,n,s,r,a,o,l){let c=this.pos.array,h=this.uv.array,u=-Math.sin(s),d=Math.cos(s);if(this.ag.visible=o>.01,!!this.ag.visible){for(let f=0;f<=this.n;f++){let m=f/this.n*2-1,x=s+m*r*.92,g=Math.min(sl(e,n,Math.cos(x),Math.sin(x),a),a),p=f*6;c[p]=t.x+u*m*4,c[p+1]=t.y,c[p+2]=t.z+d*m*4,c[p+3]=e+Math.cos(x)*g,c[p+4]=Math.max(4,t.y*(1-g/a)),c[p+5]=n+Math.sin(x)*g,h[f*4+2]=g/a}this.pos.needsUpdate=this.uv.needsUpdate=!0,this.malz.uniforms.uR.value.copy(l),this.malz.uniforms.uG.value=o}}};function bu(i,t=[]){let s=new Uint8Array(518400);for(let a=0;a<270;a++)for(let o=0;o<480;o++){let l=tn.x+(o+.5)*tn.w/480,c=tn.z+(a+.5)*tn.h/270,h=1;for(let f of i){let m=Math.max(f.x-l,0,l-f.x-f.w),x=Math.max(f.y-c,0,c-f.y-f.h),g=Math.sqrt(m*m+x*x);if(g<(f.g||40)){let p=1-g/(f.g||40);h*=1-(f.k||.5)*p*p}}let u=0;for(let[f,m]of t){let x=(c-138)/128,g=(l-f-(c-108)*.5)/m;if(x<-.12||x>1.12||Math.abs(g)>.62)continue;let p=(T,S)=>{let M=Math.min(1,Math.max(0,T/S));return M*M*(3-2*M)};u=Math.max(u,p(.5-Math.abs(g)+.05,.1)*p(.5-Math.abs(x-.5)+.03,.06)*(.25+.75*p(Math.abs(g)-.012,.05))*(.25+.75*p(Math.abs(x-.48)-.012,.05))*(1-x*.35))}let d=(a*480+o)*4;s[d]=Math.round(Math.max(.25,h)*255),s[d+1]=Math.round(u*255),s[d+2]=0,s[d+3]=255}let r=new Ui(s,480,270);return r.minFilter=r.magFilter=He,r.needsUpdate=!0,r}var yg=new Ft,yr=new O,So=new O,vr=new Ct,Su=new zt;function vg(i,t,e,n){n=Math.min(n,i/2.01,t/2.01,e/2.01);let s=[],r=[],a=[],o=i/2,l=t/2,c=e/2,h=[[0,1,2],[1,2,0],[2,0,1]],u=[o,l,c],d={},f=(g,p,T,S)=>{let M=g+""+p+T+S;if(d[M]!=null)return d[M];let y=[p,T,S],E=[0,0,0],A=[0,0,0];for(let R=0;R<3;R++)E[R]=y[R]*(R===g?u[R]:u[R]-n);return A[g]=y[g],s.push(...E),r.push(...A),d[M]=s.length/3-1},m=(g,p,T)=>{let S=[s[g*3],s[g*3+1],s[g*3+2]],M=[s[p*3],s[p*3+1],s[p*3+2]],y=[s[T*3],s[T*3+1],s[T*3+2]],E=M.map((v,C)=>v-S[C]),A=y.map((v,C)=>v-S[C]),R=[E[1]*A[2]-E[2]*A[1],E[2]*A[0]-E[0]*A[2],E[0]*A[1]-E[1]*A[0]],_=[S[0]+M[0]+y[0],S[1]+M[1]+y[1],S[2]+M[2]+y[2]];R[0]*_[0]+R[1]*_[1]+R[2]*_[2]>=0?a.push(g,p,T):a.push(g,T,p)},x=(g,p,T,S)=>{m(g,p,T),m(g,T,S)};for(let[g,p,T]of h)for(let S of[-1,1]){let M=(y,E)=>{let A=[0,0,0];return A[g]=S,A[p]=y,A[T]=E,f(g,...A)};x(M(-1,-1),M(1,-1),M(1,1),M(-1,1))}for(let[g,p,T]of h)for(let S of[-1,1])for(let M of[-1,1]){let y=(E,A)=>{let R=[0,0,0];return R[g]=A,R[p]=S,R[T]=M,f(E,...R)};x(y(p,-1),y(p,1),y(T,1),y(T,-1))}for(let g of[-1,1])for(let p of[-1,1])for(let T of[-1,1])m(f(0,g,p,T),f(1,g,p,T),f(2,g,p,T));return{P:s,N:r,I:a}}function Tu(i,t,e,n=.5,s=.5,r=16,a=10){let o=[],l=[],c=[],h=(u,d)=>Math.sign(u)*Math.pow(Math.abs(u),d);for(let u=0;u<=a;u++)for(let d=0;d<=r;d++){let f=-Math.PI/2+Math.PI*u/a,m=2*Math.PI*d/r,x=Math.cos(f),g=Math.sin(f),p=Math.cos(m),T=Math.sin(m);o.push(i/2*h(x,n)*h(p,s),t/2*h(g,n),e/2*h(x,n)*h(T,s));let S=h(x,2-n)*h(p,2-s)/i,M=h(g,2-n)/t,y=h(x,2-n)*h(T,2-s)/e,E=Math.hypot(S,M,y)||1;E<1e-6&&(S=0,M=Math.sign(g),y=0),l.push(S/E,M/E,y/E)}for(let u=0;u<a;u++)for(let d=0;d<r;d++){let f=u*(r+1)+d,m=f+1,x=f+r+1,g=x+1;c.push(f,x,m,m,x,g)}return{P:o,N:l,I:c}}function Mg(i,t=16){let e=[],n=[],s=[],r=i.length;for(let a=0;a<r;a++){let o=i[Math.max(0,a-1)],l=i[Math.min(r-1,a+1)],c=i[a],h=l[0]-o[0],u=l[1]-o[1];a&&o[0]===c[0]&&o[1]===c[1]?(h=l[0]-c[0],u=l[1]-c[1]):a<r-1&&l[0]===c[0]&&l[1]===c[1]&&(h=c[0]-o[0],u=c[1]-o[1]);let d=Math.hypot(h,u)||1,f=u/d,m=-h/d;for(let x=0;x<=t;x++){let g=x/t*Math.PI*2,p=Math.cos(g),T=Math.sin(g);e.push(c[0]*p,c[1],c[0]*T),n.push(f*p,m,f*T)}}for(let a=0;a<r-1;a++)for(let o=0;o<t;o++){let l=a*(t+1)+o,c=l+1,h=l+t+1,u=h+1;s.push(l,h,c,c,h,u)}return{P:e,N:n,I:s}}function bg(i,t,e=24,n=8,s=!1){let r=new ar(i.map(h=>new O(...h)),s),a=r.computeFrenetFrames(e,s),o=[],l=[],c=[];for(let h=0;h<=e;h++){let u=r.getPointAt(h/e),d=typeof t=="function"?t(h/e):t;for(let f=0;f<=n;f++){let m=f/n*2*Math.PI,x=Math.cos(m),g=Math.sin(m),p=a.normals[h],T=a.binormals[h],S=p.x*x+T.x*g,M=p.y*x+T.y*g,y=p.z*x+T.z*g;o.push(u.x+S*d,u.y+M*d,u.z+y*d),l.push(S,M,y)}}for(let h=0;h<e;h++)for(let u=0;u<n;u++){let d=h*(n+1)+u,f=d+1,m=d+n+1,x=m+1;c.push(d,f,m,f,x,m)}if(!s)for(let[h,u]of[[0,-1],[e,1]]){let d=r.getTangentAt(h/e),f=r.getPointAt(h/e),m=o.length/3;o.push(f.x,f.y,f.z),l.push(d.x*u,d.y*u,d.z*u);for(let x=0;x<=n;x++){let g=(h*(n+1)+x)*3;o.push(o[g],o[g+1],o[g+2]),l.push(d.x*u,d.y*u,d.z*u)}for(let x=0;x<n;x++)u>0?c.push(m,m+1+x,m+2+x):c.push(m,m+2+x,m+1+x)}return{P:o,N:l,I:c}}function Sg(i,t,e=0,n=5){let s=[0,0,0],r=[0,1,0],a=[];e=Math.min(e,i/2,t/2);let o=[];for(let[l,c,h]of[[1,1,0],[-1,1,90],[-1,-1,180],[1,-1,270]])for(let u=0;u<=(e?n:0);u++){let d=(h+(e?90*u/n:45))*Math.PI/180;o.push([l*(i/2-e)+Math.cos(d)*e,c*(t/2-e)+Math.sin(d)*e])}for(let[l,c]of o)s.push(l,0,c),r.push(0,1,0);for(let l=0;l<o.length;l++)a.push(0,1+(l+1)%o.length,1+l);return{P:s,N:r,I:a}}function Tg(i,t,e,n=0,s=14,r=16){let a=[],o=[],l=[],c=(f,m)=>Math.sign(f)*(1-Math.pow(1-Math.min(1,Math.abs(f)),m)),h=(f,m)=>{let x=Math.pow(Math.max(0,1-Math.pow(Math.abs(f),5)),.55),g=m<0?1:Math.pow(Math.max(0,1-Math.pow(m,6)),.6),p=Math.sin(f*3.1+m*4.2+n)*.1+Math.sin(f*6.3-m*7.1+n*2.3)*.055+Math.sin(m*11+f*2+n)*.035+Math.max(0,.5-Math.abs(f+.1*Math.sin(n))*1.1)*.22;return t*(.12+.88*x*g*(.74+p))},u=f=>i/2*f,d=f=>e/2*f;for(let f=0;f<=r;f++)for(let m=0;m<=s;m++){let x=c(m/s*2-1,1.5),g=c(f/r*2-1,1.4),p=.015,T=(h(Math.min(1,x+p),g)-h(Math.max(-1,x-p),g))/(i*p),S=(h(x,Math.min(1,g+p))-h(x,Math.max(-1,g-p)))/(e*p),M=Math.hypot(T,1,S);a.push(u(x),h(x,g),d(g)),o.push(-T/M,1/M,-S/M)}for(let f=0;f<r;f++)for(let m=0;m<s;m++){let x=f*(s+1)+m,g=x+1,p=x+s+1,T=p+1;l.push(x,p,g,g,p,T)}return{P:a,N:o,I:l}}var xn=class{constructor(){this.p=[],this.n=[],this.c=[],this.m=[],this.i=[],this.M=new Ft,this.son=[],this.renkler={color:"#ffffff",g:0,e:0}}it(t=0,e=0,n=0,s=0,r=1,a=0,o=0){return this.son.push(this.M.clone()),this.M.multiply(yg.compose(yr.set(t,e,n),new Fe().setFromEuler(new Xe(a,s,o,"YXZ")),new O().setScalar(r).multiply(r.isVector3?r:new O(1,1,1)))),this}cek(){return this.M=this.son.pop(),this}veri(t,e,n,s,r={}){let a=new Ft().compose(new O(e,n,s),new Fe().setFromEuler(new Xe(r.rx||0,r.ry||0,r.rz||0,"YXZ")),new O(...r.s?Array.isArray(r.s)?r.s:[r.s,r.s,r.s]:[1,1,1])).premultiply(this.M);Su.getNormalMatrix(a);let o=this.p.length/3,l=new Ct(r.c||"#ffffff"),c=r.alt&&new Ct(r.alt),h=a.determinant()<0,u=1e9,d=-1e9;if(c)for(let f=1;f<t.P.length;f+=3)u=Math.min(u,t.P[f]),d=Math.max(d,t.P[f]);for(let f=0;f<t.P.length;f+=3)yr.set(t.P[f],t.P[f+1],t.P[f+2]).applyMatrix4(a),So.set(t.N[f],t.N[f+1],t.N[f+2]).applyMatrix3(Su).normalize(),this.p.push(yr.x,yr.y,yr.z),this.n.push(So.x,So.y,So.z),vr.copy(l),c&&vr.lerpColors(c,l,(t.P[f+1]-u)/(d-u||1)),this.c.push(vr.r,vr.g,vr.b),this.m.push(r.g||0,r.e||0);for(let f=0;f<t.I.length;f+=3)h?this.i.push(o+t.I[f],o+t.I[f+2],o+t.I[f+1]):this.i.push(o+t.I[f],o+t.I[f+1],o+t.I[f+2]);return this}kutu(t,e,n,s,r,a,o={}){return this.veri(vg(s,r,a,o.b??3),t,e+r/2,n,o)}dik(t,e,n,s,r,a,o){return this.kutu(t+s/2,e,n+a/2,s,r,a,o)}sis(t,e,n,s,r,a,o={}){return this.veri(Tu(s,r,a,o.e1??.5,o.e2??.5,o.u||14,o.v||8),t,e,n,o)}kure(t,e,n,s,r={}){return this.veri(Tu(2*s,2*s,2*s,1,1,r.u||14,r.v||10),t,e,n,r)}donel(t,e,n,s,r={}){return this.veri(Mg(s,r.seg||14),t,e,n,r)}boru(t,e,n={}){return this.veri(bg(t,e,n.seg||16,n.yan||7,n.kapali),0,0,0,n)}dort(t,e,n,s,r,a={}){let o=s/2,l=r/2;return this.veri({P:[-o,0,-l,o,0,-l,o,0,l,-o,0,l],N:[0,1,0,0,1,0,0,1,0,0,1,0],I:[0,2,1,0,3,2]},t,e,n,a)}yorgan(t,e,n,s,r,a,o={}){return this.veri(Tg(s,r,a,o.t||0),t,e,n,o)}levha(t,e,n,s,r,a={}){return this.veri(Sg(s,r,a.r||0),t,e,n,a)}bitir(){let t=new qe,e=this.p.length/3;t.setAttribute("position",new oe(new Float32Array(this.p),3));let n=new Int8Array(e*4),s=new Uint8Array(e*4);for(let r=0;r<e;r++){for(let a=0;a<3;a++)n[r*4+a]=Math.round(this.n[r*3+a]*127),s[r*4+a]=Math.round(Math.sqrt(Math.min(1,Math.max(0,this.c[r*3+a])))*255);s[r*4+3]=Math.round(Math.min(1,this.m[r*2+1]/4)*15)*16+Math.round(Math.min(1,this.m[r*2])*15)}return t.setAttribute("normal",new oe(n,4,!0)),t.setAttribute("renk",new oe(s,4,!0)),t.setIndex(new oe(e>65535?new Uint32Array(this.i):new Uint16Array(this.i),1)),t.computeBoundingSphere(),t}};var Vt={duvar:"#6a7090",ust:"#80869f",supur:"#4c5272",kuzey:"#636882",kuzeyA:"#524f68",ahsap:"#80717c",ahsapK:"#5d5164",masa:"#96776c",kumas:"#5d6a86",yatak:"#8d94b4",carsaf:"#a9adc0",yastik:"#bfc3d2",metal:"#7f88a8",koyu:"#2b2f4c",kaide:"#23263f"};var Ee={x:572,z:206,y:62},Mr={x:625,y:66};function wu(i,t,e,n,s=1){i.it(t,e,n,.3,s),i.donel(0,0,0,[[0,2],[17,0],[18,1],[21.4,27],[18.6,28],[17,8],[0,7]],{c:"#b98f62",alt:"#8a6748",seg:18});for(let r=0;r<5;r++){let a=4+r*5.2;i.boru(Array.from({length:12},(o,l)=>{let c=l/12*Math.PI*2,h=18.4+a*.125;return[Math.cos(c)*h,a,Math.sin(c)*h]}),r===4?2.7:2.1,{c:r%2?"#d3a873":"#e9c998",seg:18,yan:5,kapali:!0})}i.cek()}function rl(i,t,e,n=!0,s=0){let r=t.x+t.w/2,a=t.y,o=t.y+t.h/2,l=t.w;i.kutu(r,5,o+1,l,11,t.h,{c:Vt.ahsap,alt:Vt.ahsapK,b:4});for(let c of[-1,1])i.kutu(r+c*(l/2-5),0,a+t.h-6,6,7,6,{c:Vt.ahsapK,b:1.5});for(let c of[-1,1])i.kutu(r+c*(l/2-3),0,a+1,7,43,7,{c:"#8f7f88",alt:Vt.ahsapK,b:2.6}),i.kure(r+c*(l/2-3),44,a+1,4.2,{c:"#9b8b92",u:8,v:6});i.kutu(r,33,a+1,l-6,7.5,5,{c:"#8f7f88",b:2.4});for(let c of[-18,-6,6,18])i.kutu(r+c,8,a+1,6.5,27,3,{c:Vt.ahsap,b:1.4});i.kutu(r,0,a+t.h,l,20,5.5,{c:"#8f7f88",alt:Vt.ahsapK,b:3.4}),i.kutu(r,6,a+t.h+2.6,l-14,9,1.4,{c:Vt.ahsapK,b:.6}),n&&(i.kutu(r,15,o,l-8,9,t.h-9,{c:Vt.carsaf,b:4}),i.sis(r,27,a+17,43,12,20,{c:Vt.yastik,e1:.8,e2:.5,g:.1,rx:.1}),i.yorgan(r,17,o+14,l-1,17,t.h-30,{c:e,t:s*1.7+.4}),i.sis(r,31,a+33,l-4,6,11,{c:Vt.carsaf,e1:.8,e2:.3,v:6,u:12}))}var Ps=["#8b7678","#857488","#728079","#697b8d","#8c8271","#777a92"];function Eu(){let i=new xn;i.kutu(640,-26,396,1266,25,632,{c:Vt.kaide,b:7}),i.kutu(640,-60,396,1238,40,604,{c:"#191b33",alt:"#11142a",b:7});let t=7,e=()=>(t=t*16807%2147483647)/2147483647,n=(c,h)=>"#"+new Ct(c).multiplyScalar(1+h).getHexString(),s=(c,h,u,d)=>{i.dort(c+u/2,0,h+d/2,u,d,{c:"#4c4656"});let f=22;for(let m=0;m*f<d;m++){let x=-e()*90,g=Math.min(f,d-m*f);for(;x<u;){let p=90+e()*70,T=Math.max(0,x),S=Math.min(u,x+p);S-T>3&&i.dort(c+(T+S)/2,.25,h+m*f+g/2,S-T-1.1,g-1.1,{c:n("#5b5263",(e()-.5)*.13),g:.12}),x+=p}}},r=(c,h,u,d,f,m,x,g)=>{i.dort(c+u/2,0,h+d/2,u,d,{c:m,g});let p=Math.round(u/f),T=Math.round(d/f);for(let S=0;S<T;S++)for(let M=0;M<p;M++)(M+S)%2&&i.dort(c+(M+.5)*u/p,.25,h+(S+.5)*d/T,u/p,d/T,{c:n(m,x),g})};s(32,108,368,242),s(32,480,368,212),r(400,108,440,242,48,"#4b566a",.07,.35),i.dort(1044,0,229,408,242,{c:"#4d4860"}),i.levha(1054,.4,246,356,176,{c:"#544d65",r:26}),i.levha(1054,.7,246,340,160,{c:"#575068",r:20}),i.dort(640,0,415,1216,130,{c:"#465068",g:.6});for(let c=1;c<10;c++)i.dort(32+c*121.6,.25,415,1.2,130,{c:"#404a60",g:.5});for(let c of[366,464])i.dort(640,.4,c,1216,5,{c:"#5a6580",g:.6});i.dort(620,0,586,440,212,{c:"#51475a"}),r(840,480,408,212,42,"#48546c",.08,.45);for(let c of[240,620,1040])for(let h of[350,480])i.dort(c,.6,h,c===620?160:120,17,{c:"#6b6472",g:.3});for(let c of[400,840])for(let[h,u]of[[200,300],[540,640]])i.dort(c,.6,(h+u)/2,17,u-h,{c:"#6b6472",g:.3});for(let c of Jn){let h=c.x+c.w/2,u=c.y+c.h/2;i.kutu(h,0,u,c.w,Yi-3,c.h,{c:Vt.duvar,alt:"#4f5474",b:3}),i.kutu(h,Yi-5,u,c.w+2.5,5.5,c.h+2.5,{c:Vt.ust,b:2.4,g:.15}),i.kutu(h,0,u,c.w+2,6,c.h+2,{c:Vt.supur,b:1.2})}for(let c of Jn)if(c.w>c.h&&c.y<400){let h=c.x+14,u=c.x+c.w-14,d=c.y+c.h+5.5;i.boru([[h-4,18,d-5],[h,18,d],[(h+u)/2,18,d],[u,18,d],[u+4,18,d-5]],2.6,{c:"#8d7a68",seg:12,yan:6,g:.4})}i.kutu(640,0,100,1240,_r,15,{c:Vt.kuzey,b:3}),i.kutu(640,0,107,1216,36,3,{c:Vt.kuzeyA,b:1}),i.kutu(640,35,107,1216,3.5,5,{c:"#77758c",b:1.4});for(let c of[400,840])i.kutu(c,0,107,17,_r-4,8,{c:"#6d728e",alt:"#565b78",b:2.5});i.kutu(640,_r-2,100,1246,6,19,{c:Vt.ust,b:2.4,g:.15});for(let c of[25,1255])i.kutu(c,0,400,13,Yi-3,600,{c:Vt.duvar,alt:"#4f5474",b:3}),i.kutu(c,Yi-5,400,15.5,5.5,602,{c:Vt.ust,b:2.4,g:.15});i.kutu(640,0,699,1243,17,13,{c:Vt.duvar,alt:"#4f5474",b:3}),i.kutu(640,14.5,699,1245.5,5,15.5,{c:Vt.ust,b:2.4,g:.15});for(let[c,h]of To)i.kutu(c,42,108,h+10,48,4,{c:"#858799",b:2}),i.kutu(c,46,109.5,h,40,3,{c:"#9fbcee",alt:"#5f7dc0",e:1.2,b:1}),i.kutu(c,46,111,2.6,40,3,{c:"#8f91a3",b:.8}),i.kutu(c,66,111,h,2.6,3,{c:"#8f91a3",b:.8}),i.kutu(c,40,111,h+16,4,9,{c:"#8f91a3",b:1.5});{i.it(Mr.x,Mr.y,107,0,1,Math.PI/2),i.donel(0,0,0,[[0,0],[17,0],[17.5,3],[15.5,4.6],[14.8,3.4],[0,3.4]],{c:"#7c8096",seg:24,g:.4}),i.donel(0,3.3,0,[[0,.2],[14.6,.2]].reverse(),{c:"#cfd2de",seg:24,e:.12});for(let c=0;c<12;c++){let h=c*Math.PI/6;i.kutu(Math.sin(h)*12,3.2,-Math.cos(h)*12,c%3?1.2:2,.7,c%3?2:3.4,{c:"#4a4d66",b:.2,ry:-h})}i.cek()}for(let c=0;c<5;c++)rl(i,Te[c],Ps[c],!0,c);{let c=Te[7],h=c.x+c.w/2,u=c.y+c.h/2,d=u+c.h/2;for(let f of[-1,1]){i.kutu(h+f*(c.w/2-25),0,u,46,28,c.h-6,{c:"#7c6466",alt:"#5c4c58",b:3});for(let m of[4,12,20])i.kutu(h+f*(c.w/2-25),m,d-3,39,6.6,2.4,{c:"#8c7270",b:1}),i.kutu(h+f*(c.w/2-25),m+2.4,d-1.4,11,1.8,2,{c:"#c0a98f",b:.7,g:.7})}i.kutu(h,4,u-8,c.w-60,24,24,{c:"#54455a",b:2}),i.kutu(h,27,u,c.w+3,6,c.h+3,{c:Vt.masa,alt:"#7c6260",b:2.6,g:.45}),i.donel(Ee.x,33,Ee.z,[[0,0],[10,0],[10,2],[2.2,4],[1.8,22],[0,22]],{c:"#4a4058",g:.6}),i.donel(Ee.x,51,Ee.z,[[15.5,0],[16,1],[9,17],[8,17.5],[0,17.5]],{c:"#ffc978",alt:"#ffdf9e",e:1.6,seg:18}),i.it(h+6,33,u-8,-.06),i.kutu(0,0,0,20,2.5,12,{c:Vt.koyu,b:1}),i.kutu(0,2,-2,4,8,3,{c:Vt.koyu,b:1}),i.kutu(0,8,0,42,27,4,{c:"#3b3f5e",b:2}),i.kutu(0,10.5,2,36.5,21.5,1,{c:"#5f8fbe",alt:"#476f9e",e:.7,b:.4});for(let[f,m,x]of[[-7,25,16],[-4,20.5,22],[-9,16,12]])i.kutu(f,m,2.8,x,1.8,.6,{c:"#c9e2f5",e:.6,b:.2});i.cek(),i.kutu(h+9,33,u+13,36,2,11,{c:"#9a9cb0",b:1});for(let f=0;f<3;f++)i.kutu(h+9,34.6,u+10+f*3,32,1,2,{c:"#b9bac8",b:.3});for(let f=0;f<4;f++)i.kutu(h+62+f%2*1.5,33+f*2.6,u+1,24,2.4,31,{c:["#8a7f88","#a59a96","#7f8698","#cfd0da"][f],b:.7,ry:[.1,-.05,.13,.04][f]})}{let c=Te[8],h=c.x+c.w/2,u=c.y+c.h/2;i.kutu(h,0,u,c.w-4,26,c.h-4,{c:Vt.ahsap,alt:Vt.ahsapK,b:4}),i.kutu(h,25,u,c.w+1,5,c.h+1,{c:"#8d86a4",b:2.2,g:.25}),i.kutu(h,7,u+c.h/2-2,c.w-16,13,2,{c:"#827a98",b:1});let d="#a7aec9";i.donel(h-12,30,u-3,[[0,0],[10,0],[12.5,4],[12.5,11],[8.5,15],[8.5,15.5],[7.5,15.5],[9.5,19],[9.5,24],[5.5,28],[2.4,28.5],[2.4,31],[0,32]],{c:d,g:.9,seg:16}),i.boru([[h-1,35,u-3],[h+5,38,u-3],[h+8,45,u-3]],1.8,{c:d,g:.9,seg:6,yan:6}),i.boru([[h-21,42,u-3],[h-29,40,u-3],[h-28,33,u-3],[h-23,33,u-3]],1.6,{c:Vt.koyu,seg:8,yan:6})}{let c=Te[6],h=c.x+c.w/2,u=c.y+c.h/2,d=u+c.h/2;i.kutu(h,0,u-2,c.w,64,c.h-4,{c:"#76809a",alt:"#5b647e",b:3.5,g:.25}),i.kutu(h,62,u,c.w+4,4.5,c.h+4,{c:"#8a93aa",b:2,g:.25});for(let f of[-1,1])i.kutu(h+f*21,4,d-1.5,39,23,2.6,{c:"#828ca6",b:1.2}),i.kutu(h+f*4.5,12,d+.4,2,8,2.4,{c:"#c3c8d6",b:.8,g:.8});i.kutu(h,30,d-2.6,c.w-8,31,1.4,{c:"#39425e",b:.5});for(let f of[30,45])i.kutu(h,f,d-1,c.w-9,1.6,4.5,{c:"#8a93aa",b:.5});for(let f=0;f<13;f++){let m=f>6?46.4:31.4,x=f>6?f-7:f,g=3+f*7%3*.5,p=6+f*5%4;i.donel(h-34+x*(f>6?13.4:11.2),m,d-.6,[[0,0],[g,0],[g,p],[g*.55,p+1],[g*.55,p+3],[0,p+3]],{c:["#a9b4c4","#9aa38f","#b39f97","#8fa3b0"][f%4],seg:8,g:.7})}for(let f of[-41,0,41])i.kutu(h+f,30,d+1.4,3,31,2,{c:"#8a93aa",b:.8});i.kutu(h,59.5,d+1.4,c.w-6,3,2,{c:"#8a93aa",b:.8})}{let c=Te[10],h=c.x+c.w/2,u=c.y+c.h/2;for(let d of[-1,1])for(let f of[-1,1])i.donel(h+d*(c.w/2-12),0,u+f*(c.h/2-11),[[0,0],[4,0],[5,15],[0,15]],{c:Vt.ahsapK,seg:8});i.kutu(h,14,u,c.w,8,c.h,{c:Vt.ahsap,b:3.8,g:.2}),i.kutu(h-14,22,u+2,34,1,25,{c:"#c9cde0",b:.3,ry:.22}),i.kutu(h+26,22,u-6,26,1,19,{c:"#b4b9d2",b:.3,ry:-.35}),[["#9a7f8f",8,14,.7],["#7f8fa6",16,11,.4],["#a39a86",40,12,-.5]].forEach(([d,f,m,x])=>i.boru([[h+f,24,u+m],[h+f+12*Math.cos(x),24,u+m-12*Math.sin(x)]],1.7,{c:d,seg:1,yan:6}))}{let c=Te[12],h=c.x+c.w/2,u=c.y+c.h/2;i.kutu(h,0,u,c.w,17,c.h,{c:Vt.ahsap,alt:Vt.ahsapK,b:4}),i.kutu(h,4,u+c.h/2-1,c.w-14,8,2,{c:"#675f7d",b:1})}{let c=Te[13],h=c.x+c.w/2,u=c.y+c.h/2,d=Vt.kumas,f="#474f6a";i.kutu(h,3,u-3,c.w-22,14,c.h-10,{c:d,alt:f,b:5});for(let m of[-1,1])i.sis(h+m*44,21,u-5,86,12,c.h-12,{c:"#6c7894",e1:.5,e2:.3}),i.kutu(h+m*(c.w/2-9),2,u,19,27,c.h,{c:d,alt:f,b:8});for(let m of[-61,0,61])i.kutu(h+m,2,u+c.h/2-7,60,36,15,{c:d,alt:f,b:6});for(let m of[-80,80])i.kutu(h+m,0,u+c.h/2-5,7,6,7,{c:Vt.ahsapK,b:1});i.boru([[h-91,38,u+c.h/2-7],[h,38.8,u+c.h/2-7],[h+91,38,u+c.h/2-7]],1.6,{c:"#7d88a2",seg:8,yan:6})}i.levha(640,.4,586,330,128,{c:"#5b5067",r:60}),i.levha(640,.7,586,306,106,{c:"#64586f",r:50});{let c=Te[14],h=c.x+c.w/2,u=c.y+c.h/2;for(let d of[-1,1])i.kutu(h+d*(c.w/2-24),0,u,10,24,c.h-18,{c:Vt.ahsapK,b:3});i.kutu(h,23,u,c.w,7,c.h,{c:Vt.ahsap,b:3.4,g:.25}),i.kutu(h,29.6,u,c.w-44,.8,c.h+1.4,{c:"#7f8799",b:.3}),i.kutu(h,22,u+c.h/2+.8,c.w-44,8,1,{c:"#727a8e",b:.4});for(let d of[-46,-23,23,46])i.kutu(h+d,29.8,u,5,1,c.h+1.6,{c:"#8d95a6",b:.3});for(let d of[-58,58])for(let f of[-13,13])i.donel(h+d,30,u+f,[[0,.5],[5,.5],[9.5,2],[9.2,2.6],[5,1.4],[0,1.4]],{c:"#b9bed5",seg:14,g:.5})}for(let[c,h]of wo)i.kutu(c,22,h,15,8,5,{c:"#cfe0ff",e:1.5,b:2.4});i.kutu(1243,.2,415,7,1.6,66,{c:"#ffd9a0",e:2,b:.4}),i.kutu(1250,0,415,8,34,74,{c:"#7f789a",b:2}),i.kutu(1246,0,415,2,32,1.5,{c:"#4b5078",b:.3});for(let c of[-6,6])i.kutu(1245,15,415+c,2.5,3,8,{c:"#b7bcd4",b:1});let a=i.i.length;for(let c of Jn)i.dik(c.x+.8,0,c.y+.8,c.w-1.6,Yi-.8,c.h-1.6,{b:1});i.kutu(640,0,100,1246,_r+3,17,{b:2});for(let c of[25,1255])i.kutu(c,0,400,14,Yi,602,{b:2});let o=(c,h,u=0,d={})=>{let f=Te[c];i.kutu(f.x+f.w/2,u,f.y+f.h/2+(d.z||0),(d.w||f.w)-3,h-1.5,(d.d||f.h)-3,{b:3})};for(let c=0;c<5;c++){o(c,28);let h=Te[c];i.kutu(h.x+h.w/2,0,h.y+1,h.w,41,6,{b:2})}o(6,65),o(7,33),o(8,30),o(10,22),o(12,17),o(13,20),o(13,37,0,{z:16,d:14}),o(14,30),i.kutu(Ee.x,50,Ee.z,24,18,24,{b:8}),i.kutu(Ee.x,30,Ee.z,5,22,5,{b:1}),i.kutu(631,41,203,42,27,5,{b:2}),i.kutu(775,30,129,24,30,22,{b:8});let l=i.bitir();return l.userData={ince:a,kaba:i.i.length-a},l.setDrawRange(0,a),l}var To=[[142,62],[236,62],[1046,84]],wo=[[110,360.5],[420,360.5],[840,360.5],[1174,360.5]],Au=[...Jn.map(i=>({...i,g:34,k:.42})),{x:0,y:60,w:1280,h:48,g:46,k:.5},{x:0,y:60,w:32,h:700,g:34,k:.42},{x:1248,y:60,w:40,h:700,g:34,k:.42},{x:0,y:692,w:1280,h:60,g:20,k:.3},...Te.map(i=>({...i,g:30,k:.55}))];var Zi={zil:"#ff3b30",duvar:"#c05cff",oyuncak:"#ffb81a",sebil:"#2f9dff",yatak:"#ff4f3a",tv:"#ff3f7e",kasik:"#ff7a1c",kale:"#e06bff",telefon:"#ff5a4a",cay:"#ffa04a",dolap:"#38e0c0"},gi=i=>Te[i],Eo=i=>[i.x+i.w/2,i.y+i.h/2],xe=(i,t,e=!0)=>{let n=new xn;i(n);let s=new ce(n.bitir(),t||Qn());return s.castShadow=e,s.receiveShadow=!0,s};var wg=`varying vec2 vU; uniform float uZaman, uAc; float kare(vec2 p, vec2 b){ vec2 d = abs(p) - b; return step(max(d.x, d.y), 0.); }
void main(){ vec2 p = vU * 2. - 1.; p.x *= 1.55; float t = uZaman; vec3 c = mix(vec3(.95, .10, .32), vec3(1., .42, .20), step(.0, sin(atan(p.y, p.x) * 8. + t * 3.)));
  vec2 q = p - vec2(sin(t * 5.) * .10, abs(sin(t * 7.)) * .16 - .06); float r = length(q); c = mix(c, vec3(1., .93, .55), step(r, .62)); c = mix(c, vec3(.16, .03, .12), step(length((q - vec2(-.22, .16)) * vec2(1., .7)), .09) + step(length((q - vec2(.22, .16)) * vec2(1., .7)), .09)); c = mix(c, vec3(.16, .03, .12), step(length((q - vec2(0., -.10)) * vec2(.8, 1.)), .30) * step(q.y, -.08));
  c = mix(c, vec3(1., .35, .45), step(length((q - vec2(0., -.36)) * vec2(.9, 1.2)), .15) * step(length((q - vec2(0., -.10)) * vec2(.8, 1.)), .30));
  c *= .92 + .08 * sin(vU.y * 90. + t * 20.); vec3 k = vec3(.02, .025, .06) + vec3(.05, .07, .13) * smoothstep(.9, .0, length(p - vec2(-.6, .5))); gl_FragColor = vec4(mix(k, c * 1.05, uAc), 1.);
  #include <colorspace_fragment>
}`;function Ru(i,t){let e={},n=(a,o)=>{e[a]={ac:0,ivme:0,once:!1,...o};for(let l of o.ag||[])i.add(l);return e[a]},s=(a,o,l,c,h)=>({l:t.ekle(a,o,l,c,Zi[a]),guc:h}),r=a=>uu.find(o=>o.id===a)||{x:640,y:400};{let a=r("zil"),o=xe(c=>{c.kutu(a.x,46,109,34,34,5,{c:"#8c93b6",b:3}),c.donel(0,0,0,[[0,0],[5,0],[5,3],[0,3]],{c:Vt.koyu})}),l=xe(c=>{c.donel(0,0,0,[[0,11],[4,10.6],[9,8.4],[12,4.6],[13.4,.6],[14.4,0],[13,-.6],[0,-.6]].reverse(),{c:"#b9553f",g:.8,seg:20}),c.kure(0,11,0,2.6,{c:"#d9dcec",g:.8,u:8,v:6})},null,!1);l.rotation.x=Math.PI/2,l.position.set(a.x,63,112),o.updateMatrix(),n("zil",{ag:[o,l],...s("zil",a.x,128,250,1.15),kare(c,h,u){l.rotation.z=Math.sin(h*60)*.1*c.ac,l.position.x=a.x+Math.sin(h*73)*1.5*c.ac,l.scale.setScalar(1+.1*c.ac+Math.sin(h*31)*.05*c.ac),l.material.uniforms.uVurgu.value.setRGB(.9,.1,.05).multiplyScalar(c.ac*(.55+.45*Math.sin(h*14))),c.l.guc*=.72+.28*Math.sin(h*14)}})}{let a=r("duvar"),o=a.x,l=xe(h=>{for(let[u,d,f]of[[-30,"#8a7fb0",0],[-17,"#7f86ab",0]])h.donel(o+u,0,121,[[0,0],[5.6,0],[6.4,11],[5.4,11],[5.2,9],[0,9]],{c:d,seg:12});h.boru([[o-28,10,121],[o-34,20,119]],1.4,{c:"#a59fbd",seg:1,yan:6})}),c=xe(h=>{let u="#ff5fd2",d="#a06bff",f="#ff9be6",g=(T,S,M,y,E=2.6,A=14)=>h.boru(Array.from({length:A},(R,_)=>{let v=_/A*Math.PI*2;return[T+Math.cos(v)*M,S+Math.sin(v)*M*.95,109.6]}),E,{c:y,e:1,seg:18,yan:4,kapali:!0}),p=(T,S,M=2.6)=>h.boru(T.map(y=>[o+y[0],y[1],109.6]),M,{c:S,e:1,seg:8,yan:4});g(o+4,60,21,u,3.2,18),p([[-5,65],[-4,68]],u,3.4),p([[12,65],[13,68]],u,3.4),p([[-6,55],[4,48],[14,55]],u,3),p([[-10,79],[-16,90],[-3,82]],u,3),p([[11,82],[22,90],[18,78]],u,3),p([[-72,20],[-60,34],[-50,18],[-38,34],[-28,20]],d,3.2),g(o-56,66,11,f,3,12);for(let T=0;T<8;T++){let S=T*Math.PI/4;p([[-56+Math.cos(S)*16,66+Math.sin(S)*16],[-56+Math.cos(S)*23,66+Math.sin(S)*23]],f,2.2)}p([[44,24],[44,48],[60,64],[76,48],[76,24],[44,24]],d,3),p([[56,24],[56,38],[65,38],[65,24]],d,2.6)},Qn(),!1);for(let h=0;h<c.geometry.attributes.position.count;h++){let u=c.geometry.attributes.position;u.setZ(h,109.2+Math.max(0,u.getZ(h)-109.2)*.35)}c.geometry.translate(-o,-10,-109),c.position.set(o+18,10,109),l.castShadow=!1,n("duvar",{ag:[l,c],...s("duvar",o,134,270,1.15),kare(h,u){c.visible=h.y>.01,c.scale.set(h.y,h.y,1),c.material.uniforms.uIsima.value=.8+.2*Math.sin(u*3)}})}{let a=gi(9),[o,l]=Eo(a),c=r("oyuncak"),h=xe(f=>{f.kutu(o,0,l,a.w,25,a.h,{c:Vt.ahsap,alt:Vt.ahsapK,b:4}),f.kutu(o,5,l+a.h/2,a.w-16,14,2,{c:"#857e9b",b:1});for(let m of[-1,1])f.kutu(o+m*(a.w/2-1),12,l,4,4,15,{c:Vt.koyu,b:1.4});f.kutu(o,24.2,l,a.w-9,1.2,a.h-9,{c:"#2a2744",b:.4})}),u=xe(f=>{f.kutu(0,0,a.h/2,a.w+3,7,a.h+3,{c:"#8f88a6",b:3.4,g:.2}),f.kutu(0,-2,a.h+1,12,6,3,{c:"#b7bcd4",b:1.2})});u.position.set(o,25,l-a.h/2);let d=xe(f=>{let m="#ffc21a",x="#ff8f3d",g="#ffe38a",p="#ff6f5a";f.kure(-34,13,26,13,{c:p,g:.6,u:14,v:9}),f.boru(Array.from({length:14},(S,M)=>{let y=M/14*6.283;return[-34+Math.cos(y)*12.7,13+Math.sin(y)*5,26+Math.sin(y)*11.7]}),1.7,{c:g,seg:18,yan:4,kapali:!0});for(let[S,M,y,E,A]of[[6,0,18,.3,m],[24,0,24,-.4,x],[15,14,20,.7,g],[48,0,6,.5,p],[-8,0,44,.9,m],[36,0,48,.2,g]])f.kutu(S,M,y,14,14,14,{c:A,b:3,ry:E,g:.3});[[9,3.8],[7.6,3.6],[6,3.4]].forEach(([S,M],y)=>f.boru(Array.from({length:10},(E,A)=>{let R=A/10*6.283;return[-56+Math.cos(R)*S,4+y*7,2+Math.sin(R)*S]}),M,{c:[m,p,x][y],seg:14,yan:5,kapali:!0})),f.kure(-56,26,2,4.6,{c:g,u:10,v:7})});d.position.set(c.x-6,0,c.y-22),n("oyuncak",{ag:[h,u,d],...s("oyuncak",c.x-8,c.y+4,280,1.15),kare(f,m){u.rotation.x=-f.y*1.25,d.visible=f.y>.01,d.scale.set(.4+.6*f.y,f.y,.4+.6*f.y)}})}{let a=gi(11),[o,l]=Eo(a),c=xe(d=>{d.kutu(o,0,l,a.w,40,a.h,{c:"#8088ac",alt:"#666e94",b:5,g:.3}),d.kutu(o,38,l,a.w-4,5,a.h-4,{c:"#a2a9cb",b:2}),d.donel(o,42,l,[[6,0],[6,3],[12.5,8],[13,20],[12.5,22],[13,24],[13,31],[10,35],[0,36]],{c:"#7d9fd0",alt:"#5d7db4",g:1,e:.15,seg:16}),d.kutu(o+a.w/2-1,22,l,3,13,20,{c:"#4f567c",b:1.2}),d.kutu(o+a.w/2+3,28,l+3,7,3.4,4,{c:"#c3c8de",b:1}),d.kutu(o+a.w/2+3,14,l,10,2.5,20,{c:"#a2a9cb",b:1})}),h=new ce(new Pn(qi.r*2.5,qi.r*2.1).rotateX(-Math.PI/2),new be({transparent:!0,depthWrite:!1,uniforms:{uZaman:we.uZaman,uAc:{value:0}},vertexShader:"varying vec2 vU; void main(){ vU = position.xz / 62.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec2 vU; uniform float uZaman, uAc; void main(){ float a = atan(vU.y, vU.x), r = length(vU * vec2(1., 1.18)) / (.86 + .07 * sin(a * 3. + 1.) + .05 * sin(a * 5. - uZaman * .7)) / max(uAc, .01); float k = 1. - smoothstep(.96, 1., r); if (k <= 0.) discard; float d = sin(length(vU - vec2(-.75, -.05)) * 26. - uZaman * 7.) * .5 + .5; vec3 c = mix(vec3(.05, .28, .72), vec3(.10, .48, .95), d * .5); c += vec3(.55, .80, 1.) * smoothstep(.90, .955, r) * .55; c += vec3(.8, .95, 1.) * smoothstep(.93, .98, sin(vU.x * 9. + vU.y * 5. + uZaman * 1.6) * sin(vU.y * 13. - uZaman * 1.1)) * .8; gl_FragColor = vec4(c, k * .86);
#include <colorspace_fragment>
}`}));h.position.set(qi.x,1.2,qi.y),h.renderOrder=1;let u=xe(d=>{d.boru([[o+21,28,l+3],[o+26,24,l+3],[o+30,12,l+3],[o+32,1,l+3]],2.6,{c:"#8fd4ff",e:.5,g:1,seg:8,yan:6})},null,!1);n("sebil",{ag:[c,h,u],...s("sebil",qi.x-20,qi.y,250,.95),kare(d,f){h.visible=d.ac>.01,h.material.uniforms.uAc.value=d.ac,u.visible=d.ac>.1,u.scale.x=1,u.position.x=Math.sin(f*30)*.3}})}{let a=gi(5),o=a.x+a.w/2,l=a.y+a.h/2,c=xe(f=>rl(f,a,Ps[5],!1)),h=xe(f=>{f.kutu(0,0,0,a.w-8,10,a.h-9,{c:Vt.carsaf,b:4}),f.sis(0,10,13,a.w-3,13,a.h-32,{c:Ps[5],e1:.35,e2:.22,u:20})}),u=xe(f=>f.sis(0,0,0,42,13,21,{c:Vt.yastik,e1:.75,e2:.55})),d=xe(f=>{for(let m of[-20,20])for(let x of[-28,4,34])f.boru(Array.from({length:19},(g,p)=>[m+Math.cos(p*1.4)*5.4,p/18*20,x+Math.sin(p*1.4)*5.4]),1,{c:"#eef1ff",e:.25,g:.9,seg:34,yan:4})},null,!1);h.position.set(o,15,l),u.position.set(o,28,a.y+18),d.position.set(o,14,l),n("yatak",{ag:[c,h,u,d],...s("yatak",o,l-34,270,1.1),kare(f,m){let x=Math.abs(Math.sin(m*5.2)),g=f.ac*(7+13*x);h.position.y=15+g,h.scale.set(1,1-f.ac*.16*(1-x),1),h.rotation.z=Math.sin(m*5.2)*.05*f.ac,d.visible=f.ac>.03,d.scale.y=Math.max(.05,(g+2)/20),u.position.y=28+g+f.ac*Math.max(0,Math.sin(m*5.2-.5))**2*26,u.rotation.set(Math.sin(m*2.6)*.7*f.ac,.2*f.ac,Math.sin(m*5.2)*.5*f.ac),h.material.uniforms.uVurgu.value.setRGB(.22,.05,.03).multiplyScalar(f.ac)}})}{let a=gi(12),[o,l]=Eo(a),c=xe(u=>{u.kutu(0,0,0,74,44,13,{c:"#39406a",alt:"#2b3157",b:5,g:.4}),u.kutu(0,5,6,64,35,2,{c:"#1a1f3d",b:1});for(let d of[-1,1])u.boru([[d*4,43,0],[d*17,60,-2]],1.1,{c:"#8f97bb",seg:1,yan:5});u.kure(-17,60,-2,2.4,{c:"#b9bfd8",u:8,v:6}),u.kure(17,60,-2,2.4,{c:"#b9bfd8",u:8,v:6})}),h=new ce(new Pn(60,31),new be({uniforms:{uZaman:we.uZaman,uAc:{value:0}},vertexShader:"varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:wg}));h.position.set(0,22.5,7.4),c.add(h),c.position.set(o,17,l-2),n("tv",{ag:[c],...s("tv",o,l+34,330,1.3),kare(u,d){h.material.uniforms.uAc.value=u.ac;let f=u.ac*Math.max(0,Math.sin(d*14));c.scale.set(1+f*.05,1-f*.05,1),c.rotation.z=Math.sin(d*7)*.035*u.ac,u.l.guc*=.82+.18*Math.sin(d*9)*Math.sin(d*4.3)}})}{let a=gi(14),[o,l]=Eo(a),c=[],h=[[-44,13,"#ff8a24"],[2,17,"#ffb347"],[48,12,"#ff6b2c"]].map(([f,m,x])=>{let g=xe(p=>{p.donel(0,0,0,[[0,0],[m-1,0],[m,1.5],[m,m*.95],[m+1.4,m],[m-.4,m+1],[m-1.5,m*.9],[0,3]],{c:x,g:.8,seg:18});for(let T of[-1,1])p.boru([[T*(m-1),m*.7,-4],[T*(m+4.5),m*.75,0],[T*(m-1),m*.7,4]],1.4,{c:"#5a4a5f",seg:8,yan:5})});return g.position.set(o+f,30,l+1),c.push(g),g}),u=[-23,25].map((f,m)=>{let x=xe(g=>{g.boru([[0,0,0],[0,20,0]],1.5,{c:"#ffe2b0",g:.9,seg:1,yan:6}),g.sis(0,25,0,9,13,4,{c:"#ffe2b0",g:.9,e1:.9,e2:.9,u:10,v:7})});return x.position.set(o+f,34,l+4),x}),d=xe(f=>{f.donel(o-2,30,l,[[0,0],[10,0],[11,9],[9.8,9],[0,3]],{c:"#8f97ba",g:.6});for(let[m,x]of[[-4,-.35],[1,.1],[5,.5]])f.boru([[o+m*.6-2,33,l],[o+m*2-2,48,l-2]],1.1,{c:"#b4bad2",seg:1,yan:5,g:.8}),f.sis(o+m*2.35-2,51,l-2,5.5,8,3,{c:"#b4bad2",u:8,v:6,g:.8})});[...h,...u,d].forEach(f=>{f.castShadow=!1}),n("kasik",{ag:[d,...h,...u],...s("kasik",o+10,l-6,320,1.2),kare(f,m){d.visible=f.y<.5,c.forEach((x,g)=>{x.visible=f.y>.02;let p=Math.abs(Math.sin(m*9+g*1.9));x.scale.set(f.y*(1+.07*(1-p)),f.y*(1-.1*(1-p)),f.y*(1+.07*(1-p))),x.position.y=30+p*7*f.ac,x.rotation.z=Math.sin(m*9+g)*.08}),u.forEach((x,g)=>{x.visible=f.y>.02,x.scale.setScalar(Math.max(.01,f.y));let p=Math.sin(m*18+g*Math.PI);x.position.y=40+p*4,x.rotation.set(.2,0,(g?-1:1)*(.75+p*.55))})}})}{let a=r("kale"),o=xe(l=>{let c=["#ff9ad8","#c48bff","#ffc4ea","#a578ff","#ff7fc4"],h=(d,f,m,x,g,p,T,S=0,M=0)=>l.sis(d,f,m,x,g,p,{c:c[T],e1:.7,e2:.5,ry:S,rz:M,u:12,v:6});for(let d of[-1,1])h(d*72,11,2,40,23,40,d>0?3:0,d*-.1),h(d*68,30,0,38,20,36,d>0?0:1,d*.15),h(d*88,9,22,32,18,28,2,d*.3),h(d*62,46,-4,32,17,30,d>0?2:4,d*-.2,d*-.12);let u=(d,f,m,x,g,p,T=90)=>{let S={P:[],N:[],I:[]},M=3,y=5;for(let E=0;E<=y;E++)for(let A=0;A<=M;A++){let R=f+(m-f)*A/M,_=E/y,v=x+(g-x)*_,C=(Y,K)=>{let ht=1-Y;return[d*(2+64*Math.pow(Y,1.12)),T*ht+6*Y-13*Math.sin(Y*Math.PI)+(Math.abs(K-.5)*2)**2*5*ht+Math.sin(K*9+Y*3)*1.6*Y]},[k,N]=C(R,_),[L,F]=C(R+.02,_),[,D]=C(R,_+.02);S.P.push(k,N,v);let G=L-k,U=F-N,$=.02*(g-x),et=D-N,tt=U*$*-1,mt=G*$,_t=-G*et,Et=mt<0?-1:1,Lt=Math.hypot(tt,mt,_t)||1;S.N.push(tt*Et/Lt,mt*Et/Lt,_t*Et/Lt)}for(let E=0;E<y;E++)for(let A=0;A<M;A++){let R=E*(M+1)+A;d>0?S.I.push(R,R+M+1,R+1,R+1,R+M+1,R+M+2):S.I.push(R,R+1,R+M+1,R+1,R+M+2,R+M+1)}l.veri(S,0,0,0,{c:p,g:.1})};for(let d of[-1,1])for(let f=0;f<5;f++)u(d,f/5,(f+1)/5,-38,26,f%2?"#ffd6f2":"#8d55ee");l.veri({P:[-60,6,-30,60,6,-30,0,86,-30],N:[0,0,1,0,0,1,0,0,1],I:[0,1,2]},0,0,0,{c:"#ff8fd6",alt:"#ff5fc0",e:.7}),l.dort(0,19,-4,96,50,{c:"#ff7fcf",e:.4}),l.boru([[0,89,-39],[0,89,27]],2.2,{c:"#7a48d8",seg:1,yan:6}),l.boru([[0,86,25],[0,112,25]],1.6,{c:"#ffe0f4",seg:1,yan:6}),l.veri({P:[0,0,0,25,-8,3,0,-16,0],N:[0,0,1,0,0,1,0,0,1],I:[0,2,1,0,1,2]},1,111,25,{c:"#ff5fb4",e:.6});for(let d=0;d<7;d++){let f=d/6*2-1,m=Math.abs(f);l.kure(f*56,90*(1-Math.pow(m,1.05))+8*m-11*Math.sin(m*Math.PI)+1,28,2.6,{c:"#ffe9a8",e:3,u:7,v:5})}});o.position.set(a.x,0,a.y+36),o.material.side=Ze,n("kale",{ag:[o],...s("kale",a.x,a.y-4,400,1.15),kare(l,c){o.visible=l.y>.01,o.scale.set(.5+.5*l.y,l.y,.5+.5*l.y),o.rotation.z=Math.sin(c*2)*.008}})}{let a=gi(7),o=xe(c=>{c.kutu(0,0,0,22,7,17,{c:"#b7bcd6",b:2.4,g:.4}),c.kutu(0,6,3,13,2,8,{c:"#7f87ac",b:.8})}),l=xe(c=>{c.kutu(0,0,0,27,4,6,{c:"#d5d9ea",b:2,g:.4});for(let h of[-1,1])c.kutu(h*10.5,-2.5,0,7,5,7.5,{c:"#d5d9ea",b:2,g:.4})});o.position.set(Rs.x-8,33,a.y+a.h-14),o.add(l),l.position.set(0,9,-3.5),o.castShadow=l.castShadow=!1,n("telefon",{ag:[o],...s("telefon",Rs.x-8,a.y+a.h+6,210,.95),oku:c=>c.phone&&c.phone.ring>0,kare(c,h){let u=c.ac*(Math.sin(h*5)>-.2?1:0);o.rotation.z=Math.sin(h*70)*.07*u,l.position.y=9+u*(2.5+Math.sin(h*60)*1.6),o.material.uniforms.uVurgu.value.setRGB(.75,.1,.05).multiplyScalar(u*.8),l.material.uniforms.uVurgu.value.setRGB(.75,.1,.05).multiplyScalar(u*.8),c.l.guc*=.35+.65*u}})}{let a=gi(8),o=xe(l=>{l.donel(0,0,0,[[0,0],[8,0],[9,1.4],[8,1.8],[0,1]],{c:"#d5d9ea",g:.6,seg:14}),l.donel(0,1.4,0,[[0,0],[3.4,0],[4,3],[3.2,7],[4.4,12],[3.8,12],[2.6,7],[0,6.8]],{c:"#ffd9b0",g:1,seg:12}),l.donel(0,2,0,[[0,0],[3.2,0],[3.7,3],[2.9,6.6],[3.7,9.4],[0,9.4]],{c:"#c8390f",alt:"#e8702a",e:.7,g:1,seg:12})});o.position.set(a.x+a.w-13,30,a.y+a.h-14),o.scale.setScalar(1.25),o.castShadow=!1,n("cay",{ag:[o],...s("cay",a.x+a.w-16,a.y+a.h+8,170,.85),oku:l=>l.tea&&l.tea.ready,buhar:[a.x+a.w-13,52,a.y+a.h-14],kare(l){o.visible=l.y>.02,o.scale.setScalar(1.35*Math.max(.01,l.y))}})}{let a=gi(6),o=a.x+a.w/2,l=a.y+a.h,c=xe(u=>{u.donel(0,0,0,[[0,-1],[9.5,-1],[10,0],[9.5,1],[0,1]].map(([d,f])=>[d,f]),{c:"#59708c",seg:18,g:.4})});c.geometry.rotateX(Math.PI/2),c.geometry.translate(o,46,l+2.4);let h=xe(u=>{for(let[d,f]of[[13,4.6],[4.6,13]])u.kutu(o,46-f/2,l+4,d,f,1.6,{c:"#d6dde8",e:.2,b:.8})},c.material,!1);c.add(h),c.castShadow=!1,n("dolap",{ag:[c],...s("dolap",du.x,l+14,200,.9),oku:u=>u.med&&u.med.on&&!(u.doc&&u.doc.tray),kare(u,d){c.material.uniforms.uVurgu.value.setRGB(.04,.55,.45).multiplyScalar(u.ac*(.75+.25*Math.sin(d*5)))}})}return{L:e,kare(a,o,l,c){for(let h in e){let u=e[h],d=u.oku?null:(a.spots||[]).find(x=>x.id===h),f=!!(u.oku?u.oku(a):d&&d.on),m=d&&!f&&d.prog||0;f!==u.once&&(u.once=f,u.sure=0),u.sure=(u.sure||0)+l,u.ac=Be(u.ac,f?1:m*.28,f?9:6,l),u.ac<.004&&(u.ac=0),u.hiz=((u.hiz||0)+((f?1:0)-(u.y||0))*260*l)*Math.exp(-13*l),u.y=se((u.y||0)+u.hiz*l,0,1.35),!f&&u.y<.02&&Math.abs(u.hiz)<.3&&(u.y=0),u.l.guc=u.guc*u.ac*(1-.25*c)*(a.zincir&&a.zincir.n>1&&a.zincir.son&&a.zincir.son.id===h?1.15+.3*Math.sin(o*7):1),u.kare(u,o,l)}}}}var Cu=(i,t,e)=>{let n=Math.max(e-Math.abs(i-t),0)/e;return Math.min(i,t)-n*n*e*.25},Eg=(i,t,e)=>-Cu(-i,-t,e);var le=(i,t,e,n,s,r)=>(a,o,l)=>{a-=i,o-=t,l-=e;let c=a/n,h=o/s,u=l/r,d=Math.sqrt(c*c+h*h+u*u),f=Math.sqrt(c*c/n/n+h*h/s/s+u*u/r/r);return f<1e-6?-Math.min(n,s,r):d*(d-1)/f},Je=(i,t,e,n)=>{let s=t[0]-i[0],r=t[1]-i[1],a=t[2]-i[2],o=s*s+r*r+a*a;return(l,c,h)=>{let u=l-i[0],d=c-i[1],f=h-i[2],m=Math.max(0,Math.min(1,(u*s+d*r+f*a)/o)),x=u-s*m,g=d-r*m,p=f-a*m;return Math.sqrt(x*x+g*g+p*p)-(e+(n-e)*m)}},jn=(i,t,e=3)=>{let n=[],s=[],r=i.length-1,a=(c,h,u)=>u==null?c[Math.max(0,Math.min(r,h))]:c[Math.max(0,Math.min(r,h))][u],o=(c,h,u,d,f)=>.5*(2*h+(u-c)*f+(2*c-5*h+4*u-d)*f*f+(3*h-c-3*u+d)*f*f*f);for(let c=0;c<r;c++)for(let h=0;h<e;h++){let u=h/e;n.push([0,1,2].map(d=>o(a(i,c-1,d),a(i,c,d),a(i,c+1,d),a(i,c+2,d),u))),s.push(Math.max(.01,o(a(t,c-1),a(t,c),a(t,c+1),a(t,c+2),u)))}n.push(i[r]),s.push(t[r]);let l=n.slice(1).map((c,h)=>Je(n[h],c,s[h],s[h+1]));return(c,h,u)=>{let d=1e9;for(let f of l)d=Math.min(d,f(c,h,u));return d}},_n=(i,t,e=[0,0,0],n=[1,1,1])=>{let[s,r,a,o,l,c]=[Math.cos(e[0]),Math.sin(e[0]),Math.cos(e[1]),Math.sin(e[1]),Math.cos(e[2]),Math.sin(e[2])],h=Math.min(...n);return(u,d,f)=>{u-=t[0],d-=t[1],f-=t[2];let m=u*l+d*c,x=-u*c+d*l;return u=m,d=x,m=u*a-f*o,x=u*o+f*a,u=m,f=x,m=d*s+f*r,x=-d*r+f*s,d=m,f=x,i(u/n[0],d/n[1],f/n[2])*h}};function Ag(i,t,e,n){let s=1e9,r=0,a=i.length-1;for(let o=0;o<a;o++){let l=i[o],c=i[o+1],h=c[0]-l[0],u=c[1]-l[1],d=c[2]-l[2],f=Math.max(0,Math.min(1,((t-l[0])*h+(e-l[1])*u+(n-l[2])*d)/(h*h+u*u+d*d))),m=(t-l[0]-h*f)**2+(e-l[1]-u*f)**2+(n-l[2]-d*f)**2;m<s&&(s=m,r=(o+f)/a)}return r}function Iu(i,t){let{kutu:e,parca:n}=i,s=[0,1,2].map(L=>Math.ceil((e[L+3]-e[L])/t)+1),[r,a,o]=s,l=r,c=r*a,h=(L,F,D)=>{let G=1e9;for(let U of n)G=U.oy?Eg(G,-U.f(L,F,D),U.k):G>1e8?U.f(L,F,D):Cu(G,U.f(L,F,D),U.k);return G},u=new Float32Array(r*a*o).fill(1),d=4,f=t*d*1.05;for(let L=0;L<o;L+=d)for(let F=0;F<a;F+=d)for(let D=0;D<r;D+=d){let G=h(e[0]+(D+d/2)*t,e[1]+(F+d/2)*t,e[2]+(L+d/2)*t),U=Math.min(r,D+d),$=Math.min(a,F+d),et=Math.min(o,L+d);if(Math.abs(G)>f*1.5){if(G<0)for(let tt=L;tt<et;tt++)for(let mt=F;mt<$;mt++)for(let _t=D;_t<U;_t++)u[tt*c+mt*l+_t]=-1;continue}for(let tt=L;tt<et;tt++)for(let mt=F;mt<$;mt++)for(let _t=D;_t<U;_t++)u[tt*c+mt*l+_t]=h(e[0]+_t*t,e[1]+mt*t,e[2]+tt*t)}let m=new Int32Array(r*a*o).fill(-1),x=[],g=[],p=[0,1,l,l+1,c,c+1,c+l,c+l+1],T=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];for(let L=0;L<o-1;L++)for(let F=0;F<a-1;F++)for(let D=0;D<r-1;D++){let G=L*c+F*l+D,U=0;for(let _t=0;_t<8;_t++)u[G+p[_t]]<0&&(U|=1<<_t);if(!U||U===255)continue;let $=0,et=0,tt=0,mt=0;for(let[_t,Et]of T){let Lt=U>>_t&1,Y=U>>Et&1;if(Lt===Y)continue;let K=u[G+p[_t]],ht=u[G+p[Et]],Rt=K/(K-ht);$+=(_t&1)+((Et&1)-(_t&1))*Rt,et+=(_t>>1&1)+((Et>>1&1)-(_t>>1&1))*Rt,tt+=(_t>>2)+((Et>>2)-(_t>>2))*Rt,mt++}m[G]=x.length/3,x.push(e[0]+(D+$/mt)*t,e[1]+(F+et/mt)*t,e[2]+(L+tt/mt)*t)}let S=.004,M=(L,F,D)=>{let G=h(L+S,F-S,D-S),U=h(L-S,F-S,D+S),$=h(L-S,F+S,D-S),et=h(L+S,F+S,D+S),tt=G-U-$+et,mt=-G-U+$+et,_t=-G+U-$+et,Et=Math.hypot(tt,mt,_t)||1;return[tt/Et,mt/Et,_t/Et,Et/(4*S)]},y=new Float32Array(x.length);for(let L=0;L<x.length;L+=3){let F=x[L],D=x[L+1],G=x[L+2],U;for(let $=0;$<2;$++){U=M(F,D,G);let et=Math.max(-t*.5,Math.min(t*.5,h(F,D,G)/Math.max(.4,U[3])));F-=U[0]*et,D-=U[1]*et,G-=U[2]*et}x[L]=F,x[L+1]=D,x[L+2]=G,U=M(F,D,G),y[L]=U[0],y[L+1]=U[1],y[L+2]=U[2]}let E=(L,F,D,G,U)=>{L<0||F<0||D<0||G<0||(U?g.push(L,F,D,L,D,G):g.push(L,D,F,L,G,D))};for(let L=1;L<o-1;L++)for(let F=1;F<a-1;F++)for(let D=1;D<r-1;D++){let G=L*c+F*l+D,U=u[G]<0;U!==u[G+1]<0&&E(m[G-l-c],m[G-c],m[G],m[G-l],U),U!==u[G+l]<0&&E(m[G-1-c],m[G-1],m[G],m[G-c],U),U!==u[G+c]<0&&E(m[G-1-l],m[G-l],m[G],m[G-1],U)}let A=x.length/3,R=new Uint8Array(A*4),_=new Uint8Array(A*4),v=new Float32Array(A*4),C=new Float32Array(A*2).fill(-9),k=new Uint8Array(A).fill(1),N=.035;for(let L=0;L<A;L++){let F=x[L*3],D=x[L*3+1],G=x[L*3+2],U={},$=1e9,et=[];for(let Et of n){if(Et.oy||Et.kemik==null)continue;let Lt=Et.f(F,D,G);et.push([Et,Lt]),$=Math.min($,Lt)}for(let[Et,Lt]of et){let Y=Math.exp(-(Lt-$)/(Et.gec||N));if(Y<.02)continue;let K=Et.kemik;if(typeof K=="number")U[K]=(U[K]||0)+Y;else{let ht=Math.min(.9999,Ag(K.nok,F,D,G))*(K.z.length-1),Rt=ht|0,vt=ht-Rt,qt=vt*vt*(3-2*vt);U[K.z[Rt]]=(U[K.z[Rt]]||0)+Y*(1-qt),U[K.z[Rt+1]]=(U[K.z[Rt+1]]||0)+Y*qt}}let tt=Object.entries(U).sort((Et,Lt)=>Lt[1]-Et[1]).slice(0,4),mt=tt.reduce((Et,Lt)=>Et+Lt[1],0)||1,_t=255;tt.forEach(([Et,Lt],Y)=>{let K=Y?Math.round(Lt/mt*255):0;R[L*4+Y]=+Et,_[L*4+Y]=K,_t-=K}),_[L*4]=Math.max(0,_t),v.set(i.bol(F,D,G),L*4),i.yuz&&C.set(i.yuz(F,D,G),L*2),i.at&&i.at(F,D,G)&&(k[L]=0)}return{P:new Float32Array(x),N:y,S:R,W:_,C:v,Y:C,I:i.at?g.filter((L,F)=>{let D=F-F%3;return k[g[D]]||k[g[D+1]]||k[g[D+2]]}):g}}var Xt={kok:0,govde:1,bas:2,kuL:3,kuL2:4,kuR:5,kuR2:6,ky1:7,ky2:8,ky3:9,koL:10,koR:11,onL:12,onR:13,baL:14,baR:15,yanak:16},Rg=[-1,0,1,2,3,2,5,1,7,8,1,1,10,11,0,0,2],Cg=[{A:"#ff9226",B:"#fff3dc",C:"#7a2f12",D:"#f2b48c",E:"#6e2f17"},{A:"#ff93b8",B:"#fff6f8",C:"#ff5f93",D:"#ffd3b4",E:"#f2c14e"},{A:"#7ddc3a",B:"#eaffc4",C:"#1d2a12",D:"#c98a5e",E:"#2a1a16"},{A:"#22d6ec",B:"#e2fbff",C:"#ff7d68",D:"#f6c39c",E:"#c8461e"},{A:"#ffd92a",B:"#fff9dc",C:"#f09a1a",D:"#8f5a3c",E:"#231512"},{A:"#ffffff",B:"#14b8a6",C:"#0e6f73",D:"#f3c2a0",E:"#7d4128",tuy:.4,parla:1.5,taban:2.2}];var Ig=[0,1.215,.14],Pg=[.475,.415,.43];function Lg(i){let t=[],e=Xt,n=(_,v,C=.06,k={})=>{let N={f:_,kemik:v,k:C,...k};return t.push(N),N},s=le(0,1.27,-.03,.6,.555,.565),r=le(0,1.22,.45,.535,.455,.5),a=(_,v,C)=>{let k=Math.atan2((v-1.22)/.43,_/.505),N=Math.cos(k)*.492,L=1.22+Math.sin(k)*.425,F=.285+.075*Math.max(0,Math.sin(k))-.03*Math.max(0,-Math.sin(k));return Math.hypot(_-N,v-L,C-F)-.072};n(s,e.bas),t.push({f:r,k:.03,oy:!0}),n(a,e.bas,.075),n(le(0,.43,0,.375,.34,.345),e.govde,.1),n(le(0,.7,0,.29,.28,.27),e.govde,.16);let o=[],l=[];for(let _ of[1,-1])n(Je([_*.25,.7,.02],[_*.46,.5,.07],.115,.112),_>0?e.koL:e.koR,.09),o.push(n(le(_*.515,.445,.085,.105,.1,.105),_>0?e.koL:e.koR,.035)),n(Je([_*.165,.3,0],[_*.175,.12,.01],.15,.135),_>0?e.baL:e.baR,.1),n(le(_*.185,.085,.08,.135,.09,i===2?.235:.185),_>0?e.baL:e.baR,.06);let c=null,h=null,u=0;if(i===0){for(let C of[1,-1]){let k=[C*.345,1.6,-.03],N=[.12,C*-.25,C*-.42];n(_n(Je([0,0,0],[0,.43,0],.225,.07),k,N,[1,1,.62]),{z:C>0?[e.bas,e.kuL,e.kuL2]:[e.bas,e.kuR,e.kuR2],nok:[[C*.33,1.58,0],[C*.5,1.98,0]]},.07);let L=_n(Je([0,.05,.12],[0,.3,.1],.15,.055),k,N,[1,1,.62]),F=c;c=(D,G,U)=>Math.max(F?F(D,G,U):-1,Math.min(-L(D,G,U),U+.02))}let _=[[0,.34,-.26],[0,.3,-.52],[.03,.46,-.8],[.05,.76,-.93],[.02,1.06,-.84]];n(jn(_,[.09,.165,.235,.215,.06]),{z:[e.govde,e.ky1,e.ky2,e.ky3],nok:_},.07);let v=c;c=(C,k,N)=>Math.max(v(C,k,N),Math.min(k-.72,-.52-N,1.25-k,s(C,k,N)-.06))}if(i===1){let _=[[.2,1.62,-.04],[.27,2.02,-.06],[.3,2.42,-.1]],v=[[-.2,1.62,-.04],[-.29,2,-.04],[-.44,2.2,.02],[-.66,2.06,.1],[-.74,1.84,.14]];n(jn(_,[.115,.155,.085]),{z:[e.bas,e.kuL,e.kuL2],nok:_},.06),n(jn(v,[.115,.145,.145,.14,.08]),{z:[e.bas,e.kuR,e.kuR2],nok:v},.06),n(le(0,.42,-.4,.17,.165,.16),e.ky1,.02,{ad:"B"});let C=jn(_.map(N=>[N[0],N[1]+.02,N[2]+.115]),[.045,.085,.03]),k=jn(v.map(N=>[N[0]+.01,N[1]-.02,N[2]+.115]),[.045,.08,.08,.075,.03]);h=(N,L,F)=>Math.min(Math.max(-C(N,L,F),-k(N,L,F))+.012,L-1.7)}if(i===2){for(let v of[1,-1])n(le(v*.285,1.8,.08,.205,.205,.195),v>0?e.kuL:e.kuR,.07);let _=(v,C,k,N)=>{let L=v>0?.285:-.285,F=v-L,D=C-1.8,G=k-.08;if(C<1.6||k<.05)return-1;let U=(F*(L>0?.1:-.1)+D*.3+G*.95)/Math.hypot(F,D,G);return Math.min(Math.acos(Math.min(1,U))*-.2+N*.2,.212-Math.hypot(F,D,G))};c=(v,C,k)=>_(v,C,k,.86),h=(v,C,k)=>_(v,C,k,.46),n(le(0,.36,-.36,.1,.08,.08),e.ky1,.08)}if(i===3){let _=[[0,.34,-.24],[0,.22,-.52],[0,.2,-.8],[0,.34,-1.06]];n(jn(_,[.23,.185,.125,.05]),{z:[e.govde,e.ky1,e.ky2,e.ky3],nok:_},.09)}if(i===4){for(let v of[1,-1]){let C=[v*.39,1.6,0],k=[.08,v*-.15,v*-.5];n(_n(Je([0,0,0],[0,.235,0],.185,.075),C,k,[1,1,.66]),{z:v>0?[e.bas,e.kuL,e.kuL2]:[e.bas,e.kuR,e.kuR2],nok:[[v*.36,1.58,0],[v*.5,1.86,0]]},.06);let N=_n(Je([0,.05,.13],[0,.17,.11],.118,.055),C,k,[1,1,.66]),L=c;c=(F,D,G)=>Math.max(L?L(F,D,G):-1,Math.min(-N(F,D,G),G-.01))}let _=[[0,.32,-.28],[0,.3,-.55],[0,.52,-.76],[.02,.86,-.72],[.05,1.1,-.8],[.05,1.12,-1],[.03,.98,-1.06]];n(jn(_,[.09,.092,.092,.092,.095,.095,.09]),{z:[e.govde,e.ky1,e.ky2,e.ky3],nok:_},.06),h=(v,C,k)=>{let N=Math.max(-.2,.046-Math.hypot(v,Math.max(0,Math.abs(k-.02)-.17)*.6)),L=.042-Math.hypot(Math.abs(v)-.21,Math.max(0,Math.abs(k+0)-.11)*.6);return Math.max(Math.min(Math.max(N,L),C-1.5),Math.min(.042-Math.abs((C*.7+k*.7+10)%.24-.12),-.6-k))}}let d=(_,v,C)=>C>0&&v<.95?(1-Math.hypot(_/.245,(v-.47)/.3))*.2:-1,f=t.filter(_=>!_.oy),x={kutu:[-.95,-.15,-1.25,.75,i===1?2.6:2.25,.72],parca:t,bol:(_,v,C)=>{let k=1e9,N=null,L=new Map;for(let $ of f){let et=$.f(_,v,C);L.set($,et)}let F=$=>{let et=1e9;for(let[tt,mt]of L)tt!==$&&(et=Math.min(et,mt));return et},D=Math.max(d(_,v,C),.02-a(_,v,C)),G=-1,U=-1;c&&(D=Math.max(D,c(_,v,C))),h&&(G=Math.max(G,h(_,v,C)));for(let $ of f)$.ad==="B"&&(D=Math.max(D,F($)-L.get($))),$.ad==="C"&&(G=Math.max(G,F($)-L.get($)));for(let $ of o)U=Math.max(U,F($)-L.get($)+.01);return[D,G,U,-1]}};i===1&&(x.kutu[2]=-.72),i===0&&(x.kutu[2]=-1.34);let[g,p,T]=Ig,[S,M,y]=Pg,E=le(g,p,T,S,M,y),A=le(0,1.165,.565,.042,.034,.04),R={kutu:[-.55,.75,.02,.55,1.68,.68],parca:[{f:E,k:.01,kemik:e.bas},{f:A,k:.05,kemik:e.bas},...[1,-1].map(_=>({f:le(_*.27,1.07,.36,.155,.13,.155),k:.1,kemik:_>0?e.yanak:e.bas}))],bol:()=>[-1,-1,1,-1],yuz:(_,v)=>[(_-g)/S/2,(v-p)/M/2],at:(_,v,C)=>C<.14};return[[x,.073,.15],[R,.085,.24],...i===2?[]:[[Dg(i),.062,.15]],...i===3?[[kg(),1,1]]:[]]}function kg(){let i={hazir:1,P:[],N:[],S:[],W:[],C:[],Y:[],I:[]},t=(e,n,s,r,a,o)=>{let l=i.P.length/3,c=Math.cos(s),h=Math.sin(s),u=6,d=10,f=(m,x)=>{let g=a*Math.pow(Math.max(0,1-Math.pow(m,1.5)),.8),p=Math.cos(x)*g*.55,T=Math.sin(x)*g-m*m*r*.22,S=m*r-.05;return[p,e+S*c-T*h,n+S*h+T*c]};for(let m=0;m<=u;m++)for(let x=0;x<=d;x++){let g=m/u,p=x/d*Math.PI*2,T=f(g,p),S=Math.min(g,.96),M=f(S,p+.05),y=f(S,p-.05),E=f(S+.03,p),A=f(S-.03<0?0:S-.03,p),R=M.map((L,F)=>L-y[F]),_=E.map((L,F)=>L-A[F]),v=_[1]*R[2]-_[2]*R[1],C=_[2]*R[0]-_[0]*R[2],k=_[0]*R[1]-_[1]*R[0],N=Math.hypot(v,C,k)||1;i.P.push(...T),i.N.push(v/N,C/N,k/N),i.S.push(o,0,0,0),i.W.push(255,0,0,0),i.C.push(-1,1,-1,-1),i.Y.push(-9,-9)}for(let m=0;m<u;m++)for(let x=0;x<d;x++){let g=l+m*(d+1)+x,p=g+1,T=g+d+1,S=T+1;i.I.push(g,T,p,p,T,S)}};return t(1.76,.22,.42,.27,.15,Xt.bas),t(1.8,-.08,-.1,.38,.2,Xt.bas),t(1.66,-.4,-.72,.36,.19,Xt.bas),t(1.33,-.555,-1.35,.29,.16,Xt.bas),t(.72,-.265,-1.25,.24,.125,Xt.govde),t(.375,-.55,-.4,.22,.125,Xt.ky1),t(.3,-.8,-.42,.18,.105,Xt.ky2),i}function Dg(i){let t=[[[-.2,1.545,.36,.17,.1,.13,.5],[.02,1.555,.42,.19,.125,.13,.15],[.23,1.53,.35,.15,.09,.12,-.55]],[[-.17,1.55,.39,.22,.105,.12,.42],[.17,1.55,.39,.22,.105,.12,-.42]],[],[[-.14,1.55,.4,.25,.11,.12,.38],[.16,1.575,.38,.18,.1,.12,-.2],[.02,1.6,.46,.08,.13,.08,-.7]],[[0,1.555,.4,.29,.115,.125,0],[-.25,1.5,.35,.1,.12,.09,.3],[.25,1.5,.35,.1,.12,.09,-.3]]][i];return{kutu:[-.55,1.3,.12,.55,1.82,.66],parca:t.map(e=>({f:_n(le(0,0,0,e[3],e[4],e[5]),[e[0],e[1],e[2]],[0,0,e[6]]),k:.03,kemik:Xt.bas})),bol:()=>[-1,-1,-1,1]}}var Ug=[0,1.8,.045,.425,.41,.405];function Ng(){let i=[],t=Xt,e=(R,_,v=.06,C={})=>{let k={f:R,kemik:_,k:v,...C};return i.push(k),k};e((R,_,v)=>{let C=Math.max(0,Math.min(1,(1.44-_)/1.08)),k=.235+.275*Math.pow(C,1.25),N=(Math.hypot(R,v*1.14)-k)*.93,L=Math.max(N+.045,.36-_+.045,_-1.46+.045);return Math.min(L,0)+Math.hypot(Math.max(N+.045,0),Math.max(Math.max(.36-_,_-1.46)+.045,0))-.045},t.govde,.06),e(le(0,1.36,0,.335,.165,.235),t.govde,.12),i.push({f:_n(Je([0,0,0],[0,.62,0],.16,.005),[0,.22,.52],[.1,0,0],[.8,1,1.4]),k:.03,oy:!0});let s=e(le(0,1.4,.05,.185,.2,.17),t.govde,.03),r=e(Je([0,1.45,.01],[0,1.62,.01],.115,.11),t.bas,.04),a=[],o=[],l=[];for(let R of[1,-1]){let _=[[R*.27,1.37,0],[R*.555,1.13,.03],[R*.67,.885,.15]];e(jn(_,[.115,.112,.128]),{z:R>0?[t.koL,t.onL]:[t.koR,t.onR],nok:_},.035,{gec:.018}),a.push(e(le(R*.705,.8,.2,.098,.1,.102),R>0?t.onL:t.onR,.015)),o.push(e(Je([R*.165,.52,0],[R*.17,.2,.01],.135,.13),R>0?t.baL:t.baR,.03)),l.push(e(le(R*.175,.095,.07,.135,.1,.205),R>0?t.baL:t.baR,.015))}let c=e(Je([-.74,.725,.24],[-.8,.6,.3],.056,.062),t.onR,.008),h=e(Je([-.812,.57,.315],[-.84,.51,.345],.092,.108),t.onR,.01),u=i.filter(R=>!R.oy),d=(R,_,v)=>{let C=u.map(D=>D.f(R,_,v)),k=D=>{let G=1e9;return u.forEach((U,$)=>{D.includes(U)||(G=Math.min(G,C[$]))}),G},N=D=>k(D)-Math.min(...D.map(G=>C[u.indexOf(G)])),L=v>.02&&_>.3&&_<1.62?Math.min(.24,.03+.2*Math.max(0,(_-.98)/.5)+.05*Math.max(0,(.75-_)/.4))-Math.abs(R):-1,F=N([...a,...l,c,h])<0&&Math.abs(R)<.3?L:-1;return[Math.max(N([...o,s]),F),Math.max(N([...l,c,h])),N([...a,r]),-1]},[f,m,x,g,p,T]=Ug,S=le(f,m,x,g,p,T),M={kutu:[-.56,1.3,-.2,.56,2.28,.58],parca:[{f:S,k:.01,kemik:t.bas},{f:le(0,1.755,.455,.043,.036,.042),k:.05,kemik:t.bas},...[1,-1].map(R=>({f:le(R*.425,1.77,0,.06,.085,.06),k:.03,kemik:t.bas}))],bol:()=>[-1,-1,1,-1],yuz:(R,_,v)=>v>.02?[(R-f)/g/2,(_-m)/p/2]:[-1,-1],at:(R,_,v)=>v<-.06},y=le(0,1.865,-.055,.465,.435,.445),E=_n(le(0,0,0,.4,.44,.4),[0,1.7,.4],[-.12,0,0]),A={kutu:[-.56,1.4,-.62,.56,2.75,.56],parca:[{f:y,k:.02,kemik:t.bas},{f:E,k:.05,oy:!0},{f:le(.03,2.42,-.14,.215,.19,.21),k:.03,kemik:t.kuL},{f:le(-.09,2.5,-.09,.13,.12,.13),k:.04,kemik:t.kuL},{f:_n(Je([0,0,0],[0,.17,0],.05,.012),[.14,2.55,-.12],[0,0,-.7]),k:.03,kemik:t.kuL},{f:_n(le(0,0,0,.25,.085,.1),[-.16,2.1,.3],[.5,0,.5]),k:.04,kemik:t.bas},{f:_n(le(0,0,0,.2,.08,.1),[.2,2.09,.28],[.5,0,-.62]),k:.04,kemik:t.bas},{f:_n(Je([0,0,0],[0,-.26,.02],.045,.012),[.405,1.92,.2],[0,0,.12]),k:.04,kemik:t.bas}],bol:null};return A.bol=(R,_,v)=>[-1,Math.hypot(R,v+.12)<.26?.04-Math.abs(_-2.3-(v+.12)*.25):-1,-1,1],[[{kutu:[-1.02,-.15,-.62,.86,1.75,.56],parca:i,bol:d},.072,.15],[M,.085,.24],[A,.073,.17]]}var Pu={cocuk:[[0,0,0],[0,.34,0],[0,.9,0],[.3,1.6,-.02],[.36,1.95,-.04],[-.3,1.6,-.02],[-.36,1.95,-.04],[0,.34,-.26],[0,.4,-.6],[0,.75,-.85],[.25,.7,.02],[-.25,.7,.02],[.4,.55,.05],[-.4,.55,.05],[.165,.28,0],[-.165,.28,0],[.27,1.07,.3]],doktor:[[0,0,0],[0,.55,0],[0,1.52,0],[.02,2.28,-.12],[.02,2.45,-.12],[-.3,2,0],[-.3,2.1,0],[0,.5,-.3],[0,.5,-.4],[0,.5,-.5],[.27,1.37,0],[-.27,1.37,0],[.555,1.13,.03],[-.555,1.13,.03],[.165,.5,0],[-.165,.5,0],[.2,1.7,.3]]},Fg=i=>{let t=(i===5?Pu.doktor:Pu.cocuk).map(e=>e.slice());return i===1&&(t[3]=[.2,1.62,-.04],t[4]=[.27,2.02,-.06],t[5]=[-.2,1.62,-.04],t[6]=[-.38,2.14,0],t[7]=[0,.42,-.3]),i===2&&(t[3]=[.285,1.7,.06],t[5]=[-.285,1.7,.06]),i===3&&(t[8]=[0,.22,-.55],t[9]=[0,.22,-.84]),t},al={};function zg(i,t=1){let e=i+":"+t;if(al[e])return al[e];let n=i===5?Ng():Lg(i),s=[],r=(y,E)=>y.hazir?y:Iu(y,E);for(let[y,E]of n)s.push(r(y,E*t));let a=s.length;for(let[y,,E]of n)s.push(r(y,E));let o=0,l=0,c=0;s.forEach((y,E)=>{o+=y.P.length/3,l+=y.I.length,E<a&&(c=l)});let h=new Float32Array(o*3),u=new Int8Array(o*4),d=new Uint8Array(o*4),f=new Uint8Array(o*4),m=new Int8Array(o*4),x=new Int16Array(o*2),g=o>65535?new Uint32Array(l):new Uint16Array(l),p=0,T=0;for(let y of s){let E=y.P.length/3;h.set(y.P,p*3),d.set(y.S,p*4),f.set(y.W,p*4);for(let A=0;A<E;A++){for(let R=0;R<3;R++)u[(p+A)*4+R]=Math.round(y.N[A*3+R]*127);for(let R=0;R<4;R++)m[(p+A)*4+R]=Math.max(-127,Math.min(127,Math.round(y.C[A*4+R]/.25*127)));for(let R=0;R<2;R++)x[(p+A)*2+R]=Math.max(-32767,Math.min(32767,Math.round(y.Y[A*2+R]*32767)))}for(let A of y.I)g[T++]=A+p;p+=E}let S=new qe,M=(y,E,A,R)=>S.setAttribute(y,new oe(E,A,R));return M("position",h,3),M("normal",u,4,!0),M("skinIndex",d,4),M("skinWeight",f,4,!0),M("bolge",m,4,!0),M("yuz",x,2,!0),S.setIndex(new oe(g,1)),S.setDrawRange(0,c),S.userData={ince:c,kaba:l-c},S.boundingSphere=new mn(new O(0,1.2,0),2.2),S.boundingBox=new We(new O(-1.5,-.5,-1.5),new O(1.5,3,1.5)),al[e]=S}var Lu=[-.3,-.66,.33],Og=new O,Ao=class{constructor(t,e,n=1){this.ch=t;let s=zg(t,n),r=Fg(t);this.grup=new wn,this.kemik=r.map(()=>new xs),this.yer=r,this.kemik.forEach((a,o)=>{let l=Rg[o];a.position.set(...r[o]),l>=0&&(a.position.sub(Og.set(...r[l])),this.kemik[l].add(a)),a.userData.p0=a.position.clone()}),this.malz=vu(Cg[t],e),this.ag=new er(s,this.malz),this.ag.frustumCulled=!1,this.ag.castShadow=this.ag.receiveShadow=!0,this.grup.add(this.kemik[0],this.ag),this.grup.updateMatrixWorld(!0),this.ag.bind(new nr(this.kemik),new Ft),this.ag.onBeforeShadow=()=>s.setDrawRange(s.userData.ince,s.userData.kaba),this.ag.onAfterShadow=()=>s.setDrawRange(0,s.userData.ince)}};var ve={acik:0,kirp:1,mutlu:2,saskin:3,kizgin:4,sersem:5,sikik:6,yorgun:7,cin:8,korku:9,uyku:10,aglak:11,dAcik:12,dKizgin:13,dSaskin:14,dMutlu:15,dKirp:16,wink:17,dSersem:18,dSikik:19},Pe={gulum:0,sirit:1,o:2,duz:3,feryat:4,dis:5,yan:6,uyku:7,siskin:8,dil:9,dalga:10,bagir:11,uzgun:12,esne:13,konus:14,kahkaha:15},ee="#1b1130",Bg="#3a2230",br=Math.PI*2,ku=(i,t)=>t.set(i%4/4,1-((i>>2)+1)/8,1/4,1/8),Du=(i,t)=>t.set(i%8/8,1-.75-((i>>3)+1)/8,1/8,1/8);function Uu(i=1){let t=document.createElement("canvas");t.width=t.height=1024*i;let e=t.getContext("2d");e.lineCap=e.lineJoin="round";let n=(y,E,A,R,_,v=0)=>{e.fillStyle=_,e.beginPath(),e.ellipse(y,E,A,R,v,0,br),e.fill()},s=(y,E,...A)=>{e.strokeStyle=E,e.lineWidth=y,e.beginPath(),e.moveTo(A[0],A[1]),A.length===6?e.quadraticCurveTo(A[2],A[3],A[4],A[5]):e.lineTo(A[2],A[3]),e.stroke()},r=(y,E)=>{e.save(),e.setTransform(i,0,0,i,y%4*256*i,(y>>2)*128*i),e.beginPath(),e.rect(2,2,252,124),e.clip(),e.translate(128,66),E(),e.restore()},a=(y,E)=>{e.save(),e.setTransform(i,0,0,i,y%8*128*i,(768+(y>>3)*128)*i),e.beginPath(),e.rect(2,2,124,124),e.clip(),e.translate(64,60),E(),e.restore()},o=57,l=y=>{for(let E of[-1,1])e.save(),e.translate(E*o,0),y(E),e.restore()},c=(y=21,E=30,A=1)=>{n(0,0,y,E,ee);let R=e.createRadialGradient(0,E*.55,1,0,E*.55,y*1.1);R.addColorStop(0,"#8a5a78"),R.addColorStop(1,"#8a5a7800"),e.save(),e.beginPath(),e.ellipse(0,0,y-2,E-2,0,0,br),e.clip(),e.fillStyle=R,e.fillRect(-y,0,2*y,E),e.restore(),n(-y*.26,-E*.38,y*.4,E*.32,"#fff",-.3),n(y*.34,E*.36,y*.17,E*.13,"#ffffffcc")},h=(y,E,A,R=0)=>{n(0,0,y,E,ee),n(0,0,y-4,E-4,"#fff"),n(0,R,A,A*1.15,ee),n(-A*.3,R-A*.4,A*.34,A*.34,"#fff")},u=(y,E,A,R,_,v=8,C=Bg)=>s(v,C,y*E,A,y*(E+R)/2,(A+_)/2-3,y*R,_),d=(y,E,A,R="#0000")=>{e.globalCompositeOperation="destination-out",e.beginPath(),e.moveTo(-40,-60),e.lineTo(40,-60),e.lineTo(40,y>0?A:E),e.lineTo(-40,y>0?E:A),e.fill(),e.globalCompositeOperation="source-over"},f=(y,E,A,R=7)=>s(R,ee,-24,y>0?E:A,24,y>0?A:E),m=(y,E=34)=>s(5,"#8b5b7a88",-17,E,0,E+11,18,E-1);r(ve.acik,()=>l(y=>{c(),u(y,-8,-44,16,-42,7,"#3a223099")})),r(ve.kirp,()=>l(()=>s(9,ee,-21,2,0,15,21,2))),r(ve.mutlu,()=>l(y=>{s(10,ee,-22,11,0,-26,22,11)})),r(ve.saskin,()=>l(y=>{h(28,35,13),u(y,-10,-50,18,-46,7)})),r(ve.kizgin,()=>l(y=>{c(23,29),d(-y,-4,-22),s(11,ee,-y*26,-2,y*26,-24)})),r(ve.sersem,()=>l(()=>{e.strokeStyle=ee,e.lineWidth=6.5,e.beginPath();for(let y=0;y<15;y+=.2){let E=2+y*1.75;e.lineTo(Math.cos(y)*E,Math.sin(y)*E*1.05)}e.stroke()})),r(ve.sikik,()=>l(y=>{s(10,ee,-y*20,-15,y*17,0),s(10,ee,y*17,0,-y*20,15)})),r(ve.yorgun,()=>l(y=>{c(22,28),d(y,-3,1),f(y,-3,1,9),m(y,33)})),r(ve.cin,()=>l(y=>{c(23,28),y>0?(d(y,-8,-15),f(y,-8,-15,9),u(1,-18,-34,24,-46,9)):(d(y,-3,-13),f(y,-3,-13,9),u(1,-24,-24,20,-17,9))})),r(ve.korku,()=>l(y=>{h(29,36,8.5,2),u(y,-20,-58,20,-42,8)})),r(ve.uyku,()=>l(()=>{s(10,ee,-22,4,0,21,22,4),s(6,ee,20,6,27,11)})),r(ve.aglak,()=>l(y=>{s(10,ee,-23,-2,0,16,23,-2),u(y,-20,-40,18,-26,9),n(-y*2,20,8,9,"#bfeaff")})),r(ve.wink,()=>l(y=>{y<0?c():s(10,ee,-22,10,0,-22,22,10)})),r(ve.dAcik,()=>l(y=>{c(22,30),d(y,-23,-13),f(y,-23,-13,7),m(y,35),u(y,-17,-51,19,-43,8,"#4a2a22")})),r(ve.dKirp,()=>l(y=>{s(9,ee,-21,2,0,13,21,2),m(y,28),u(y,-17,-45,19,-38,8,"#4a2a22")})),r(ve.dKizgin,()=>l(y=>{n(0,0,27,27,"#fff"),e.lineWidth=6,e.strokeStyle=ee,e.stroke(),n(-y*3,3,9,10,"#a3101c"),d(-y,1,-20),s(15,"#3a1512",-y*30,3,y*28,-30)})),r(ve.dSaskin,()=>l(y=>{h(27,33,11),m(y,40),u(y,-14,-52,18,-48,8,"#4a2a22")})),r(ve.dMutlu,()=>l(y=>{s(10,ee,-21,9,0,-21,21,9),m(y,25),u(y,-18,-36,18,-34,8,"#4a2a22")})),r(ve.dSersem,()=>l(y=>{s(9,ee,-16,-16,16,16),s(9,ee,16,-16,-16,16),m(y,32)})),r(ve.dSikik,()=>l(y=>{s(10,ee,-y*20,-13,y*17,0),s(10,ee,y*17,0,-y*20,13),m(y,30),u(y,-20,-26,18,-36,9,"#4a2a22")}));let x="#ff7f8e",g="#5a1230",p=(y,E,A,R)=>{e.fillStyle="#fff",e.beginPath(),e.roundRect?e.roundRect(y,E,A,R,3):e.rect(y,E,A,R),e.fill()},T=(y,E)=>{e.save(),e.fillStyle=g,e.beginPath(),y(),e.closePath(),e.fill(),e.clip(),E&&E(),e.restore()},S=(y,E,A=0)=>()=>{e.moveTo(-y,-A),e.quadraticCurveTo(0,-A-5,y,-A),e.bezierCurveTo(y*.95,E,-y*.95,E,-y,-A)};a(Pe.gulum,()=>s(7,ee,-17,-6,0,12,17,-6)),a(Pe.sirit,()=>T(S(27,36,8),()=>{p(-24,-16,48,14),n(0,26,17,12,x)})),a(Pe.o,()=>T(()=>e.ellipse(0,0,11,14,0,0,br),()=>n(0,12,8,6,x))),a(Pe.duz,()=>s(7,ee,-13,0,13,1)),a(Pe.feryat,()=>T(()=>{e.moveTo(-34,24),e.bezierCurveTo(-40,-34,40,-34,34,24),e.quadraticCurveTo(0,38,-34,24)},()=>{n(0,27,24,15,x),p(-17,-26,34,11)})),a(Pe.dis,()=>{e.fillStyle="#fff",e.strokeStyle=ee,e.lineWidth=6,e.beginPath(),e.moveTo(-26,-8),e.quadraticCurveTo(0,-16,26,-8),e.quadraticCurveTo(30,12,22,13),e.quadraticCurveTo(0,6,-22,13),e.quadraticCurveTo(-30,12,-26,-8),e.fill(),e.stroke(),s(4,ee,-24,1,0,-4,24,1);for(let y of[-11,1,13])s(3.5,ee,y,-11,y,9)}),a(Pe.yan,()=>{s(8,ee,-16,4,6,11,20,-9),s(6,ee,16,-13,25,-7)}),a(Pe.uyku,()=>{T(()=>e.ellipse(2,0,8,9,0,0,br))}),a(Pe.siskin,()=>{s(7,ee,-7,2,0,-5,7,2),s(5,"#c2574f",-15,-7,-19,1,-15,9),s(5,"#c2574f",15,-7,19,1,15,9)}),a(Pe.dil,()=>{T(S(19,24,6),()=>0),n(3,17,11,15,x),s(3.5,"#d9566a",3,8,3,20)}),a(Pe.dalga,()=>{e.strokeStyle=ee,e.lineWidth=7,e.beginPath();for(let y=-22;y<=22;y+=2)e.lineTo(y,Math.sin(y*.42)*5);e.stroke()}),a(Pe.bagir,()=>T(()=>{e.moveTo(-36,-18),e.quadraticCurveTo(0,-36,36,-18),e.bezierCurveTo(44,44,-44,44,-36,-18)},()=>{p(-31,-28,62,15),n(0,30,23,15,x)})),a(Pe.uzgun,()=>s(7,ee,-15,7,0,-9,15,7)),a(Pe.esne,()=>T(()=>e.ellipse(0,3,18,24,0,0,br),()=>n(0,22,14,11,x))),a(Pe.konus,()=>T(S(17,21,3),()=>n(0,15,11,8,x))),a(Pe.kahkaha,()=>T(S(33,46,13),()=>{p(-29,-20,58,15),n(0,31,21,15,x)}));let M=new ir(t);return M.premultiplyAlpha=!0,M.anisotropy=4,M.generateMipmaps=!0,M.minFilter=kn,M}var{sin:ft,cos:xi,abs:_i,max:Ki,min:Ls,PI:Nu,hypot:yi}=Math,Fu=new Fe,Vg=new O,zu=["y","gy","ex","ez","ew","sq","bx","by","bz","kLx","kLz","kRx","kRz","oLx","oRx","oLz","oRz","lL","lR","lLz","lRz","kul","kuA","kuy","rX","rZ","rY","bakX","bakY","al","kiz","yan","olc","egim","dx","dz"],Ro=()=>{let i={};for(let t of zu)i[t]=0;return i.sq=i.olc=i.egim=1,i.al=.8,i},Co=class{constructor(t,e){this.kar=t,this.no=e,this.p=Ro(),this.h=Ro(),this.x=this.z=null,this.vx=this.vz=this.ax=this.az=0,this.hiz=0,this.faz=e*1.3,this.yon=0,this.kos=0,this.kirp=1+e*.7,this.atis=0,this.eskiAt=0,this.yatak=0,this.goz="",this.agiz="",this.yuk=0,this.yL={a:0,v:0,b:0,w:0},this.yR={a:0,v:0,b:0,w:0},this.yK={a:0,v:0,b:0,w:0},this.t0={}}yuz(t,e){let n=this.kar.malz.uniforms;t!==this.goz&&(this.goz=t,ku(ve[t],n.uGoz.value)),e!==this.agiz&&(this.agiz=e,Du(Pe[e],n.uAgiz.value))}sure(t,e,n){return this.t0[t]=e?(this.t0[t]??0)+n:0,this.t0[t]}hareket(t,e){(this.x==null||yi(t.x-this.x,t.y-this.z)>90)&&(this.x=t.x,this.z=t.y,this.vx=this.vz=0);let n=Ki(e,.004),s=(t.x-this.x)/n,r=(t.y-this.z)/n,a=this.vx,o=this.vz;this.vx=Be(this.vx,s,16,e),this.vz=Be(this.vz,r,16,e),this.ax=Be(this.ax,(this.vx-a)/n,12,e),this.az=Be(this.az,(this.vz-o)/n,12,e),this.x=t.x,this.z=t.y,this.hiz=yi(this.vx,this.vz)}don(t,e,n=14){let s=Is(this.yon,t);this.yon+=s*(1-Math.exp(-n*e)),this.dH=s}cocuk(t,e,n,s,r){let a=this.h=Ro(),o=e.doc||{x:-999,y:-999,fx:0,fy:1},l=this.no,c=fu[t.i],h=yi(o.x-t.x,o.y-t.y),u=o.pick&&o.pick.k===t?1:o.ch&&o.ch.k===t?2:0,d=t.calm>0&&!(t.zip>0)&&yi(t.x-c.x,t.y-c.y)<14;this.hareket(t,s);let f="acik",m="gulum",x=1,g=18,p=this.hiz;(t.throwCd||0)>this.eskiAt+.4&&(this.atis=.32),this.eskiAt=t.throwCd||0,this.atis=Ki(0,this.atis-s),this.kirp-=s,this.kirp<-.12&&(this.kirp=1.6+(n*37+l*13)%3);let T=Math.atan2(t.fx||0,t.fy??1);this.yatak=Be(this.yatak,d?1:0,d?7:16,s),this.yatak<.004&&(this.yatak=0);let S=Ls(1,p/150);this.faz+=p*s*(.098-.02*S),a.kul=-.1-S*.3,a.kuy=.12*ft(n*2.4+l);let M=o.rage>0&&h<420||h<130&&!u&&!(t.calm>0);if(a.sq=1+.018*ft(n*2.6+l*2),a.kLz=.12+.05*ft(n*2.6+l),a.kRz=-.12-.05*ft(n*2.6+l),p<20&&(a.bz=.07*ft(n*1.3+l*2.1),a.by=.22*ft(n*.7+l*1.7)),h<280&&!u){let _=Is(this.yon,Math.atan2(o.x-t.x,o.y-t.y));a.by=se(_,-.85,.85)*.8,a.bakX=se(_,-1,1)*.1}p>60&&(m="sirit"),M&&(f=o.rage>0?"korku":"saskin",m=o.rage>0?"dalga":p>60?"kahkaha":"o",p<40&&(a.kLx=-.6,a.kRx=-.6,a.ez=ft(n*38)*.03));let y=T,E=14;if(t.actT>0&&p<60){let _=n*15;a.kLx=-1.35+ft(_)*.5,a.kRx=-1.35-ft(_)*.5,a.kLz=-.25,a.kRz=.25,a.ex=.22+.06*ft(_*2),a.y=_i(ft(_*.5))*.05,a.bz=ft(_*.5)*.12,f="cin",m="yan",a.kul=.15,a.kuy=.5*ft(n*9),x=0}if(this.atis>0){let _=1-this.atis/.32;a.kRx=Ke(-3,.5,$n(.05,.5,_)),a.kRz=-.3,a.ew=Ke(.55,-.45,$n(.05,.5,_)),a.ex=Ke(-.15,.3,_),f="cin",m="sirit",g=40}if(t.dashT>0&&(a.ex=.62,a.bx=-.42,a.kLx=1.15,a.kRx=1.15,a.kLz=.55,a.kRz=-.55,a.kul=-.95,f="kizgin",m="sirit",g=30),t.hizT>0&&p>60&&!(t.dashT>0)&&(a.ex=.34,a.bx=-.18,a.kul=-.75,a.kLx=.6,a.kRx=.6,m="kahkaha"),t.tired>0&&!(t.dashT>0)){let _=n*9;a.ex=.42+.05*ft(_),a.bx=-.1+.08*ft(_),a.sq=1+.035*ft(_),a.kLx=-.5,a.kRx=-.5,a.kul=-.45,a.kuy=-.3,f="yorgun",m="dil",a.al=1.1}t.med===2&&(a.yan=1,f="cin",m="siskin",a.bz=.06*ft(n*6),a.kRx=-2,a.kRz=.55);let A=t.cry>0&&!u;if(A){let _=n*11;a.bx=-.42+.06*ft(_),a.kLx=-1.9,a.kRx=-1.9,a.kLz=-.25+.12*ft(_),a.kRz=.25-.12*ft(_),a.sq=1+.03*ft(_),a.kul=-.75,f="aglak",m="feryat",a.by*=.3,a.al=1.25,p<40&&(a.y=-.1,a.lL=-1.25,a.lR=-1.25,a.lLz=.28,a.lRz=-.28)}let R=this.sure("dod",t.dodgeT>0,s);if(t.dodgeT>0&&(a.y=ft(Ls(1,R/(R+t.dodgeT))*Nu)*(t.ustu?1.15:.75),a.kLz=1.5,a.kRz=-1.5,a.lLz=.8,a.lRz=-.8,a.lL=-.6,a.lR=-.6,a.sq=1.12,f="mutlu",m="kahkaha",g=40,x=0),t.stun>0&&!(t.slipT>0)&&!u&&!(t.calm>0)){let _=n*6;a.ez=ft(_)*.16,a.ex=xi(_)*.1,a.bx=xi(_+.6)*.2,a.bz=ft(_+.6)*.25,a.kLz=.5,a.kRz=-.5,a.kul=-.6,f="sersem",m="dalga",x=0}if(t.slipT>0&&(a.rX=-1.15,a.y=.22+.04*ft(n*30),a.kLz=1.6+ft(n*26)*.5,a.kRz=-1.6+ft(n*26)*.5,a.lL=-1+ft(n*24)*.4,a.lR=-1-ft(n*24)*.4,a.bx=.55,f="saskin",m="feryat",g=26,x=0,a.kul=-.7),u){let _=u===1?1:.15,v=n*(13+10*(t.wrig||0)),C=1+(t.wrig||0)*.8,k=o.fx||0,N=o.fy??1,L=yi(k,N)||1;a.y=.5+.05*ft(v*.5)*_;{let F=k/L,D=N/L;_i(F)<.75&&(F=(F<0?-1:1)*.75,D=(D<0?-1:1)*.66),a.dx=o.x+F*41-t.x,a.dz=o.y+D*26+4-t.y}y=se(Math.atan2(-k,-N)*.35,-.75,.75),E=9,a.lL=ft(v)*.9*_*C,a.lR=-ft(v)*.9*_*C,a.lLz=.15,a.lRz=-.15,a.kLz=.9+ft(v+1)*.7*_,a.kRz=-.9-ft(v+2)*.7*_,a.kLx=-.6*_,a.kRx=-.6*_,a.ez=ft(v*.5)*.2*_*C,a.bz=-ft(v*.5)*.15*_,a.kul=-.2,f=u===1?"sikik":"acik",m=u===1?t.wrig>.5?"dis":"feryat":"o",u===2&&o.ch.t>o.ch.dur*.4&&(f="mutlu",m="gulum"),x=0,a.by=0}if(t.hid>0&&(a.y=(r?-.96:-.72)+.03*ft(n*1.7)+(ft(n*.9+l)>.93?.18:0),a.olc=.86,a.kul=.1+.12*Ki(0,ft(n*7))*(ft(n*1.1)>.6?1:0),a.by=.55*ft(n*1.1),a.bakX=.1*ft(n*1.1),f="acik",m="duz",y=0,x=0,a.kLz=a.kRz=0,g=14,a.egim=1.5),t.calm>0){let _=Te[t.i],v=_.x+_.w/2,C=_.y+86,k=this.yatak,N=$n(0,1,k);f=k>.5||t.zip>0?"uyku":"yorgun",m=k>.6?"uyku":"esne",a.kul=-.2,k>0&&(x=0,g=30,a.dx=(v-t.x)*N,a.dz=(C-t.y)*N,a.rX=-1.4*N,a.y=.6*N+ft(Nu*N)*.9,y=0,a.bx=.1,a.bz=.16*(l%2?1:-1),a.kLz=.1,a.kRz=-.1,a.sq=1,a.egim=0,a.by=0,a.al=.9,t.kork&&(f="korku",m="dalga",a.bz+=ft(n*36)*.03),N>.8&&t.calm<.9&&(f="yorgun",a.bz+=ft(n*30)*.04))}f==="acik"&&this.kirp<0&&(f="kirp"),this.don(y,s,E),this.uygula(a,s,g,S*x,n),this.yuz(f,m),this.agliyor=A,this.yerde=!(u||t.hid>0||this.yatak>.3)}doktor(t,e,n,s){let r=this.h=Ro();this.hareket(t,s);let a=this.hiz,o=Ls(1,a/190);this.faz+=a*s*.068;let l="dAcik",c="gulum",h=1,u=18,d=n*2.1;this.kirp-=s,this.kirp<-.14&&(this.kirp=2+n*31%2.5),r.al=.7,r.sq=1+.012*ft(d),r.kRx=-.62,r.kRz=.22,r.oRx=-.72,r.kLz=.06,r.oLx=-.25,a<20&&(r.bz=.05*ft(n*.9),r.ex=.05,r.bx=.02+.04*ft(n*.8));let f=Math.atan2(t.fx||0,t.fy??1),m=null,x=330;(t.pick?t.pick.k:t.ch?t.ch.k:null)&&(f=((t.fx||0)<0?-1:1)*1.15);for(let p of e.kids||[])if(!(p.calm>0)&&!(p.hid>0)&&!p.gizli){let T=yi(p.x-t.x,p.y-t.y);T<x&&(x=T,m=p)}if(m&&!t.pick&&!t.ch){let p=Is(this.yon,Math.atan2(m.x-t.x,m.y-t.y));r.by=se(p,-.75,.75)*.8,r.bakX=se(p,-1,1)*.08,x<150&&a>60&&(c="dis")}if(t.tea>0&&(l="dMutlu",c="gulum",r.sq+=.02*ft(n*12)),t.slow>0&&!(t.rage>0)&&(r.bx=.3,r.ex=.16,l="dKirp",c="dalga",r.al=1.4,r.kLx=-.2),t.nerve>60&&!(t.rage>0)){let p=se((t.nerve-60)/40);r.kiz=p*.55,c="dis",r.ez=ft(n*26)*.025*p,r.kul=.25*ft(n*24)*p,r.sq+=.03*p,t.nerve>85&&(l="dSikik",r.bz=ft(n*31)*.04,r.kLx=-.45,r.kLz=.35,r.oLx=-1)}if(t.actT>0){let p=n*13;r.kLx=-1.25+.3*ft(p),r.oLx=-.6,r.kRx=-1.25-.3*ft(p),r.ex=.24,r.bx=.12,h=0,e.phone&&e.phone.ring>0&&yi(t.x-Rs.x,t.y-Rs.y)<70&&(r.kLx=-2.2,r.kLz=-.5,r.oLx=-1.2,r.bz=-.22,r.ex=.02,c="konus")}{let p=yi(t.hx||0,t.hy||0),T=p>.3&&a>60?Is(Math.atan2(t.hx,t.hy),Math.atan2(t.fx||0,t.fy??1)):0;this.savrul=_i(T),_i(T)>.15&&(r.ez+=se(T,-1.2,1.2)*.32,r.ex-=Ls(1,_i(T))*.14,r.kLz+=Ls(1,_i(T))*.9,r.bz-=se(T,-1,1)*.18)}if(t.tray&&(r.kLx=-1.2,r.kLz=.1,r.oLx=-.42,r.oLz=0),t.pick||t.ch){let p=n*9;r.kRx=-1,r.oRx=-.25,r.kRz=.3,r.kLx=-1,r.oLx=-.25,r.kLz=-.3,r.bx=.02,r.ex=-.1+.02*ft(p),l=t.ch?"dMutlu":"dAcik",c=t.ch&&ft(n*16)>0?"konus":"gulum",h=0,r.bakY=.03}if(t.rage>0&&(r.olc=1.1,r.kiz=1,l="dKizgin",c=a>60||ft(n*3)>-.3?"bagir":"dis",r.kLx=-2.55+.3*ft(n*20),r.kLz=.55,r.kRx=-1.35,r.ez=ft(n*34)*.025,r.ex=.1,r.kul=.3*ft(n*30),r.al=0),t.lungeT>0&&(r.rX=1.12,r.y=.42,r.kLx=-2.9,r.kRx=-2.9,r.oLx=r.oRx=0,r.kLz=.15,r.kRz=-.15,r.bx=-1,r.lL=.25,r.lR=-.1,c="bagir",t.rage>0||(l="dSaskin"),u=34,h=0),t.stun>0&&!(t.slipT>0)){let p=n*6;r.ez=ft(p)*.12,r.ex=.08+xi(p)*.08,r.bz=ft(p+.6)*.22,r.bx=xi(p+.6)*.16,r.kLz=.5,r.kRz=-.4,r.kRx=-.4,l="dSersem",c="dalga",h=0}t.slipT>0&&(r.rX=-1.2,r.y=.3+.05*ft(n*28),r.kLx=-2.6+ft(n*24)*.5,r.kRx=-2.6-ft(n*24)*.5,r.kLz=.8,r.kRz=-.8,r.oLx=r.oRx=0,r.lL=-.9+ft(n*22)*.4,r.lR=-.9-ft(n*22)*.4,r.bx=.5,l="dSaskin",c="feryat",u=28,h=0),l==="dAcik"&&this.kirp<0&&(l="dKirp"),this.don(f,s,13),this.uygula(r,s,u,o*h,n,!0),this.yuz(l,c),this.yerde=!0}uygula(t,e,n,s,r,a){let o=this.p,l=this.kar,c=l.kemik,h=1-Math.exp(-n*e);for(let tt of zu)o[tt]+=(t[tt]-o[tt])*h;this.kos=Be(this.kos,s,14,e);let u=this.kos,d=ft(this.faz),f=xi(this.faz),m=_i(d),x=a?.75:1,g=se((this.dH||0)*1.2,-.45,.45)*u,p=o.y+(m*.17-.03)*u*x,T=o.ex+.24*u*x,S=o.sq*(1+(m-.55)*.13*u);l.grup.position.set(this.x+o.dx,0,this.z+o.dz),l.grup.rotation.set(0,this.yon+o.rY,0),l.grup.scale.setScalar(pu*o.olc*(a?.98:1)),c[0].position.y=p,c[0].rotation.set(o.rX,0,o.rZ);let M=1/Math.sqrt(Ki(.5,S));c[1].position.y=c[1].userData.p0.y+o.gy,c[1].scale.set(M,S,M),c[1].rotation.set(T,o.ew+d*.16*u,o.ez+f*.09*u-g*.5);let y=Is(0,this.yon+o.by),E=xi(y)*.5+.5,A=-(a?.4:.46)*(.18+.82*E)*o.egim,R=-.42*ft(y)*o.egim*(1-Ls(1,_i(o.rX)));c[2].rotation.set(o.bx-T*.55+(m-.5)*.1*u,o.by+R,o.bz-f*.07*u),Fu.setFromAxisAngle(Vg.set(xi(this.yon),0,ft(this.yon)),A),c[2].quaternion.premultiply(Fu);let _=d*1.05*u;a?(c[Xt.koL].rotation.set(o.kLx-_*.6,0,o.kLz-.42),c[Xt.koR].rotation.set(o.kRx+_*.1,0,o.kRz+.42),c[Xt.onL].rotation.set(o.oLx-.35*u,0,o.oLz),c[Xt.onR].rotation.set(o.oRx,0,o.oRz)):(c[Xt.koL].rotation.set(o.kLx-_*.9,0,o.kLz+.3*u),c[Xt.koR].rotation.set(o.kRx+_*.9,0,o.kRz-.3*u)),c[Xt.baL].rotation.set(o.lL+_,0,o.lLz),c[Xt.baR].rotation.set(o.lR-_,0,o.lRz),c[Xt.baL].position.y=c[Xt.baL].userData.p0.y+Ki(0,-f)*.07*u,c[Xt.baR].position.y=c[Xt.baR].userData.p0.y+Ki(0,f)*.07*u,c[Xt.yanak].scale.setScalar(1+o.yan*1.15);let v=xi(this.yon),C=ft(this.yon),k=(this.ax*C+this.az*v)/2600,N=(this.ax*v-this.az*C)/2600,L=(m-.5)*u,F=this.dH||0,D=(tt,mt,_t,Et,Lt)=>{let Y=Ki(1,Math.ceil(e/.016)),K=e/Y;for(let ht=0;ht<Y;ht++)tt.v+=((mt-tt.a)*Et-tt.v*Lt)*K,tt.a+=tt.v*K,tt.w+=((_t-tt.b)*Et-tt.w*Lt)*K,tt.b+=tt.w*K;tt.a=se(tt.a,-1.5,1.5),tt.b=se(tt.b,-1.2,1.2)},G=o.kul-se(k,-1,1)*.9-L*.5;D(this.yL,G,-N*.6-F*.35-o.kuA,190,13),D(this.yR,G,-N*.6-F*.35+o.kuA,160,12),D(this.yK,-.25*u+se(k,-1,1)*.8+L*.6,o.kuy+F*.7-N*.8+d*.35*u,120,9);let U=a?.45:l.ch===2?.12:l.ch===1?.8:.42;c[Xt.kuL].rotation.set(this.yL.a*U,0,this.yL.b*U),c[Xt.kuL2].rotation.set(this.yL.a*U*1.3,0,this.yL.b*U*1.2),c[Xt.kuR].rotation.set(this.yR.a*U,0,this.yR.b*U),c[Xt.kuR2].rotation.set(this.yR.a*U*1.3,0,this.yR.b*U*1.2);let $=.1*ft(r*3+this.no*2);c[Xt.ky1].rotation.set(this.yK.a*.35,this.yK.b*.45+$,0),c[Xt.ky2].rotation.set(this.yK.a*.45,this.yK.b*.5+$,0),c[Xt.ky3].rotation.set(this.yK.a*.55,this.yK.b*.55+$*1.6,0);let et=l.malz.uniforms;et.uBakis.value.set(o.bakX,o.bakY,0,0),et.uAl.value=o.al,et.uKizar.value=o.kiz,this.yuk=p}kemikYer(t,e){return e.setFromMatrixPosition(this.kar.kemik[t].matrixWorld)}};var Po=new Ft,Ou=new Fe,Bu=new O,Io=new O,Vu=new Xe,vi=new Ct,hn=class{constructor(t,e,n=!1){let s=new xn;t(s);let r=s.bitir();this.renk=new Xn(new Float32Array(e*3).fill(1),3),this.renk.setUsage(Kn),r.setAttribute("kipRenk",this.renk),this.ag=new _s(r,Qn({defines:{KIP_RENK:1}}),e),this.ag.instanceMatrix.setUsage(Kn),this.ag.frustumCulled=!1,this.ag.castShadow=n,this.ag.receiveShadow=!0,this.n=0,this.en=e,this.ag.count=0,this.ag.visible=!1}bas(){this.n=0}koy(t,e,n,s,r,a=0,o=0,l=0){this.n>=this.en||(Array.isArray(s)?Io.set(...s):Io.setScalar(s),Po.compose(Bu.set(t,e,n),Ou.setFromEuler(Vu.set(a,o,l,"YXZ")),Io),this.ag.setMatrixAt(this.n,Po),r?(vi.set(r),this.renk.setXYZ(this.n,vi.r,vi.g,vi.b)):this.renk.setXYZ(this.n,1,1,1),this.n++)}bit(){this.ag.count=this.n,this.ag.visible=this.n>0,this.n&&(this.ag.instanceMatrix.needsUpdate=!0,this.renk.needsUpdate=!0)}},Hg="attribute vec4 a1; attribute vec4 a2; varying vec2 vU; varying vec4 vA, vB; uniform float uHale; void main(){ vU = position.xz * 2.; vA = a1; vB = a2; vec4 p = instanceMatrix * vec4(position, 1.); vec4 q = modelViewMatrix * p; if (uHale > .5) { vec4 o = modelViewMatrix * instanceMatrix * vec4(0., 0., 0., 1.); q = o + vec4(position.x * length(instanceMatrix[0].xyz), -position.z * length(instanceMatrix[2].xyz), 0., 0.); } gl_Position = projectionMatrix * q; if (uHale > .5) { vec4 y = projectionMatrix * (q + vec4(0., 0., 70., 0.)); gl_Position.z = y.z / y.w * gl_Position.w; } }",Sr=class{constructor(t,e,n={},s=0){let r=new Pn(1,1).rotateX(-Math.PI/2);this.a1=new Xn(new Float32Array(t*4),4),this.a2=new Xn(new Float32Array(t*4),4),r.setAttribute("a1",this.a1),r.setAttribute("a2",this.a2),this.ag=new _s(r,new be({transparent:!0,depthWrite:!1,uniforms:{uHale:{value:s}},vertexShader:Hg,fragmentShader:e,...n}),t),this.ag.frustumCulled=!1,this.en=t,this.n=0,this.ag.visible=!1}bas(){this.n=0}koy(t,e,n,s,r,a,o,l,c=[0,0,0,0]){this.n>=this.en||l<=.004||(Po.compose(Bu.set(t,e,n),Ou.setFromEuler(Vu.set(0,a||0,0)),Io.set(s,1,r)),this.ag.setMatrixAt(this.n,Po),vi.set(o),this.a1.setXYZW(this.n,vi.r,vi.g,vi.b,l),this.a2.setXYZW(this.n,...c),this.n++)}bit(){this.ag.count=this.n,this.ag.visible=this.n>0,this.n&&(this.ag.instanceMatrix.needsUpdate=this.a1.needsUpdate=this.a2.needsUpdate=!0)}},ol=`
#include <colorspace_fragment>
}`,Lo=class{constructor(t,e){this.p=[],this.halkaL=[],this.sade=!1,this.renk=e,this.top=new hn(n=>n.kure(0,0,0,1,{u:8,v:6,e:.45,g:.5}),90),this.yildiz=new hn(n=>{let s={P:[],N:[],I:[]};for(let r of[1,-1]){let a=s.P.length/3;s.P.push(0,0,r*.35),s.N.push(0,0,r);for(let o=0;o<10;o++){let l=o/10*Math.PI*2+Math.PI/2,c=o%2?.48:1;s.P.push(Math.cos(l)*c,Math.sin(l)*c,0),s.N.push(Math.cos(l)*.5,Math.sin(l)*.5,r*.86)}for(let o=0;o<10;o++)r>0?s.I.push(a,a+1+o,a+1+(o+1)%10):s.I.push(a,a+1+(o+1)%10,a+1+o)}n.veri(s,0,0,0,{e:1.1})},36),this.golge=new Sr(24,"varying vec2 vU; varying vec4 vA; void main(){ float d = length(vU); float a = (1. - smoothstep(.15, 1., d)); gl_FragColor = vec4(vA.rgb, a * a * vA.a);"+ol),this.halka=new Sr(28,"varying vec2 vU; varying vec4 vA, vB; void main(){ float d = length(vU), w = fwidth(d) * 1.2, k = (1. - smoothstep(1. - w - vB.y, 1., d)) * smoothstep(vB.x - w, vB.x + w, d); float a = atan(vU.x, -vU.y) / 6.28318 + .5; if (vB.z > 0.) k *= smoothstep(.0, .06, .5 - abs(fract(a * vB.z + vB.w) - .5) - .16); float ic = (1. - smoothstep(0., 1., d)) * .16; gl_FragColor = vec4(vA.rgb, (k + ic) * vA.a);"+ol),this.hale=new Sr(26,"varying vec2 vU; varying vec4 vA; void main(){ float d = length(vU), f = max(0., 1. - d); gl_FragColor = vec4(vA.rgb * f * f * vA.a, 1.);"+ol,{blending:Fi,depthTest:!0},1),this.golge.ag.renderOrder=2,this.halka.ag.renderOrder=3,this.hale.ag.renderOrder=6;for(let n of[this.top,this.yildiz,this.golge,this.halka,this.hale])t.add(n.ag)}at(t){this.p.length>110&&this.p.shift(),this.p.push({vx:0,vy:0,vz:0,g:0,k:2,s2:0,om:.5,t:0,tur:"top",r:Math.random()*6,vr:(Math.random()-.5)*8,...t})}patla(t,e,n,s,r={}){this.sade&&(s=Math.ceil(s*.4));let a=r.hiz||90;for(let o=0;o<s;o++){let l=(o+Math.random()*.7)/s*Math.PI*2+(r.a0||0),c=a*(.6+Math.random()*.6);this.at({x:t+Math.cos(l)*6,y:e+Math.random()*6,z:n+Math.sin(l)*6,vx:Math.cos(l)*c,vz:Math.sin(l)*c,vy:(r.yuk||40)*(.5+Math.random()),s:(r.s||6)*(.7+Math.random()*.6),om:(r.om||.5)*(.8+Math.random()*.4),c:Array.isArray(r.c)?r.c[o%r.c.length]:r.c||"#c9cfe6",g:r.g??60,k:r.k??3.2,tur:r.tur||"top",buyu:r.buyu})}}yay(t,e,n,s,r,a,o=.8,l=.72){this.halkaL.push({x:t,z:e,r0:n,r1:s,om:r,c:a,a:o,kal:l,t:0})}kare(t){this.top.bas(),this.yildiz.bas(),this.halka.bas(),this.hale.bas(),this.golge.bas(),this.p=this.p.filter(e=>(e.t+=t)<e.om);for(let e of this.p){let n=Math.exp(-e.k*t);e.vx*=n,e.vz*=n,e.vy=e.vy*n-e.g*t,e.x+=e.vx*t,e.y+=e.vy*t,e.z+=e.vz*t,e.y<1.5&&(e.y=1.5,e.vy=Math.abs(e.vy)*.3);let s=e.t/e.om,r=e.s*(e.buyu?Math.min(1,s*6)*(1-s*s)*(1+s*.8):Math.min(1,s*8)*(1-s*s*s));e.r+=e.vr*t,this[e.tur].koy(e.x,e.y,e.z,Math.max(.01,r),e.c,e.tur==="yildiz"?-.7:0,0,e.r)}this.halkaL=this.halkaL.filter(e=>(e.t+=t)<e.om);for(let e of this.halkaL){let n=e.t/e.om,s=1-(1-n)**3,r=e.r0+(e.r1-e.r0)*s;this.halka.koy(e.x,1.6,e.z,r*2,r*2,0,e.c,e.a*(1-n)**1.5,[e.kal+(1-e.kal)*n*.8,0,0,0])}}bit(){this.top.bit(),this.yildiz.bit(),this.halka.bit(),this.hale.bit(),this.golge.bit()}};var ko=class{constructor(t){let e=this;e.araba=new hn(s=>{s.kutu(0,4,0,24,8,14,{c:"#ff4b3e",b:3,g:.8}),s.sis(-1,13.5,0,14,10,12,{c:"#ffd9cf",e1:.5,e2:.4,g:.9,u:10,v:6});for(let r of[-7.5,7.5])for(let a of[-7,7])s.donel(r,4,a,[[0,-2],[4.6,-2],[4.6,2],[0,2]].map(o=>o),{c:"#262b4c",rx:Math.PI/2,seg:12});s.kutu(12,6,0,2,3,9,{c:"#ffe9a8",e:.8,b:.8})},6),e.sabun=new hn(s=>{s.sis(0,6,0,24,10,16,{c:"#ff9ccb",e1:.4,e2:.4,g:1,u:14,v:8}),s.kutu(0,10.4,0,12,1,6,{c:"#ffc3e0",b:.4})},6),e.ordek=new hn(s=>{s.sis(0,8,0,22,15,17,{c:"#ffd21f",e1:.9,e2:.9,g:.8,u:12,v:8}),s.kure(6.5,19,0,7.4,{c:"#ffd21f",g:.8,u:12,v:8}),s.sis(14,18,0,8,3.6,7.5,{c:"#ff7a1a",e1:.8,e2:.8,u:10,v:6,g:.6}),s.sis(-11,13,0,7,8,8,{c:"#ffd21f",rz:.6,u:10,v:6,g:.8});for(let r of[-1,1])s.kure(10.2,21,r*4.8,1.5,{c:"#1b1130",u:8,v:6,g:1});for(let r of[-1,1])s.sis(-1,9,r*8.4,12,7,4,{c:"#ffbf0f",rz:.25,u:10,v:6})},6),e.kopuk=new wn,e.yastik=new hn(s=>{s.sis(0,0,0,32,13,23,{c:"#ffffff",e1:.7,e2:.45,g:.1}),s.kutu(0,-6.6,0,5,13.2,21.5,{c:"#ff9fc0",b:2})},8),e.terlik=new hn(s=>{s.sis(0,-3.4,0,34,5,15,{c:"#e8453a",e1:.3,e2:.75,u:14,v:6}),s.sis(0,-1.2,0,31,3,12.6,{c:"#ffd9b0",e1:.3,e2:.75,u:14,v:5}),s.sis(7,1.8,0,18,12.5,17,{c:"#ff6a55",e1:.8,e2:.6,g:.3,u:14,v:8}),s.kure(10,8.4,0,3.2,{c:"#ffd43d",u:8,v:6})},8),e.ayi=new hn(s=>{let r="#c98a4e";s.sis(0,-5,0,15,15,12,{c:r,e1:1,e2:1,u:10,v:7}),s.kure(0,6,0,7.6,{c:r,u:12,v:8}),s.kure(0,4.6,5.4,3.5,{c:"#f3d3a4",u:8,v:6});for(let a of[-1,1])s.kure(a*6,12,0,3,{c:r,u:8,v:6}),s.kure(a*2.8,7.4,6.6,1.1,{c:"#1b1130",u:6,v:5}),s.sis(a*8.6,-2,1,6,10,6,{c:r,e1:1,e2:1,rz:a*.7,u:8,v:6}),s.sis(a*5,-12,2,7,8,9,{c:r,e1:1,e2:1,u:8,v:6})},8),e.sepet=new hn(s=>wu(s,0,0,0,1),5,!0),e.yorgan=new hn(s=>{s.sis(0,0,0,60,27,62,{c:"#ffffff",e1:.62,e2:.32,u:20,v:9}),s.sis(0,7,-27,58,13,12,{c:"#e6e9f5",e1:.7,e2:.4,u:16,v:7})},5,!0),e.L=[e.araba,e.sabun,e.ordek,e.yastik,e.terlik,e.ayi,e.sepet,e.yorgan];for(let s of e.L)t.add(s.ag);let n=new xn;n.kutu(0,0,0,1,.05,.68,{c:"#dfe4f4",b:.02,g:.8});for(let[s,r,a]of[[-.32,-.14,"#38e0c0"],[0,.1,"#ffffff"],[.31,-.12,"#38e0c0"],[-.28,.18,"#ffffff"],[.27,.18,"#38e0c0"]])n.donel(s,.05,r,[[0,0],[.075,0],[.095,.17],[.08,.17],[.07,.04],[0,.04]],{c:a,seg:10,g:.6});e.tepsi=new ce(n.bitir(),Qn()),e.tepsi.castShadow=!0,e.dustu=[],e.kop=new Map}bas(){for(let t of this.L)t.bas()}bit(){for(let t of this.L)t.bit()}dusur(t,e,n){this.dustu.push({x:t,z:e,tur:n,t:0,r:Math.random()*6,vx:(Math.random()-.5)*50,vz:(Math.random()-.5)*50}),this.dustu.length>6&&this.dustu.shift()}kare(t,e,n,s){let r=[this.yastik,this.terlik,this.ayi];for(let a of t.shots||[]){let o=r[(a.kind|0)%3],l=a.r||0;o.koy(a.x,40+Math.sin(l*.5)*4,a.y,1.12,null,l*.9,l*.35,l*.5),s.golge.koy(a.x,1.4,a.y,34,26,0,"#0a0c20",.5)}this.dustu=this.dustu.filter(a=>(a.t+=n)<1.7);for(let a of this.dustu){let o=Math.min(1,a.t/.45),l=Math.abs(Math.cos(o*4.7))*(1-o)*26,c=a.t>1.35?Math.max(.01,1-(a.t-1.35)/.35):1;r[(a.tur|0)%3].koy(a.x+a.vx*o*.5,7*c+l,a.z+a.vz*o*.5,c,null,o<1?o*5:0,a.r,0)}for(let a of t.traps||[]){let o=a.arm>0?1-Math.min(1,a.arm*2):1,l=a.arm>0?.4+.6*o+Math.sin(o*3.1)*.35:1,c=a.arm>0?Math.sin(o*3.1)*18:0,h=a.id||0;if(a.kind==="araba")this.araba.koy(a.x,c,a.y,1.15*l,null,0,h*1.7+Math.sin(e*2+h)*.1,0);else if(a.kind==="ordek")this.ordek.koy(a.x,c,a.y,1.12*l,null,0,-.9+h*.9,Math.sin(e*3+h)*.05);else{this.sabun.koy(a.x,c+2,a.y,l,null,0,h*1.1+.4,0);for(let d=0;d<9;d++){let f=d*2.4+h,m=12+d*37%23,x=(Math.sin(e*2.2+d*1.7)*.15+1)*(3+d*5%4)*o;s.top.koy(a.x+Math.cos(f)*m,x*.6,a.y+Math.sin(f)*m*.85,x,"#dff4ff")}}let u=a.kind==="sabun"?42:26;s.golge.koy(a.x,1.3,a.y+2,u*1.9,u*1.6,0,a.kind==="sabun"?"#7fc8ff":"#0a0c20",a.kind==="sabun"?.42*o:.55),s.halka.koy(a.x,1.8,a.y,u*2,u*2,0,a.kind==="araba"?"#ff6a55":a.kind==="ordek"?"#ffd21f":"#ff9ccb",.75*o,[.88,0,10,e*.25])}}};var yn="#ffffff",Hu="#8f96b8",ks="#ffe07a",Do=Math.max;function Gu(i,t){let e=i.ef,n=t.k,s=t.x??(n?n.x:0),r=t.y??(n?n.y:0),a=i.dok,o=(c,h,u,d,f,m=20,x=.42)=>e.patla(c,5,h,u,{c:Hu,s:d,hiz:f,yuk:m,om:x,buyu:1,g:-10}),l=(c,h,u,d,f,m,x,g=6.5,p=.5,T=60)=>e.patla(c,h,u,d,{c:f,tur:"yildiz",hiz:m,yuk:x,s:g,om:p,g:T});if(!(i.rol==="doc"&&n&&n.gizli&&["dash","dodge","hide","trap","throw","awake","land"].includes(t.type)))switch(t.type){case"catch":e.yay(s,r,12,74,.42,yn,.9),l(s,34,r,9,[yn,ks],130,70),i.sars=Do(i.sars,.12);break;case"hit":e.yay(s,r,8,58,.32,yn,.9),l(s,52,r,8,[ks,yn],150,60,7,.45),i.es.dusur(s,r,t.kind);break;case"land":i.es.dusur(s,r,t.kind),o(s,r,5,5,50,14,.35);break;case"slip":o(s,r,12,9,120,30,.5),e.yay(s,r,10,70,.4,"#ffd3a0",.8);break;case"duck":e.yay(s,r,8,90,.5,"#ffd21f",.9),e.yay(s,r,4,54,.35,yn,.7),l(s,14,r,8,["#ffd21f",yn],140,80,6);break;case"sabun":e.patla(a?a.x:s,8,a?a.y:r,14,{c:["#e8f7ff","#bfe6ff"],s:6,hiz:80,yuk:60,om:.8,g:40});break;case"prank":if(t.s){i.halka2=i.halka,i.halka=t.s;let c=Zi[t.s.id]||"#ffb81a";e.yay(t.s.x,t.s.y,16,t.s.two?150:104,.6,c,1),l(t.s.x,26,t.s.y,t.s.two?14:9,[c,"#fff1cf"],150,110,7,.65,150)}break;case"fix":t.s&&(e.yay(t.s.x,t.s.y,70,12,.4,"#9fd8ff",.8,.8),o(t.s.x,t.s.y,6,6,60));break;case"clean":o(s,r,6,6,60,24);break;case"calm":e.yay(s,r,14,60,.5,"#ffe3a8",.8),l(s,40,r,7,[ks,"#cfeaff"],70,90,5.5,.7,40);break;case"dash":case"dodge":o(s,r,7,8,70);break;case"lunge":a&&o(a.x,a.y,8,9,90,18,.45);break;case"miss":a&&(o(a.x,a.y,12,9,110,26,.5),e.yay(a.x,a.y,14,70,.35,yn,.6));break;case"escape":case"cut":n&&(e.yay(s,r,10,80,.4,ks,.9),l(s,40,r,8,[ks,yn],130,80,6));break;case"rage":i.sars=Do(i.sars,.5),a&&(e.yay(a.x,a.y,24,190,.45,"#ff6a50",.9,.9),e.patla(a.x,8,a.y,12,{c:Hu,s:8,hiz:170,yuk:20,buyu:1,g:-10,om:.45}));break;case"scare":e.yay(s,r,10,60+14*Math.min(4,t.n||1),.4,"#ff8a70",.8),t.n>1&&l(s,40,r,5+2*t.n,["#ffb09c",yn],120,70,5.5);break;case"decoy":if(n){let c=Te[n.i];e.patla(c.x+31,36,c.y+46,9,{c:yn,s:7,hiz:70,yuk:60,buyu:1,g:10,om:.7}),o(n.x,n.y,7,9,60,30)}break;case"hide":o(s,r,7,7,60,30);break;case"spit":e.patla(s,46,r,5,{c:["#38e0c0",yn],s:4,hiz:90,yuk:60,g:260,om:.5});break;case"swallow":e.yay(s,r,10,52,.4,"#38e0c0",.8);break;case"dark":t.z&&(l(Ee.x,Ee.y,Ee.z,10,["#fff3cf",ks],130,90,4.5,.55,260),i.simsek=Do(i.simsek,.6));break;case"light":e.yay(Ee.x,Ee.z+40,20,220,.7,"#ffd08a",.5,.9),i.simsek=Do(i.simsek,.35);break;case"chain":if(t.s){let c=Zi[t.s.id]||"#ffb81a",h=(i.halka===t.s?i.halka2:i.halka)||t.s,u=Math.min(4,t.n||2);for(let d=0;d<=9;d++){let f=d/9;e.at({x:h.x+(t.s.x-h.x)*f,y:26+Math.sin(f*Math.PI)*70,z:h.y+(t.s.y-h.y)*f,vy:10,g:0,k:1,s:5+2*f,om:.3+.55*f,c:d%2?c:"#fff1cf",tur:"yildiz"})}e.yay(t.s.x,t.s.y,20,90+26*u,.65,c,1,.82),l(t.s.x,30,t.s.y,6+3*u,[c,"#fff1cf"],170,130,7.5,.7,150)}break;case"unchain":i.halka&&(e.yay(i.halka.x,i.halka.y,90,14,.45,"#9fd8ff",.9,.8),o(i.halka.x,i.halka.y,10,8,110));break;case"near":o(s,r,9,7,120,16,.36),e.yay(s,r,16,54,.3,yn,.7,.86);break;case"thunder":t.n||(i.simsek=1);break;case"trap":o(s,r,5,6,40,20,.35);break}}var Qt=new O,E1=new O,Gg=new Ct("#ff3a26"),Wg=new Ct("#8e90a2"),Xg=new Ct("#c99a86"),{sin:_e,cos:Ds,hypot:qg,max:ei,min:Us,PI:vn}=Math,ti={ust:48,alt:0,sol:0,sag:0},jt=null,Ji=null,H=null,Mi=1,Un=1,Yu=1,ni=3,cl=!1,ll=0,Le={t:0,n:0,isin:2,ilk:0,ilkKalite:3,bitti:!1},Zu=[{dpr:1,golge:512},{dpr:1.35,golge:768},{dpr:1.75,golge:1024},{dpr:2,golge:1024}],Wu=[37,71,103,139,173,211],hl=53*vn/180,ul=24,Tr={};function Yg(){jt=new yo({canvas:Ji,antialias:!0,powerPreference:"high-performance",stencil:!1}),jt.shadowMap.enabled=!0,jt.shadowMap.type=va,jt.info.autoReset=!1;let i=new Di,t=new Ne(ul,2,150,4200);H={s:i,kam:t,bx:640,bz:400,gen:990,hazir:!1,kar:[],can:[],sars:0,karan:0,simsek:0,kiz:0,t:0,dok:null};let e=H.ay=new lr("#fff",1),n=we.uAyYon.value;e.position.set(640+n.x*900,n.y*900,400+n.z*900),e.target.position.set(640,0,400),e.castShadow=!0;{let r=new Ft().lookAt(e.position,e.target.position,Qt.set(0,1,0)).setPosition(e.position).invert(),a=new We;for(let o of[14,1266])for(let l of[-20,104])for(let c of[88,710])a.expandByPoint(Qt.set(o,l,c).applyMatrix4(r));Object.assign(e.shadow.camera,{left:a.min.x,right:a.max.x,bottom:a.min.y,top:a.max.y,near:-a.max.z-10,far:-a.min.z+10})}e.shadow.bias=-.0012,e.shadow.normalBias=1.6,e.shadow.mapSize.set(1024,1024),i.add(e,e.target);let s=H.isik=new Mo(jt);H.lamba=s.ekle("lamba",Ee.x+4,Ee.z+26,330,"#ffb566",.8),H.gece=wo.map(([r,a],o)=>s.ekle("gece"+o,r,a+22,190,"#86aefc",.3)),H.kapi=s.ekle("kapi",1240,415,170,"#ffc078",.55),H.servis=new ce(Eu(),Qn()),H.servis.castShadow=H.servis.receiveShadow=!0,H.servis.frustumCulled=!1,i.add(H.servis),H.servis.material.uniforms.uEsya.value=0;{let r=H.servis.geometry,a=r.userData;H.servis.onBeforeShadow=()=>r.setDrawRange(a.ince,a.kaba),H.servis.onAfterShadow=()=>r.setDrawRange(0,a.ince)}H.saat=[[11.5,1.5],[7.5,2.4]].map(([r,a])=>{let o=new xn;o.kutu(0,-1.5,0,a,r,1,{c:"#3a3148",b:.3});let l=new ce(o.bitir(),H.servis.material);return l.position.set(Mr.x,Mr.y,112),i.add(l),l}),H.yar=Ru(i,s),s.kur(),we.tIsik.value=s.hedef.texture,we.tDip.value=bu(Au,To),H.huz=new bo(i),H.ef=new Lo(i),H.es=new ko(i),H.yuz=Uu(1),Uo(ni)}function fl(i){if(!H.kar[i]){let t=H.kar[i]=new Ao(i,H.yuz);H.can[i]=new Co(t,i),t.grup.visible=!1,H.s.add(t.grup),i===5&&(H.es.tepsi.visible=!1,H.es.tepsi.scale.setScalar(37),H.s.add(H.es.tepsi))}return H.kar[i]}function Uo(i){if(ni=se(i,0,3),!jt)return;let t=H.ay.shadow,e=Zu[ni].golge;t.mapSize.x!==e&&(t.mapSize.set(e,e),t.map&&(t.map.dispose(),t.map=null)),Ku()}function Ku(){jt&&(jt.setPixelRatio(Us(Yu,Zu[ni].dpr)),jt.setSize(Mi,Un,!1),H.kam.aspect=Mi/Un,H.kam.updateProjectionMatrix(),we.uEkr.value.set(jt.domElement.width,jt.domElement.height))}function Zg(i){if(Tr.kilit||Le.bitti||!(i>0)||i>.5||(Le.t+=i,Le.n++,Le.t<2||Le.n<8))return;let t=Le.t/Le.n;if(Le.t=Le.n=0,Le.isin>0){Le.isin--;return}if(Le.ilk&&ni===0&&t>Le.ilk*.9&&t<.036){Le.bitti=!0,Uo(Le.ilkKalite);return}t>.0225&&ni>0&&(Le.ilk||(Le.ilk=t,Le.ilkKalite=ni),Uo(ni-1))}function Kg(i,t,e){let n=t.mod==="vitrin",s=Mi/Un,r=n?hl-.1:hl,a=n?se(560*s*_e(r),340,1040):Us(1060,760*_e(hl)*s),o=640,l=400,c=t.izle||(n?i.doc&&!i.doc.gizli?i.doc:null:i.doc);if(n){let p=H.t*.07;o=640+_e(p)*250,l=400+_e(p*1.7)*60,t.izle?(o=c.x,l=c.y):c&&(o=Ke(o,c.x,.5),l=Ke(l,c.y,.4))}else c&&(o=c.x,l=c.y);H.gen=H.mod===t.mod?Be(H.gen,t.gen||a,3,e):t.gen||a;let h=H.gen/2,u=H.gen/(2*Math.tan(ul*vn/360)*s),d=Un/(2*Math.tan(ul*vn/360)),f=p=>{let T=(p-Un/2)/d;return T*u/(_e(r)+T*Ds(r))};if(n){if(!t.izle){let p=Us(h,600)*.8;o=se(o,30+p,1250-p),l=se(l,260,560)}}else{let p=24+h,T=1256-h,S=52-f(ti.ust),M=708-f(Un-ti.alt);if(l+=f(Un/2-(ti.ust-ti.alt)/2),o=640+(o-640)*.95,o=p<T?se(o,p,T):640,l=S<M?se(l,S,M):S+(M-S)*.35,c){let y=(u-(c.y-l)*Ds(r))/d,E=Mi/2+(c.x-o)/y,A=se((c.y-390)/110);o+=(ei(0,E-(Mi-ti.sag-34))*(ti.sag>0)-ei(0,ti.sol+34-E)*(ti.sol>0))*y*A}}if(H.mod!==t.mod)H.bx=o,H.bz=l,H.mod=t.mod;else{let p=t.sade?9:4.6;H.bx=Be(H.bx,o,p,e),H.bz=Be(H.bz,l,p,e)}let m=t.sade?0:ei(t.sars||0,H.sars),x=m?_e(H.t*71)*m*9:0,g=m?_e(H.t*57+1)*m*7:0;H.sars=ei(0,H.sars-e*1.8),H.kam.position.set(H.bx+x,u*_e(r),H.bz+g+u*Ds(r)),H.kam.lookAt(H.bx+x,0,H.bz+g),H.kam.updateMatrixWorld()}function Jg(i,t){H.karan=Be(H.karan,se(+i.dark||0),14,t),H.safak=Be(H.safak||0,i.perde===3?1:0,.45,t),we.uSafak.value=H.safak;let e=H.karan,n=1-e;H.simsek=ei(0,H.simsek-t*2.4);let s=ei(H.simsek,i.flash>0?i.flash*.8:0)**2;H.kiz=Be(H.kiz,i.doc&&i.doc.rage>0?1:0,5,t),we.uGok.value.set("#8b95c4").lerp(Wg,e*.55).lerp(Xg,H.safak*.35).multiplyScalar(Ke(.84,.14,e)+s*1.6),we.uYer.value.set("#554e62").multiplyScalar(Ke(.95,.16,e)+s*.8),we.uAy.value.set("#cfd8f6").multiplyScalar(Ke(.86,.1,e)+s*1.5),we.uKar.value=e,we.uVin.value=Ke(.34,.66,e),we.uFener.value.set("#ffe3b0").lerp(Gg,H.kiz*.85),H.lamba.guc=.85*n,H.kapi.guc=.55,H.servis.material.uniforms.uIsima.value=1-e*.96;for(let r of H.gece)r.guc=.2*(1-e*.85)}var Xu=(i,t)=>{i.kemikYer(Xt.bas,Qt);for(let e=0;e<3;e++){let n=t*5+e*2.094;H.ef.yildiz.koy(Qt.x+Ds(n)*25,Qt.y+49+_e(n*2)*3,Qt.z+_e(n)*15,6.5,"#ffe07a",-.6,0,n)}},qu=(i,t,e,n,s)=>{if(!(!t||!(e>0)))for(i.toz=(i.toz||0)+e*t;i.toz>1;)i.toz--,H.ef.at({x:n+(Math.random()-.5)*18,y:4,z:s+(Math.random()-.5)*12,vx:-i.vx*.15,vz:-i.vz*.15,vy:18,g:-10,s:5.4,om:.42,c:"#7d84a6",buyu:1})};function $g(i,t,e){let n=H.t,s=H.ef,r=new Set,a=[];for(let l of i.kids||[]){let c=l.i;if(fl(c),l.gizli&&t.role==="doc"){H.can[c].x=null,H.can[c].sol=0;continue}r.add(c);let h=H.can[c],u=H.kar[c].grup,d=h.kar.malz.uniforms;h.cocuk(l,i,n,e,t.role==="doc"),u.visible=!0,u.updateMatrixWorld(!0);let f=u.position.x,m=u.position.z;if(h.sol=Us(1,(h.sol??1)+e*7),d.uSol.value=h.sol,d.uKimlikR.value.set(Wu[c]/255,0,0),h.yatak>.35){let g=Te[c],p=$n(.35,.95,h.yatak),T=_e(n*1.9+c)*.5+.5;if(H.es.yorgan.koy(g.x+g.w/2,29+T*1.6,g.y+63,[p,p*(1+T*.1),p],Ps[c]),h.yatak>.9&&l.calm>.8){Qt.set(.03,.2,.6).applyMatrix4(h.kar.kemik[Xt.bas].matrixWorld);let S=(n*.42+c*.3)%1,M=S<.9?1+4.6*$n(0,.9,S):5.6*(1-(S-.9)*10);M>.4&&s.top.koy(Qt.x+M*.7,Qt.y+M*.7,Qt.z+M*.2,M,"#cfeaff")}}let x=h.sure("sep",l.hid>0,e);if(l.hid>0){let g=$n(0,.22,x),p=1+.25*_e(Us(1,x*3)*vn);H.es.sepet.koy(l.x,0,l.y,[1.28*g*p,1.22*g/p,1.28*g*p],null,0,c,_e(n*7)*.02*(_e(n*1.1)>.6?1:0)),s.golge.koy(l.x,1.5,l.y+3,74,58,0,"#0a0c20",.7)}else if(h.yerde){let g=1-Us(.5,ei(0,h.yuk)*.55);s.golge.koy(f,1.5,m+2,62*g,48*g,0,"#080a1c",.78*g),a.push({x:f,y:m,r:13})}else h.yatak<.3&&s.golge.koy(f,1.5,m+2,48,36,0,"#080a1c",.5);if(h.agliyor&&e>0){h.kemikYer(Xt.bas,Qt),h.dam=(h.dam||0)+e*(t.sade?10:26);let g=Ds(h.yon),p=_e(h.yon);for(;h.dam>1;){h.dam--;for(let T of[-1,1]){let S=70+Math.random()*26;s.at({x:Qt.x+g*T*13+p*16,y:Qt.y+22,z:Qt.z-p*T*13+g*16,vx:g*T*S+p*22,vy:92+Math.random()*20,vz:-p*T*S+g*22,g:330,k:.2,om:.62,s:3.6+Math.random()*1.6,c:"#7fd0ff"})}}}(l.stun>0&&!l.held&&!(l.calm>0)||l.slipT>0)&&Xu(h,n),l.tired>0&&!(l.dashT>0)&&e>0&&Math.random()<e*7&&(h.kemikYer(Xt.bas,Qt),s.at({x:Qt.x+(Math.random()-.5)*30,y:Qt.y+34,z:Qt.z,vx:(Math.random()-.5)*60,vy:40,g:200,om:.5,s:3,c:"#a9dcff",k:1})),!(l.hid>0)&&!(l.calm>0)&&qu(h,l.dashT>0||l.dodgeT>0?34:l.hizT>0?20:h.hiz>170?7:0,e,f,m)}let o=i.doc&&!i.doc.gizli?i.doc:null;if(H.dok=o,o){fl(5),r.add(5);let l=H.can[5],c=H.kar[5].grup,h=Ds(l.yon),u=_e(l.yon);l.doktor(o,i,n,e),c.visible=!0,c.updateMatrixWorld(!0);let d=c.position.x,f=c.position.z;s.golge.koy(d,1.5,f+2,74,56,0,"#080a1c",.8),H.es.tepsi.visible=!!o.tray,o.tray&&(Qt.set(.13,-.36,.2).applyMatrix4(H.kar[5].kemik[Xt.onL].matrixWorld),H.es.tepsi.position.copy(Qt),H.es.tepsi.rotation.set(0,l.yon,_e(n*9)*.04)),l.kar.malz.uniforms.uKimlikR.value.set(Wu[5]/255,0,0);let m=!(o.slipT>0||o.stun>0);H.fyon=H.fyon??l.yon;let x=(l.yon-H.fyon)%(2*vn);x>vn&&(x-=2*vn),x<-vn&&(x+=2*vn),H.fyon+=x*(1-Math.exp(-(m?22:4)*e));let g=vn/2-H.fyon-(m?0:_e(n*9)*.5),p=(1-.05*_e(n*23)*_e(n*7))*(H.karan>.3&&_e(n*3.1)>.985?.5:1);H.isik.fenerKur(d,f,g,Cs.r,Cs.aci,Cs.yakin,(Ke(.85,2.3,H.karan)+H.kiz*.45)*p,Ke(.1,.24,H.karan),a),Qt.set(...Lu).applyMatrix4(H.kar[5].kemik[Xt.onR].matrixWorld);let T=o.pick||o.ch;T||s.hale.koy(Qt.x,Qt.y,Qt.z,30+14*H.karan,30+14*H.karan,0,H.kiz>.5?"#ff5a3a":"#ffe9bd",.85),H.huz.kur(Qt,d,f,g,Cs.aci,Cs.r*.92,T?0:(Ke(.16,.4,H.karan)+H.kiz*.1)*p,we.uFener.value);let S=o.rage>0?1:se(((o.nerve||0)-60)/40)*.75;if(S>0&&e>0)for(l.buh=(l.buh||0)+e*(o.rage>0?7:1.5+5*S);l.buh>1;){l.buh--,l.kemikYer(Xt.bas,Qt);let M=Math.random()<.5?-1:1;s.at({x:Qt.x+h*M*18,y:Qt.y+16,z:Qt.z-u*M*18,vx:h*M*105*S,vz:-u*M*105*S,vy:34,g:-30,k:3,s:2.6+2*S,om:.42,c:"#f4f0ff",buyu:1})}(o.stun>0||o.slipT>0)&&Xu(l,n),qu(l,o.lungeT>0?40:l.savrul>.5?22:o.rage>0?16:o.tea>0?10:0,e,d,f)}else H.isik.renk[0].set(0,0,0,0),H.huz.ag.visible=!1,H.es.tepsi.visible=!1;for(let l=0;l<6;l++)H.kar[l]&&!r.has(l)&&(H.kar[l].grup.visible=!1,H.can[l].x=null)}function Qg(i,t){if(t.mod==="vitrin"||!t.role)return;let e=t.role==="doc"?i.doc:(i.kids||[])[i.mi||0],n=H.t;if(!e)return;let s=e.calm>0||e.held||e.pick||e.rage>0,r=(a,o,l,c)=>{let h=1-$n(60,260,qg(e.x-a.x,e.y-a.y));H.ef.halka.koy(a.x,1.7,a.y,o*2,o*1.7,0,l,(s?.12:.3+.55*h)*c*(.88+.12*_e(n*4)),[.86,0,12,n*.12])};for(let a of i.spots||[])if(t.role==="doc"){if(a.on){let o=i.zincir&&i.zincir.n>1&&i.zincir.son===a;r(a,o?33+3*_e(n*7):29,o?"#fff3cf":"#ffd9a0",o?1.6:1)}}else!a.on&&!(a.cd>0)&&r(a,26,Zi[a.id]||"#ffc56b",.9)}function jg(i){let t=8*se(i.t/(i.cfg&&i.cfg.dur||100))||0;H.saat[0].rotation.z=-(t%1)*2*vn,H.saat[1].rotation.z=-t/12*2*vn;let e=H.ef,n=1-H.karan,s=H.yar.L;if(n>.1){e.hale.koy(Ee.x,Ee.y-2,Ee.z,96,96,0,"#ffb45a",.55*n);for(let[r,a]of wo)e.hale.koy(r,27,a+4,46,46,0,"#7fa8ff",.5*n)}for(let[r]of To)e.hale.koy(r,66,114,120,90,0,H.safak>.5?"#ff9a58":"#5f83e8",(.2+.16*H.safak)*(1-H.karan*.4)*Math.abs(H.safak*2-1)**.5);for(let[r,a,o,l,c]of[["zil",354,64,122,90],["tv",770,42,540,150],["kale",630,40,660,190],["duvar",902,60,116,180],["telefon",617,42,226,80],["kasik",1050,50,604,170]])s[r]&&s[r].ac>.02&&e.hale.koy(a,o,l,c,c,0,Zi[r],.34*s[r].ac*(r==="telefon"?s[r].l.guc:1))}window.Sahne={baslat(i){if(jt&&Ji===i)return!0;jt&&(jt.dispose(),jt=null,H=null);try{return Ji=i,Ji._mn||(Ji._mn=1,Ji.addEventListener("webglcontextlost",t=>{t.preventDefault(),cl=!0}),Ji.addEventListener("webglcontextrestored",()=>{cl=!1})),Yg(),!0}catch(t){return console.warn("Sahne a\xE7\u0131lamad\u0131:",t&&t.message),jt=null,H=null,!1}},boyut(i,t,e,n){Mi=ei(1,i),Un=ei(1,t),Yu=e||1,n&&(ti={ust:48,alt:0,sol:0,sag:0,...n}),Ku()},kare(i,t={}){if(!jt||cl||!i)return;let e=performance.now(),n=se(t.dt||0,0,.1);if(H.t=t.clock!=null?t.clock:H.t+n,we.uZaman.value=H.t%1e3,Jg(i,n),H.ef.sade=!!t.sade,H.ef.kare(n),H.es.bas(),H.es.kare(i,H.t,n,H.ef),H.yar.kare(i,H.t,n,H.karan),H.rol=t.role,jg(i),$g(i,t,n),Qg(i,t),H.ef.bit(),H.es.bit(),Kg(i,t,n),Tr.kimlik)for(let s of[H.ef.hale.ag,H.ef.golge.ag,H.huz.ag])s.visible=!1;jt.info.reset(),H.isik.ciz(jt),jt.setClearColor(Tr.kimlik?"#000000":"#0d1024",1),jt.render(H.s,H.kam),ll=Ke(ll,performance.now()-e,.1),Zg(n)},ekran(i,t,e=0){if(!H)return{x:0,y:0,icinde:!1};Qt.set(i,e,t).project(H.kam);let n=(Qt.x*.5+.5)*Mi,s=(-Qt.y*.5+.5)*Un;return{x:n,y:s,icinde:Qt.z<1&&n>=0&&n<=Mi&&s>=0&&s<=Un}},olay(i){H&&i&&Gu(H,i)},isitma(){if(!jt||H.hazir||H.isiniyor)return;H.isiniyor=!0;let i=[0,5,1,2,3,4],t=()=>{if(!jt)return;if(i.length){fl(i.shift()),setTimeout(t,16);return}let e=[];H.s.traverse(n=>{n!==H.s&&(e.push([n,n.visible,n.count,n.frustumCulled]),n.visible=!0,n.frustumCulled=!1,n.isInstancedMesh&&(n.count=1))});try{H.isik.ciz(jt),jt.setScissorTest(!0),jt.setScissor(0,0,1,1),jt.render(H.s,H.kam),jt.setScissorTest(!1)}catch{}for(let[n,s,r,a]of e)n.visible=s,n.frustumCulled=a,r!=null&&(n.count=r);H.hazir=!0};setTimeout(t,0)},bilgi(){return{cagri:jt?jt.info.render.calls:0,ucgen:jt?jt.info.render.triangles:0,ms:ll,kalite:ni,hazir:!!(H&&H.hazir)}},_ic:{get D(){return H},get R(){return jt},TEST:Tr,kaliteAyar:Uo,ORT:we,kimlik(i){Tr.kimlik=i,we.uKimlik.value=i?1:0}}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
