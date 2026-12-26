// Gölgelendiriciler. Bütün sahne iki malzemeyle çizilir: servis ve karakter.
// Gerçek zamanlı nokta ışığı yok; renkli ışıklar "ışık alanı" dokusundan okunur (isik.js).
import * as T from 'three';
import { HAR } from './ayar.js';

export const ORT = { // paylaşılan uniform'lar: bir kez güncellenir
  tIsik: { value: null }, tDip: { value: null }, uHar: { value: new T.Vector4(HAR.x, HAR.z, 1 / HAR.w, 1 / HAR.h) },
  uGok: { value: new T.Color() }, uYer: { value: new T.Color() }, uAy: { value: new T.Color() }, uAyYon: { value: new T.Vector3(-.5, 1, -.42).normalize() },
  uFener: { value: new T.Color('#ffe7bd') }, uKar: { value: 0 }, uEkr: { value: new T.Vector2(1, 1) }, uVin: { value: .5 }, uZaman: { value: 0 }, uKimlik: { value: 0 }, uSafak: { value: 0 },
};
const BAS = /* glsl */`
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
  vec3 t = max(c - .62, 0.); c = min(c, .62) + t / (1. + t * 2.1);            // yumuşak omuz: beyaz patlamaz
  return c;
}`;
const TEPE = /* glsl */`
#include <common>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
varying vec3 vN, vW;
`;
const TEPE2 = /* glsl */`
  #include <skinbase_vertex>
  #include <beginnormal_vertex>
  #include <skinnormal_vertex>
  #include <defaultnormal_vertex>
  #include <begin_vertex>
`;
const TEPE3 = /* glsl */`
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
`;
const yap = (ek, v, f, o = {}) => new T.ShaderMaterial({ uniforms: { ...T.UniformsUtils.clone(T.UniformsLib.lights), ...ORT, ...ek }, vertexShader: v, fragmentShader: f, lights: true, ...o });

// --- servis ve eşya ---
const SV = TEPE + /* glsl */`
attribute vec4 renk; varying vec3 vR; varying vec2 vM;
#ifdef KIP_RENK
  attribute vec3 kipRenk;
#endif
void main(){
  vR = renk.rgb * renk.rgb; float q = floor(renk.a * 255. + .5); vM = vec2(mod(q, 16.) / 15., floor(q / 16.) / 15. * 4.);
  #ifdef KIP_RENK
    vR *= kipRenk;
  #endif
` + TEPE2 + TEPE3 + '}';
const SF = BAS + /* glsl */`
varying vec3 vR; varying vec2 vM; uniform float uIsima, uEsya; uniform vec3 uVurgu;
void main(){
  vec3 N = normalize(vN), V = normalize(cameraPosition - vW), c = vR;
  float g = getShadowMask();
  float nl = saturate(dot(N, uAyYon)), dip, ys = saturate(vW.y / 34.);
  vec2 dg = texture2D(tDip, (vW.xz + vec2(-.5, 1.) * vW.y * .8 - uHar.xy) * uHar.zw).rg; dip = texture2D(tDip, (vW.xz - uHar.xy) * uHar.zw).r; float ao = mix(dip, 1., ys);
  vec4 L = isikAl(vW.xz + N.xz * 13.);                                         // yan yüzler önündeki ışığı alır
  float yuk = mix(1., .62, saturate((vW.y - 8.) / 90.)) * (.62 + .38 * saturate(N.y + .35 + length(N.xz) * .5));
  vec3 isik = mix(uYer, uGok, N.y * .5 + .5) * ao + uAy * nl * g * mix(.75, 1., ao);
  isik += mix(uAy * vec3(.72, .90, 1.22) * .42, vec3(1.25, .62, .34), uSafak) * dg.y * saturate(N.y * 1.4 - .2); // pencereden düşen ay, son perdede şafak
  isik += L.rgb * yuk + uFener * L.a * yuk;
  vec3 r = c * isik;
  vec3 H = normalize(uAyYon + V); float s = pow(saturate(dot(N, H)), mix(12., 90., vM.x)) * vM.x;
  s *= mix(1., .22, step(.98, N.y) * step(vW.y, 3.));                           // zemin parlayıp ton bozmasın
  r += s * (uAy * .55 * g + L.rgb * .3 + uFener * L.a * .3);
  if (N.y > .98 && vW.y < 2.5 && vM.x > .1) { vec4 Y = isikAl(vW.xz + vec2(0., -26.)); r += vM.x * (Y.rgb * .16 + uFener * Y.a * .10) * smoothstep(.0, .5, max(Y.a, max(Y.r, Y.b))); } // cilalı zeminde ışığın yansısı
  float f = pow(1. - saturate(dot(N, V)), 4.); r += f * uGok * .22 * (.3 + vM.x) * ao;
  float cam = step(vW.z, 114.) * step(40., vW.y); vec3 ci = mix(c, vec3(1., .56, .30), uSafak * cam * step(.9, vM.y));
  r += ci * vM.y * max(uIsima, cam * .55) + uVurgu * (.25 + f); // elektrik gidince pencereler yanık kalır
  if (uKimlik > .5) { gl_FragColor = vec4(0., uEsya, 0., 1.); return; }
  gl_FragColor = vec4(bitir(r), 1.);
  #include <colorspace_fragment>
}`;
export const servisMalz = (o = {}) => yap({ uEsya: { value: 1 }, uIsima: { value: 1 }, uVurgu: { value: new T.Color(0, 0, 0) } }, SV, SF, o);

