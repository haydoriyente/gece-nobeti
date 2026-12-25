import json
o=json.load(open('/home/claude/tmp-marka/simge/simge.json'))
grup=[('Doktorun çözümleri','melatonin nefes aile oyun sohbet cizelge resim ilac'),('Maç içi tuşlar','kos atil firlat agla cirpin tamam tuzak araba sabun ordek'),('Yaramazlık yerleri','zil duvar oyuncak sebil yatak tv kasik kale telefon cay'),('Göstergeler','saat kaos sinir fener'),('Arayüz','arti kapat geri ileri paylas arkadas ayar ses sessiz duraklat cikis tac kopyala bot doktor kalem cop anahtar soru yildiz diger cevir el')]
s='''// MANIGHT simge takımı. Hepsi aynı elden: 24'lük ızgara, dolu kütle, 2 birim kesik, 3 birim kol, yuvarlak uç.
// Yollar tek parça ve tek renktir (currentColor); küçükte de büyükte de aynı çizim kullanılır.
const Simge = (() => {
  const YOL = {
'''
n=0
for b,l in grup:
    s+=f'    // {b}\n'
    for a in l.split(): s+=f"    {a}: '{o[a]}',\n"; n+=1
assert n==len(o),(n,len(o),set(o)-set(' '.join(l for _,l in grup).split()))
s+='''  };
  // Çözüm renkleri: karttaki tuş ile doktorun üstündeki halka aynı rengi kullanır
  const COL = { oyun: '#ffc83d', sohbet: '#ff8fa8', nefes: '#6fd6ea', melatonin: '#b9a4ff', aile: '#ffa25f', cizelge: '#ffe082', resim: '#9bdc86' };
  const yol = ad => YOL[ad] || YOL.tamam; // tuvale çizmek için: new Path2D(Simge.yol(ad))
  const svg = ad => `<svg viewBox="0 0 24 24" fill="currentColor" fill-rule="evenodd" aria-hidden="true"><path d="${yol(ad)}"/></svg>`;

  // Karakter görselleri: 0 Roket, 1 Pamuk, 2 Zıpır, 3 Fırtına, 4 Bıcır, 5 Doktor
  const HAL = ['mutlu', 'saskin', 'uyku', 'kizgin'], kar = (av, hal) => `img/kar/${av >= 0 && av < 6 ? av : 0}-${HAL.includes(hal) ? hal : 'mutlu'}.webp`;
  // Görsel inmezse yerine geçen sade siluet: yalnız renk ve kulak
  const TEN = ['#ff8a24', '#ff9cc8', '#86e04a', '#25d3e6', '#ffd22e', '#f4f1ea'];
  const KULAK = ['M100 92L108 34L150 66zM220 92L212 34L170 66z', 'M118 76C92 4 134 -8 146 62zM202 76C228 4 186 -8 174 62z', 'M92 66a26 26 0 1052 0a26 26 0 10-52 0zM176 66a26 26 0 1052 0a26 26 0 10-52 0z', 'M128 58L142 22L160 50L178 18L192 58z', 'M104 84L112 46L144 62zM216 84L208 46L176 62z', 'M134 40a26 26 0 1052 0a26 26 0 10-52 0z'];
  function yedek(av, hal) {
    const c = TEN[av] || TEN[0], uyku = hal === 'uyku', goz = uyku ? '<path d="M126 136h20M174 136h20" stroke="#2a2036" stroke-width="6" stroke-linecap="round"/>' : '<circle cx="136" cy="134" r="8" fill="#2a2036"/><circle cx="184" cy="134" r="8" fill="#2a2036"/>';
    return 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320"><path fill="${av === 5 ? '#4a2c22' : c}" d="${KULAK[av] || KULAK[0]}"/><path fill="${c}" d="M${av === 5 ? '112 190L88 300H232L208 190z' : '118 186C104 224 104 262 108 288a12 12 0 0012 12h80a12 12 0 0012-12c4-26 4-64-10-102z'}"/><circle cx="160" cy="126" r="78" fill="${av === 5 ? '#4a2c22' : c}"/><ellipse cx="160" cy="138" rx="54" ry="46" fill="#f3cda8"/>${goz}</svg>`);
  }
  return { svg, yol, COL, kar, yedek, adlar: Object.keys(YOL) };
})();
window.Simge = Simge;
'''
open('/home/claude/gece-nobeti/public/js/simge.js','w').write(s); print(len(s))
