// Ortak sabitler. Dünya birimi = sim birimi: x sağa, z = sim y (ekranda aşağı), y yükseklik.
const N = window.NobetSim;
export const { WALLS, FURN, SPOTS, HOMES, PHONE, CAB, TEA, PUDDLE } = N;
export const FENER = N.FENER || { r: 340, aci: .6, yakin: 120 };  // doktorun gördüğü alan: çizilen ışık kuralla aynı
export const HAR = { x: 0, z: 40, w: 1280, h: 720 };        // ışık alanının kapladığı dikdörtgen
export const IC = { x0: 32, x1: 1248, z0: 108, z1: 692 };   // servisin içi
export const OLCEK = 41;                                     // karakter birimi -> sim birimi
export const DUVAR = 35, KUZEY = 96;                         // iç duvar ve kuzey duvarı yüksekliği
export const kis = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
export const kar = (a, b, t) => a + (b - a) * t;
export const yum = (a, b, v) => { const t = kis((v - a) / (b - a)); return t * t * (3 - 2 * t); };
export const izl = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));   // kare hızından bağımsız yumuşatma
export const aciFark = (a, b) => { let d = (b - a) % 6.28318530718; if (d > Math.PI) d -= 6.28318530718; if (d < -Math.PI) d += 6.28318530718; return d; };
export const mes = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
export const bed = i => FURN[i];                             // ilk altı eşya yataklar