// --- karakter: tek ağ, bölge renkleri uzaklık alanından (kenar her boyda keskin) ---
const KV = TEPE + /* glsl */`
attribute vec4 bolge; attribute vec2 yuz; varying vec4 vB; varying vec2 vY; varying float vYuk;
void main(){ vB = bolge * .25; vY = yuz * 2.; vYuk = position.y;
` + TEPE2 + TEPE3 + '}';
const KF = BAS + /* glsl */`
varying vec4 vB; varying vec2 vY; varying float vYuk;
uniform vec3 uA, uB, uC, uD, uE, uKimlikR; uniform sampler2D tYuz; uniform vec4 uGoz, uAgiz, uBakis; uniform float uAl, uKizar, uTuy, uParla, uTaban, uSol;
float bol(float d){ float w = fwidth(d) * .75 + 1e-5; return smoothstep(-w, w, d); }
vec4 parca(vec2 p, vec2 mer, vec2 boy, vec4 h){ vec2 q = (p - mer) / boy + .5; vec2 k = step(vec2(0.), q) * step(q, vec2(1.)); vec4 t = texture2D(tYuz, h.xy + clamp(q, .004, .996) * h.zw); return t * k.x * k.y; }
void main(){
  vec3 N = normalize(vN), V = normalize(cameraPosition - vW), c = uA;
  c = mix(c, uB, bol(vB.x)); c = mix(c, uE, bol(vB.w)); c = mix(c, uC, bol(vB.y)); float ten = bol(vB.z); c = mix(c, uD, ten); c = mix(c, vec3(.90, .075, .045), uKizar * uKizar * ten * .90); float parlak = 0., gozM = 0.;
  if (vY.x > -1.5) { // yüz: göz ve ağız ayrı hücre, bakış kaydırır
    vec2 p = vY;
    vec2 yk = vec2(abs(p.x) - .60, p.y + .26); c = mix(c, c * vec3(1.06, .52, .50) + vec3(.10, 0., .02), uAl * exp(-dot(yk, yk) * 26.) * .85);
    
    vec4 z = parca(p, vec2(0., .06) + uBakis.xy, vec2(1.80, .90), uGoz); vec3 zr = z.rgb / max(z.a, .001); c = mix(c, zr * zr, z.a); parlak += z.a * .5; gozM = z.a * step(p.y - uBakis.y, .29); gozM *= smoothstep(.052, .074, length(vec2(abs(p.x - uBakis.x) - .39, (p.y - .05 - uBakis.y) * .85))); // karanlıkta parlayan göz: ortada bebek kalır, sevimli durur

    vec4 a = parca(p, vec2(0., -.46) + uBakis.xy * .8, vec2(.90, .90), uAgiz); zr = a.rgb / max(a.a, .001); c = mix(c, zr * zr, a.a);
  }
  float g = getShadowMask(), nl = dot(N, uAyYon), sar = saturate((nl + .42) / 1.42); sar *= mix(1., g, saturate(nl * 3. + .4));
  vec4 L = isikAl(vW.xz + N.xz * 12.); float kapan = smoothstep(-.1, .55, vYuk) * .28 + .72;
  float on = saturate(dot(N, normalize(vec3(.18, .55, .82))));                // karşıdan dolgu: yüz hep okunur
  vec3 ort = mix(uYer, uGok, N.y * .5 + .5);
  vec3 isik = ort * 1.25 * kapan + uAy * sar * 1.0 + (uGok * .75 + .10) * on;
  float ob = max(max(L.r, L.g), L.b); isik += mix(vec3(ob), L.rgb, .45) * .30 + uFener * min(L.a, 1.5) * (.35 + .65 * on) * .85;
  isik = max(isik * uParla, vec3(.24, .25, .32) * (uTaban > 1.5 ? uTaban : mix(1., .80, uKar)));                                       // karanlıkta bile seçilir
  float dolu = saturate(1. - max(isik.r, max(isik.g, isik.b)) * .7);
  vec3 r = c * isik; r = mix(r, r * (c * 1.25 + .25), dolu * .55);             // gölge griye değil kendi doygununa düşer
  float fr = 1. - saturate(dot(N, V)), ay = saturate(dot(N, normalize(vec3(-.35, .55, -.75))) * .8 + .35);
  r += pow(fr, 2.6) * ay * (vec3(.50, .62, 1.) * (.42 + uKar * .50)) + pow(fr, 1.6) * c * uTuy * .22 * (ort + uAy * .3);
  vec3 H = normalize(uAyYon + V); r += pow(saturate(dot(N, H)), 36.) * mix(.10, .20, ten) * uAy * g + pow(saturate(dot(N, normalize(vec3(-.2, .7, .7) + V))), 60.) * (parlak * .5 + .06);
  r += L.rgb * pow(fr, 2.) * .35;
  r = mix(r, r * vec3(1.06, .74, .72) + vec3(.08, 0., 0.), uKizar * (1. - ten) * .30);
  if (uTaban < 1.5) r = mix(r, vec3(.78, .96, 1.) * 1.2, gozM * uKar * (1. - saturate(L.a * 2.5 - .2))); // karanlıkta gözler parlar
  r = mix(vec3(.012, .014, .028), r, uSol);                                    // karanlıktan belirme
  if (uKimlik > .5) { gl_FragColor = vec4(uKimlikR, 1.); return; }
  gl_FragColor = vec4(bitir(r), 1.);
  #include <colorspace_fragment>
}`;
export const karMalz = (renk, tYuz) => { const R = k => ({ value: new T.Color(k) }); return yap({
  uA: R(renk.A), uB: R(renk.B), uC: R(renk.C), uD: R(renk.D), uE: R(renk.E), uKimlikR: { value: new T.Vector3() }, tYuz: { value: tYuz },
  uGoz: { value: new T.Vector4() }, uAgiz: { value: new T.Vector4() }, uBakis: { value: new T.Vector4() }, uAl: { value: 1 }, uKizar: { value: 0 }, uTuy: { value: renk.tuy ?? 1 }, uParla: { value: renk.parla ?? 1 }, uTaban: { value: renk.taban ?? 1 }, uSol: { value: 1 },
}, KV, KF); };
