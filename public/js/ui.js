// Ekranlar: giriş, ana ekran, lobi, sonuç, sayfalar.
// Başka kişiden gelen her metin düğüm olarak eklenir; HTML olarak yalnız bu dosyadaki sabit çizimler basılır.
(() => {
'use strict';
if (window.NOBET?.gidiyor) return;
const $ = id => document.getElementById(id), kok = document.body;
const { NAMES, PERKS, NIGHTS, TRAPS } = NobetSim, IFADE = NobetNet.EMOTES;
const RENK = [['#ff8a4c', '#ffd08a'], ['#ff8fb4', '#ffd9e6'], ['#45b7e8', '#c8f0ff'], ['#7ccb5a', '#e2f7c4'], ['#a47be8', '#e6d6ff'], ['#4fd0c5', '#c9f3ee']];
const TUZAK = { araba: 'oyuncak araba', sabun: 'sabun', ordek: 'ördek' };
const UYKUSUZ = ['Uykum yok ki!', 'Bir su daha!', 'Ben yapmadım!', 'Yakalayamazsın!', 'Sabah oldu mu?', 'Son bir oyun!', 'O başlattı!'];
const NOBETCI = ['Bana bir çay…', 'Epikriz bitti mi?', 'Herkes yatağaaa!', 'Bu gece sakin geçer.', 'Kim bastı o zile?'];
const sec = a => a[Math.random() * a.length | 0], dokunmatik = matchMedia('(pointer:coarse)').matches;
const depo = { al(k) { try { return localStorage.getItem(k); } catch { return null; } }, koy(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch {} } };

// --- öğe kurma ---
function h(etiket, oz, ...ic) {
  const [ad, ...sinif] = etiket.split('.'), e = document.createElement(ad || 'div'); if (sinif.length) e.className = sinif.join(' ');
  for (const k in oz) { const v = oz[k]; if (v == null || v === false) continue; if (k === 'tik') e.addEventListener('click', v); else if (k.includes('-') || k === 'role') e.setAttribute(k, v); else e[k] = v; }
  for (const c of ic.flat()) if (c != null && c !== false) e.append(c);
  return e;
}
const dolu = (el, ...ic) => { el.replaceChildren(...ic.flat().filter(c => c != null && c !== false)); return el; };
const tus = (sinif, ad, tik, oz) => h('button.' + sinif.replace(/ /g, '.'), { type: 'button', tik, ...oz }, ad);
// Ortak takımda (Ciz.svg) olmayan simgeler
const EK = {
  kapat: 'M6 6l12 12M18 6L6 18', yildiz: 'M12 2.500l2.900 6.200 6.800.8-5 4.600 1.400 6.700-6.100-3.400-6.100 3.400 1.400-6.700-5-4.600 6.800-.8z', diger: 'M5 12h.01M12 12h.01M19 12h.01', cop: 'M4 7h16M9 7V4h6v3M6.500 7l1 13h9l1-13',
  cevir: 'M4 14V5a2 2 0 012-2h5a2 2 0 012 2v3M4 14v3a2 2 0 002 2h2M11 12h8a2 2 0 012 2v5a2 2 0 01-2 2h-8a2 2 0 01-2-2v-5a2 2 0 012-2zM17 4c2 .3 3 1.500 3 4M18.500 6.500L20 8l1.500-1.500', anahtar: 'M15 3a6 6 0 11-3.600 10.800L9 16.200H7v2H5v2H3v-3l6.600-6.600A6 6 0 0115 3zM16.500 7.500h.01', soru: 'M8.500 8.500a3.500 3.500 0 116 2.500c-1.200 1-2.500 1.700-2.500 3.500M12 19h.01',
};
function svg(ad) {
  if (EK[ad]) return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"><path d="${EK[ad]}"/></svg>`;
  try { return Ciz.svg(ad) || ''; } catch { return ''; }
}
const ic = ad => { const s = h('span.ic', { 'aria-hidden': 'true' }); s.innerHTML = svg(ad); return s; };

// --- karakter, yatak, masa ---
const boya = (e, av) => { const [p, p2] = RENK[av] || RENK[0]; e.style.setProperty('--p', p); e.style.setProperty('--p2', p2); return e; };
function portre(av, mood = 'mutlu', boy = 96, bg = null, en = boy) { // bg: undefined verilirse çizimin kendi zemini
  const c = h('canvas', { 'aria-hidden': 'true' }); c.width = en; c.height = boy; // çizim, ekran yoğunluğuna kendi büyütür
  try { Ciz.portrait(c, av, { mood, bg }); } catch (e) { console.warn(e); } return c;
}
const FON = ['#ffd08a', '#ffc4d8', '#a5e0fa', '#c5ea9f', '#d3bcfa', '#bdf0ea'];
const yuz = (av, mood, boy = 52) => boya(h('span.yuz', null, portre(av, mood, boy, FON[av])), av);
const ARKA = '<svg viewBox="0 0 160 136"><g stroke="#2a1538" stroke-width="4" stroke-linejoin="round"><path fill="#a56c39" d="M12 32h12v90H12zM136 32h12v90h-12z"/><circle cx="18" cy="30" r="8" fill="#dda66c"/><circle cx="142" cy="30" r="8" fill="#dda66c"/><path fill="#c98d54" d="M20 98V44c0-14 6-20 18-20h84c12 0 18 6 18 20v54z"/></g><path fill="#dda66c" d="M29 98V51c0-11 4-17 15-17h72c11 0 15 6 15 17v47z"/><path stroke="#2a1538" stroke-width="4" stroke-linejoin="round" fill="#fff7e8" d="M33 64c0-10 6-14 16-14h62c10 0 16 4 16 14v34H33z"/><path fill="#e7d3b0" d="M35 82h90v14H35z"/></svg>';
const ON = '<svg viewBox="0 0 160 136"><g stroke="#2a1538" stroke-width="4" stroke-linejoin="round"><path fill="#a56c39" d="M12 126h14v9H12zM134 126h14v9h-14z"/><path class="p" d="M14 88h132v30H14z"/><path class="p2" d="M12 88c0-5 3-8 8-8 14 0 14 5 27 5s13-5 33-5 20 5 33 5 13-5 27-5c5 0 8 3 8 8v9H12z"/></g><g class="p2"><circle cx="34" cy="105" r="3.500"/><circle cx="57" cy="105" r="3.500"/><circle cx="80" cy="105" r="3.500"/><circle cx="103" cy="105" r="3.500"/><circle cx="126" cy="105" r="3.500"/></g><path stroke="#2a1538" stroke-width="4" stroke-linejoin="round" fill="#c98d54" d="M6 117a5 5 0 015-5h138a5 5 0 015 5v8a5 5 0 01-5 5H11a5 5 0 01-5-5z"/><path fill="#a56c39" d="M8 122h144v3a3 3 0 01-3 3H11a3 3 0 01-3-3z"/></svg>';
const MASA_ARKA = '<svg viewBox="0 0 160 136"><path stroke="#2a1538" stroke-width="4" stroke-linejoin="round" fill="#3da99e" d="M46 28h68a14 14 0 0114 14v50H32V42a14 14 0 0114-14z"/><path fill="#23847d" d="M34 74h92v18H34z"/></svg>';
const MASA_ON = '<svg viewBox="0 0 160 136"><g stroke="#2a1538" stroke-width="4" stroke-linejoin="round"><path fill="#8a5128" d="M12 98h136v32a4 4 0 01-4 4H16a4 4 0 01-4-4z"/><path fill="#fff" d="M118 71h30v16h-30z"/><path fill="#fff" d="M113 66h30v18h-30z"/><path fill="#c22a48" d="M12 76h32l4 12H8z"/><path fill="#ff5c70" d="M7 70a7 7 0 017-7h28a7 7 0 017 7v6H38v-4H18v4H7z"/><path fill="none" d="M103 76h4a4 4 0 010 8h-4"/><path fill="#fff" d="M91 72h13v16H91z"/><path fill="#c98d54" d="M4 90a5 5 0 015-5h142a5 5 0 015 5v11H4z"/></g><path fill="#dda66c" d="M7 88h146v4H7z"/><path fill="#6f3f1d" d="M14 122h132v7a3 3 0 01-3 3H17a3 3 0 01-3-3zM54 107h52v11H54z"/><path fill="#dda66c" d="M74 110h12v4H74z"/><path stroke="#b7a3cf" stroke-width="2.500" stroke-linecap="round" d="M119 72h18M119 77h12"/></svg>';
// Kişinin yeri: çocuk yatakta, doktor masada
function yatak(av, { mood, sinif = '', boy = 120, masa = av === 5 } = {}) {
  const e = boya(h('span.yatak' + sinif), av); e.innerHTML = masa ? MASA_ARKA : ARKA; e.append(portre(av, mood, boy, null, Math.round(boy * 1.4))); e.insertAdjacentHTML('beforeend', masa ? MASA_ON : ON); return e;
}
const artiDisk = () => h('span.arti-disk', { 'aria-hidden': 'true' }, ic('arti'));

// Listeyi yerinde tazele: değişmeyen öğeye dokunma, parmağın altındaki tuş kaybolmasın
function tazele(kap, dizi, anahtar, imza, yap) {
  const eski = new Map([...kap.children].map(e => [e._k, e])); let once = null;
  for (const o of dizi) {
    const k = anahtar(o), s = JSON.stringify(imza(o)); let e = eski.get(k);
    if (!e || e._s !== s) {
      const y = yap(o); y._k = k; y._s = s;
      if (e) { const od = e.contains(document.activeElement); e.replaceWith(y); if (od) (y.matches('button') ? y : y.querySelector('button'))?.focus({ preventScroll: true }); }
      e = y;
    }
    eski.delete(k); const yer = once ? once.nextSibling : kap.firstChild; if (yer !== e) kap.insertBefore(e, yer); once = e;
  }
  for (const e of eski.values()) e.remove();
}

// --- ses ve bildirim ---
const cal = n => { try { Ses.play(n); } catch {} }, muzik = m => { try { Ses.music(m); } catch {} }, titre = d => { try { Ses.buzz(d); } catch {} };
let ekranAd = 'yukle', muzikVar = false;
document.addEventListener('pointerdown', () => { try { Ses.init(); } catch {} if (ekranAd !== 'oyun' && !muzikVar) { muzikVar = true; muzik('menu'); } }, { capture: true, passive: true });
document.addEventListener('click', e => { if (ekranAd !== 'oyun' && e.target.closest('button,a')) cal('tap'); }, true);
let tostZ = 0;
const tostSus = () => $('tost').classList.remove('var');
const tost = (yazi, sn = 3) => { const t = $('tost'); t.textContent = yazi; t.classList.add('var'); clearTimeout(tostZ); tostZ = setTimeout(tostSus, sn * 1000); };
let seritZ = 0; // bilgi şeridi (yeni sürüm) kendiliğinden kapanır, ana ekrana dönünce yine çıkar
function serit(yazi, ad, tik, bilgi) {
  const s = $('serit'); clearTimeout(seritZ); s.hidden = !yazi; if (!yazi) return; if (bilgi) seritZ = setTimeout(serit, 9000); s.classList.toggle('bilgi', !!bilgi);
  dolu(s, !bilgi && h('span.don'), h('span', null, yazi), ad && h('button', { type: 'button', tik }, ad));
}

// --- ekranlar ---
function ekran(ad) {
  if (ekranAd === ad) return; ekranAd = ad; kok.dataset.ekran = ad;
  for (const e of $('ekranlar').children) e.hidden = e.id !== 'e-' + ad;
  $('oyun').hidden = ad !== 'oyun'; ifadeKapat();
  const e = $('e-' + ad), b = e?.querySelector('h1'); if (e) e.scrollTop = 0; if (b) { b.tabIndex = -1; b.focus({ preventScroll: true }); }
  if (ad === 'ana') { anaCiz(); if (yeniSurum) surumSerit(); } gecmis(); if (dusmus) setTimeout(oturumBak, 300);
}

// --- sayfalar (alttan açılan dosya kâğıtları), üst üste açılabilir ---
const yigin = [], ust = () => yigin[yigin.length - 1];
for (const p of document.querySelectorAll('.perde')) { // içerik kendi içinde kayar, ataş ve kapat tuşu yerinde durur
  const s = p.firstElementChild, k = s.querySelector(':scope > .kapat'), i = h('div.sayfa-ic'); i.append(...[...s.childNodes].filter(n => n !== k)); s.append(i);
  if (k) { k.type = 'button'; k.setAttribute('aria-label', 'Kapat'); k.append(ic('kapat')); k.addEventListener('click', () => kapat(p.id)); s.append(k); }
  p.addEventListener('click', e => { if (e.target === p && k) kapat(p.id); });
}
function sirala() { const s = ust(); $('ekranlar').inert = !!s; yigin.forEach((y, i) => { const e = $(y.id); e.inert = y !== s; e.style.zIndex = 20 + i; }); }
function ac(id, odak) {
  const v = yigin.findIndex(y => y.id === id); if (v >= 0) { yigin.push(...yigin.splice(v, 1)); return sirala(); }
  yigin.push({ id, donus: document.activeElement }); const e = $(id); e.hidden = false; e.querySelector('.sayfa-ic').scrollTop = 0; sirala();
  const o = odak ? $(odak) : e.querySelector('h2'); if (!odak) o.tabIndex = -1; o.focus({ preventScroll: true }); gecmis();
}
function kapat(id) {
  const v = id ? yigin.findIndex(y => y.id === id) : yigin.length - 1; if (v < 0) return; const [y] = yigin.splice(v, 1);
  $(y.id).hidden = true; sirala(); if (y.donus?.isConnected) y.donus.focus?.({ preventScroll: true }); if (y.id === 's-davet') setTimeout(lobiNasil, 300); y.id === 's-nasil' ? naSon() : y.id === 's-onay' && soruBitti(false);
}
const hepsiniKapat = () => { while (yigin.length) kapat(); };
const acikMi = id => !$(id).hidden, kapanir = y => y && $(y.id).querySelector('.kapat');
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { if (acikMi('lobi-ifadeler')) return ifadeKapat(); if (kapanir(ust())) { e.preventDefault(); kapat(); } return; }
  const g = /^Arrow/.test(e.key) && e.target.closest?.('[role=radiogroup]'); if (!g) return; // ok tuşlarıyla seçim
  const hep = () => [...g.querySelectorAll('[role=radio]')], d = hep().filter(b => !b.disabled), i = d.indexOf(e.target); if (i < 0) return;
  e.preventDefault(); const y = d[(i + (/Right|Down/.test(e.key) ? 1 : -1) + d.length) % d.length], k = hep().indexOf(y); y.click(); (hep()[k] || y).focus();
});
// Android geri tuşu bir adım geri götürür, siteden atmaz
const derin = () => yigin.length > 0 || !['ana', 'hos', 'yukle'].includes(ekranAd);
function gecmis() { if (derin() && !history.state?.nb) history.pushState({ nb: 1 }, ''); }
addEventListener('popstate', () => {
  if (yigin.length) kapat(); else if (acikMi('say') || ekranAd === 'oyun') { /* maçta geri tuşu iş görmez */ } else if (ekranAd === 'lobi') lobidenCik(); else if (ekranAd === 'son') sondanCik(); else if (ekranAd === 'tek') ekran('ana');
  gecmis();
});
// Kısa soru: seçilen tuşun değerini verir, kapatılırsa false
let soruCevap = null;
function soruBitti(v) { const f = soruCevap; soruCevap = null; f?.(v); }
const sor = (baslik, yazi, tuslar, ilk) => new Promise(ok => { // ilk: odak ilk tuşta (son tuş riskliyse)
  soruBitti(false); soruCevap = ok; $('on-b').textContent = baslik; $('on-yazi').textContent = yazi; $('on-yazi').hidden = !yazi;
  dolu($('on-tuslar'), tuslar.map(([ad, deger, sinif = 'tus genis']) => tus(sinif, ad, () => { soruCevap = null; kapat('s-onay'); ok(deger); })));
  ac('s-onay'); $('on-tuslar')[ilk ? 'firstElementChild' : 'lastElementChild'].focus({ preventScroll: true });
});
const KIZIL = 'tus genis kizil', KREM = 'tus genis krem', VAZGEC = ['Vazgeç', false, 'yazi-tus'], KAPAT = ['Kapat', false, 'yazi-tus'];

// --- hatalar ---
const HATA = {
  baglanti: 'İnternete ulaşılamadı. Bağlantını kontrol edip tekrar dene.', sunucu: 'Sunucu yanıt vermiyor. Birazdan tekrar dene.', yogun: 'Sunucu çok kalabalık. Birazdan tekrar dene.', koken: 'Bu adresten giriş yapılamıyor.', giris: 'Bu telefonda oturumun kapanmış.', 'cok-hizli': 'Biraz hızlı gittin. Birkaç saniye bekle.', tekrar: 'Olmadı, bir daha dene.', bicim: 'Olmadı, bir daha dene.',
  ad: 'Bu ad olmadı. 2-12 karakter; harf, rakam ve boşluk kullan.', av: 'Bir karakter seç.', kod: 'Bu kod tutmadı. Bir harf kaymış olabilir.',
  kendin: 'Bu senin kendi kodun.', yok: 'Bu kodla kimse bulunamadı.', zaten: 'Zaten arkadaşsınız.', 'istek-yok': 'Bu istek artık geçerli değil.', 'arkadas-dolu': 'Arkadaş listen dolu. Yer açmak için birini çıkar.', 'istek-dolu': 'Çok fazla bekleyen isteği var, sonra tekrar dene.', 'karsi-dolu': 'Arkadaşının listesi dolu.', cevrimdisi: 'Arkadaşın az önce çıktı.', 'arkadas-degil': 'Önce arkadaş olmanız gerekiyor.',
  'ch-dolu': 'Bu karakter az önce kapıldı.', 'koltuk-dolu': 'Orası az önce doldu.', yetki: 'Bunu yalnız oda sahibi yapabilir.', 'simdi-olmaz': 'Şu an olmuyor, birazdan dene.', 'mac-koptu': 'Maç yarıda kesildi, yeniden başlatabilirsiniz.',
};
const sure = sn => sn > 90 ? Math.ceil(sn / 60) + ' dakika' : (sn || 30) + ' saniye';
const hataYazi = e => ['cok', 'kilit'].includes(e?.err) ? `Çok fazla deneme oldu. ${sure(e.sn)} sonra tekrar dene.` : HATA[e?.err] || 'Bir şey ters gitti. Tekrar dene.';
async function calis(t, is) { if (t.classList.contains('calisiyor')) return; t.classList.add('calisiyor'); t.setAttribute('aria-busy', 'true'); try { return await is(); } finally { t.classList.remove('calisiyor'); t.removeAttribute('aria-busy'); } }

// --- ben kimim ---
const ben = () => Net.me || Net.last, arkMi = id => Net.friends.list.some(a => a.id === id);
// Sunucu bizi tanımıyorsa: telefonda kod varsa hesabı geri al, yalnız takma ad varsa üyeliği şimdi aç.
// 'tamam' | 'yok' (telefonda hesap izi yok) | 'kod' (kod artık geçersiz) | hata (hesap duruyor, ulaşılamadı)
async function tanis() {
  if (Net.me) return 'tamam'; const b = Net.last, kodlu = !!Net.recovery;
  try { if (kodlu) await Net.restore(); else if (b && !b.id) await Net.register(b.name, b.av); else return 'yok'; return 'tamam'; } catch (e) { return Net.me ? 'tamam' : !kodlu ? 'yok' : e.err === 'kod' ? 'kod' : e; }
}
// Hesabı geri getirir, üyeysek true. Telefonda kod durdukça oyuncu istemeden yeni hesap açılmaz.
// dustu: sunucu oturumu biz bağlıyken kapattı. Kendiliğinden geri girmeyiz, yoksa iki telefon birbirini atıp durur.
let hesapIsi = null, dusmus = null;
const hesabaDon = dustu => hesapIsi ||= (async () => {
  let s = !dustu ? await tanis() : Net.recovery || Net.last ? 'dustu' : 'yok'; const YENI = ['Yeni hesapla başla', 'yeni', 'yazi-tus ayri'], TEK = ['Şimdilik tek başına oyna', 'tek', KREM];
  for (;;) {
    if (s === 'tamam') return true; if (s === 'yok') { hosAc(); return false; }
    if (ekranAd === 'yukle') Net.last ? ekran('ana') : hosAc(); if (yigin.length) hepsiniKapat(); tostSus();
    const c = await (s === 'dustu' ? sor('Bu telefonda oturumun kapandı', 'Hesabın başka bir telefonda açılmış ya da kurtarma kodun yenilenmiş.', [Net.recovery && ['Hesabıma dön', 'tekrar'], ['Kurtarma kodumu yaz', 'kod', Net.recovery ? KREM : 'tus genis'], KAPAT].filter(Boolean), true)
      : s === 'kod' ? sor('Bu telefondaki kod eskimiş', 'Kurtarma kodun başka bir telefonda yenilenmiş ya da hesap silinmiş. Yeni kodunu yazarsan hesabına dönersin.', [['Yeni kodumu yaz', 'kod'], TEK, YENI], true)
      : sor('Hesabına ulaşamadık', hataYazi(s) + ' Hesabın da arkadaşların da duruyor.', [['Tekrar dene', 'tekrar'], TEK, YENI], true));
    if (c === 'tekrar') { tost('Hesabına dönülüyor…', 9); s = await tanis(); tostSus(); continue; }
    if (c === 'kod') { girisAc('Kodunu yenilediğin telefonda, Ayarlar bölümünde yazıyor.'); return false; }
    if (c === 'yeni') {
      const k = !!Net.recovery; if (k && !await sor('Yeni hesap açılsın mı?', 'Arkadaş listen boş başlar. Şimdiki hesabının kodu bu telefonda durur, sonra Ayarlar bölümünden dönebilirsin.', [['Yeni hesap aç', true, KREM], VAZGEC])) continue;
      const b = Net.last; Net.setAside(); hosAc(b); return false;
    }
    if (c === 'tek') tekAc(); return !!Net.me;
  }
})().finally(() => { hesapIsi = null; });
// Oturum düştü: maçtaysak bitmesini bekle
function oturumBak() { if (!dusmus || ekranAd === 'oyun') return; const d = dusmus; dusmus = null; if (Net.state === 'var' && !Net.me && ekranAd !== 'hos') hesabaDon(d.canli); }
Net.on('oturum', m => { dusmus = m; oturumBak(); });
// Çevrimiçi iş yapılabilir mi? Yapılamıyorsa nedenini kısaca söyler.
async function cevrimici() {
  if (Net.state === 'bekliyor') await Net.ready; if (Net.state === 'var') return !!Net.me || hesabaDon();
  if (Net.state === 'yok') { if (await sor('Arkadaşlarla oyun yakında', 'Çevrimiçi oyun henüz bağlı değil. Şimdilik botlara karşı nöbet tutabilirsin.', [['Tek başına oyna', true], KAPAT])) tekAc(); return false; }
  const c = await sor('Sunucuya ulaşılamıyor', 'İnternetini kontrol et. Beklerken tek başına oynayabilirsin.', [['Tekrar dene', 'tekrar'], ['Tek başına oyna', 'tek', KREM], KAPAT]);
  if (c === 'tekrar') { await Net.retry(); return cevrimici(); } if (c === 'tek') tekAc(); return false;
}

// --- ad ve karakter seçimi (ilk giriş ve ayarlar ortak) ---
const adTemiz = s => s.normalize('NFKC').replace(/\s+/g, ' ').trim(), adUygun = s => /^[\p{Script=Latin}0-9 _.\-]{2,12}$/u.test(s);
function avatarSira(kap, secili, degisti, adet = 6) {
  const sec = i => { [...kap.children].forEach((b, j) => { b.setAttribute('aria-checked', String(j === i)); b.tabIndex = j === i ? 0 : -1; }); };
  dolu(kap, Array.from({ length: adet }, (_, i) => boya(h('button.avatar', { type: 'button', role: 'radio', 'aria-label': i === 5 ? 'Doktor' : NAMES[i], tik: () => { sec(i); degisti(i); } }, portre(i, 'mutlu', 64, FON[i])), i))); sec(secili);
}
const notYaz = (id, yazi, kotu) => { const n = $(id); n.textContent = yazi; n.classList.toggle('kotu', !!kotu); };
const yanlis = (id, not, yazi) => { $(id).setAttribute('aria-invalid', 'true'); notYaz(not, yazi, true); $(id).focus(); cal('wrong'); };
for (const i of ['hos-ad', 'pr-ad', 'ko-kod', 'gi-kod', 'ar-kod']) $(i).addEventListener('input', e => e.target.removeAttribute('aria-invalid'));
async function adKaydet(id, not, av) {
  const ad = adTemiz($(id).value); if (!adUygun(ad)) { yanlis(id, not, ad.length < 2 ? 'En az 2 harflik bir ad yaz.' : HATA.ad); return false; }
  try { if (Net.state === 'var') Net.me ? await Net.profile({ name: ad, av }) : await Net.register(ad, av); else depo.koy('nb-ben', JSON.stringify({ ...(Net.recovery && Net.last), name: ad, av })); return true; }
  catch (e) { if (e.err === 'eski-hesap') return hesabaDon(); if (e.err === 'ad') { yanlis(id, not, HATA.ad); return false; }
    if (id === 'hos-ad' && !Net.me && !window.NOBET?.hedef) { depo.koy('nb-ben', JSON.stringify({ name: ad, av })); tost(hataYazi(e) + ' Şimdilik tek başına oynayabilirsin.', 5); return true; } // üyelik sonra açılır, oyun beklemez
    notYaz(not, hataYazi(e), true); return false; }
}
let hosAv = Math.random() * 5 | 0;
function hosAc(b = Net.last) {
  const hd = window.NOBET?.hedef, cikmis = !hd && !!Net.last?.id && !Net.me; if (b) { hosAv = b.av; $('hos-ad').value = b.name; }
  const ciz = () => dolu($('hos-yatak'), yatak(hosAv, { boy: 190 })); avatarSira($('hos-av'), hosAv, i => { hosAv = i; ciz(); }); ciz();
  $('hos-cagri').hidden = !hd && !cikmis; $('hos-cagri').textContent = cikmis ? 'Bu telefonda oturumun kapanmış. Hesabına dönmek için aşağıdan Hesabım var de.' : hd?.tur === 'o' ? 'Seni nöbete bekliyorlar!' : 'Arkadaşın seni listesine ekliyor!';
  $('hos-basla').textContent = hd?.tur === 'o' ? 'Odaya gir' : 'Başla'; $('hos-kod').hidden = Net.state === 'yok'; notYaz('hos-not', '2-12 karakter. Gerçek adın olması gerekmiyor.'); hepsiniKapat(); ekran('hos');
}
$('hos-form').addEventListener('submit', e => { e.preventDefault(); calis($('hos-basla'), async () => { await Promise.race([Net.ready, new Promise(r => setTimeout(r, 6000))]); if (!await adKaydet('hos-ad', 'hos-not', hosAv)) return; document.activeElement?.blur(); if (!await hedefeGit()) ekran('ana'); }); });
function girisAc(not = 'Eski telefonunda Ayarlar bölümünde yazıyor.') { const k = Net.oldRecovery; $('gi-kod').value = k || ''; $('gi-kod').removeAttribute('aria-invalid'); notYaz('gi-not', k ? 'Bu telefonda duran önceki hesabının kodu. Başka kodun varsa onu yaz.' : not); ac('s-giris', 'gi-kod'); }
$('hos-kod').addEventListener('click', () => girisAc());
$('gi-form').addEventListener('submit', e => { e.preventDefault(); const k = $('gi-kod').value.trim(); if (!k) return $('gi-kod').focus(); calis($('gi-form').lastElementChild, async () => {
  try { await Net.ready; await Net.recover(k); $('gi-kod').value = ''; kapat('s-giris'); if (!await hedefeGit()) ekran('ana'); tost('Tekrar hoş geldin!'); } catch (err) { yanlis('gi-kod', 'gi-not', hataYazi(err)); } }); });
let prAv = 0;
function profilAc() { const b = ben(); if (!b) return; prAv = b.av; $('pr-ad').value = b.name; $('pr-ad').removeAttribute('aria-invalid'); notYaz('pr-not', '2-12 karakter. Arkadaşların bu adı görür.'); avatarSira($('pr-av'), prAv, i => { prAv = i; }); ac('s-profil'); }
$('pr-form').addEventListener('submit', e => { e.preventDefault(); calis($('pr-form').lastElementChild, async () => { if (await adKaydet('pr-ad', 'pr-not', prAv)) { kapat('s-profil'); if (ekranAd === 'ana') anaCiz(); tost('Kaydedildi'); } }); });

// --- paylaşım ---
const link = (tur, kod) => new URL(tur + '/' + kod, document.baseURI).href;
const ODA_YAZI = 'Gece nöbetindeyiz, bir yatak boş kaldı. Uyumaya değil, doktoru yormaya gel!', EKLE_YAZI = 'Gece nöbeti oynuyorum, beni ekle. Doktor ben olursam kaçacak yer ara.';
async function paylas(text, url) { if (!navigator.share) return false; try { await navigator.share({ text, url }); return true; } catch (e) { return e.name === 'AbortError'; } } // false: paylaşım penceresi açılamadı
async function kopyala(yazi, tamam = 'Kopyalandı') {
  let o = false; try { await navigator.clipboard.writeText(yazi); o = true; } catch {
    const t = h('textarea.gizli-metin', { value: yazi, readOnly: true, tabIndex: -1 }); (ust() ? $(ust().id) : kok).append(t); t.select(); t.setSelectionRange(0, 999); try { o = document.execCommand('copy'); } catch {} t.remove();
  }
  tost(o ? tamam : 'Kopyalanamadı. Kodu elle yazabilirsin.');
}
async function odaLinki() { const u = link('o', Net.room.code); if (!await paylas(ODA_YAZI, u)) kopyala(ODA_YAZI + ' ' + u, 'Link kopyalandı, istediğin yere yapıştır'); }

// --- ana ekran ---
const secilen = new Set(), DURUM = ['Uyuyor', 'Uyanık', 'Maçta'], DURUM_UZUN = ['Çevrimdışı', 'Çevrimiçi', 'Şu an maçta'];
const adSira = (a, b) => a.name.localeCompare(b.name, 'tr'), sirali = l => [...l].sort((a, b) => (b.on === 1) - (a.on === 1) || (b.on === 2) - (a.on === 2) || adSira(a, b));
function anaCiz() {
  const b = ben(), f = Net.friends; if (!b) return; const s = b.av + '|' + b.name;
  if ($('ana-ben')._s !== s) { $('ana-ben')._s = s; dolu($('ana-ben'), yuz(b.av), h('span', null, b.name)); dolu($('ana-yatak'), yatak(b.av, { boy: 230 })); $('ana-yatak').setAttribute('aria-label', 'Karakterin, dokununca konuşur'); }
  for (const id of secilen) if (!f.list.some(a => a.id === id && a.on === 1)) secilen.delete(id);
  if (Net.elsewhere) secilen.clear(); const on = Net.elsewhere ? 0 : f.list.filter(a => a.on === 1).length, n = secilen.size, r = f.istek.length; dolu($('ark-b'), 'Arkadaşların', on > 0 && h('small', null, n ? '' : on > 1 ? on + ' kişi uyanık, dokun ve seç' : '1 kişi uyanık, dokun ve seç'));
  tazele($('ana-serit'), Net.elsewhere ? [{ id: 'bos' }] : [{ id: '+' }, ...sirali(f.list), ...(f.list.length ? [] : [{ id: 'bos' }])], a => a.id, a => a.id === 'bos' ? [Net.state, !!Net.me, Net.elsewhere] : [a.name, a.av, a.on, secilen.has(a.id)], a => a.id === '+' ? ekleYatak() : a.id === 'bos' ? bosSerit() : arkYatak(a));
  $('ana-alt-yazi').textContent = !n ? '' : n > 4 ? '4 yatak var, ilk gelen kapar' : n === 1 ? f.list.find(a => secilen.has(a.id)).name + ' çağrılacak' : n + ' arkadaşın çağrılacak';
  dolu($('ana-ark'), ic('arkadas'), r > 0 && h('span.rozet', null, r)); $('ana-ark').setAttribute('aria-label', r ? `Arkadaşlar, ${r} yeni istek` : 'Arkadaşlar');
}
function ekleYatak() {
  const e = h('span.yatak'); e.style.setProperty('--p', '#8a6fc0'); e.style.setProperty('--p2', '#b7a0e0'); e.innerHTML = ARKA + ON; e.append(artiDisk());
  return h('div', { role: 'listitem' }, h('button.ayatak', { type: 'button', tik: arkAc, 'aria-label': 'Arkadaş ekle' }, e, h('b', null, 'Ekle'), h('i', null, 'Yeni arkadaş')));
}
function bosSerit() {
  if (Net.elsewhere) return h('div.serit-bos.genis', { role: 'listitem' }, h('span', null, 'Oyun başka sekmede açık. Davetler oraya gidiyor.'), tus('tus deniz ufak', 'Burada kullan', () => Net.useHere()));
  const hesap = Net.state === 'var' && !Net.me, yazi = hesap ? 'Hesabına ulaşamadık. Dönünce arkadaşların burada görünür.' : { yok: 'Çevrimiçi oyun henüz bağlı değil. Bağlanınca arkadaşların burada yatacak.', koptu: 'Sunucuya ulaşılamıyor. Bağlanınca arkadaşların burada görünür.' }[Net.state] || 'Yataklar boş. Arkadaşını ekle, uyanıkken burada görürsün.';
  return h('div.serit-bos', { role: 'listitem' }, yazi, (hesap || Net.state === 'koptu') && tus('yazi-tus', 'Tekrar dene', e => hesap ? hesabaDon() : calis(e.currentTarget, () => Net.retry())));
}
function arkYatak(a) {
  const s = secilen.has(a.id), b = h('button.ayatak', { type: 'button', 'aria-label': `${a.name}, ${DURUM_UZUN[a.on]}` + (a.on === 1 ? ', oyuna çağırmak için seç' : ''), 'aria-pressed': a.on === 1 ? String(s) : null, tik: () => { if (a.on !== 1) return kisiAc(a); s ? secilen.delete(a.id) : secilen.add(a.id); anaCiz(); } },
    yatak(a.av, { mood: ['uyku', 'mutlu', 'saskin'][a.on], sinif: a.on ? '' : '.los', boy: 64, masa: false }), h('span.secim', { 'aria-hidden': 'true' }, ic('tamam')), h('b', null, a.name), h('i', null, h('span.nokta.n' + a.on), DURUM[a.on]));
  return h('div', { role: 'listitem' }, b);
}
let balonZ = 0;
$('ana-yatak').addEventListener('click', () => { const k = $('ana-balon'); k.textContent = sec(ben()?.av === 5 ? NOBETCI : UYKUSUZ); k.classList.add('var'); clearTimeout(balonZ); balonZ = setTimeout(() => k.classList.remove('var'), 2200); });
async function odaKur(t, { cagrilan = [], gonder = false } = {}) {
  await calis(t, async () => {
    if (!await cevrimici()) return; let kod; try { kod = await Net.createRoom(Math.min(2, +depo.al('nb-gece') || 0)); } catch (e) { return tost(hataYazi(e)); }
    cagrilan.forEach(cagir); secilen.clear(); if (gonder && (!dokunmatik || !await paylas(ODA_YAZI, link('o', kod)))) davetAc();
  });
}
$('ana-ben').addEventListener('click', profilAc); $('ana-ark').addEventListener('click', arkAc); $('ana-ayar').addEventListener('click', ayarAc); $('ana-tek').addEventListener('click', tekAc);
$('ana-kod').addEventListener('click', async () => { if (await cevrimici()) kodAc(); });
$('ana-basla').addEventListener('click', e => odaKur(e.currentTarget, { cagrilan: [...secilen] })); $('ana-gonder').addEventListener('click', e => odaKur(e.currentTarget, { gonder: true }));

// --- arkadaşlar ---
const kodBul = (s, n) => { const m = s.match(n === 7 ? /\/e\/([2-9a-z]{7})/i : /\/o\/([2-9a-z]{5})/i); return (m ? m[1] : s.replace(/[^0-9a-z]/gi, '')).toUpperCase(); }; // kod da olur, linkin tamamı da
function kisiSatir(a, sag, alt) {
  const y = yuz(a.av, a.on === 0 ? 'uyku' : 'mutlu'); if (a.on != null) y.append(h('span.nokta.n' + a.on));
  return h('li.kisi' + (a.on === 0 ? '.uyur' : ''), null, y, h('div.met', null, h('b', null, a.name), h('span', null, alt ?? DURUM_UZUN[a.on] ?? '')), h('div.sag', null, sag));
}
async function arkAc() { if (!await cevrimici()) return; Net.useHere(); notYaz('ar-not', ''); $('ar-kod').value = ''; $('ar-kod').removeAttribute('aria-invalid'); $('ar-benim').textContent = Net.me.id; arkCiz(); ac('s-ark'); }
function arkCiz() {
  const f = Net.friends; $('ar-istek').hidden = !f.istek.length;
  tazele($('ar-istekler'), f.istek, a => a.id, a => [a.name, a.av], a => kisiSatir(a, [tus('tus ufak', 'Kabul et', () => { Net.social({ t: 'kabul', id: a.id }); tost(a.name + ' artık arkadaşın'); }, { 'aria-label': a.name + ' isteğini kabul et' }), h('button.diger', { type: 'button', 'aria-label': a.name + ' isteğini sil', tik: () => Net.social({ t: 'ret', id: a.id }) }, ic('kapat'))], 'Seni ekledi'));
  $('ar-say').textContent = f.list.length ? f.list.length + ' arkadaşın var' : 'Henüz arkadaşın yok';
  tazele($('ar-liste'), f.list.length ? sirali(f.list) : [{ id: 'bos' }], a => a.id, a => [a.name, a.av, a.on, !!Net.room], a => a.id === 'bos' ? h('li.bos-yazi', null, 'Linkini gönder. Açan kişi sana istek yollar, sen de kabul edersin.') : kisiSatir(a, [a.on === 1 && tus('tus ufak', 'Çağır', e => oyunaCagir(a, e.currentTarget), { 'aria-label': a.name + ' oyuna çağır' }), h('button.diger', { type: 'button', 'aria-label': a.name + ' için seçenekler', tik: () => kisiAc(a) }, ic('diger'))]));
}
$('ar-form').addEventListener('submit', e => { e.preventDefault(); const k = kodBul($('ar-kod').value, 7); if (k.length !== 7) return yanlis('ar-kod', 'ar-not', k ? 'Arkadaş kodu 7 karakter olur.' : 'Önce kodu ya da linki yapıştır.'); ekle(k); $('ar-kod').value = ''; notYaz('ar-not', ''); });
$('ar-paylas').addEventListener('click', async () => { const u = link('e', Net.me.id); if (!dokunmatik || !await paylas(EKLE_YAZI, u)) kopyala(EKLE_YAZI + ' ' + u, 'Linkin kopyalandı'); });
let bekleyenEkle = null; const gorulen = new Set(); let ilkListe = true;
function ekle(id) { // sonucu yeni listeden ya da hata mesajından anlarız
  if (id === Net.me?.id) return tost(HATA.kendin); if (arkMi(id)) return tost(HATA.zaten); bekleyenEkle = id; Net.social({ t: 'ekle', id });
}
Net.on('arkadas', f => {
  const id = bekleyenEkle, a = id && f.list.find(a => a.id === id), g = id && f.giden.includes(id); if (a) tost(a.name + ' artık arkadaşın'); else if (g) tost('İstek gönderildi. Kabul edince arkadaş olursunuz.'); if (a || g) bekleyenEkle = null;
  const yeni = f.istek.find(a => !gorulen.has(a.id)); f.istek.forEach(a => gorulen.add(a.id)); if (yeni && !ilkListe && ekranAd !== 'oyun') { tost(yeni.name + ' seni ekledi'); cal('ifade'); } ilkListe = false; tumunuCiz();
});
Net.on('sosyalerr', m => { bekleyenEkle = null; if (m.err === 'cevrimdisi') cagrildi.delete(m.id); if (ekranAd !== 'oyun') tost(hataYazi(m)); if (acikMi('s-davet')) davetCiz(); });
function tumunuCiz() { if (ekranAd === 'ana') anaCiz(); if (acikMi('s-ark')) arkCiz(); if (acikMi('s-davet')) davetCiz(); if (acikMi('s-kisi')) kisiCiz(); if (ekranAd === 'lobi' && Net.room) lobiCiz(Net.room); if (ekranAd === 'son' && sonuc) sonListe(); }

// --- bir kişi ---
let kisi = null; function kisiAc(a) { kisi = a; kisiCiz(); ac('s-kisi'); }
function kisiCiz() {
  const a = kisi, f = Net.friends, ark = f.list.find(x => x.id === a.id), on = ark ? ark.on : a.on, odada = Net.room?.slots.some(s => s.p?.id === a.id), T = [], son = m => { Net.social({ ...m, id: a.id }); kapat('s-kisi'); };
  const t = (sinif, simge, ad, tik) => T.push(tus(sinif, null, tik)) && T[T.length - 1].append(ic(simge), ad);
  $('ki-b').textContent = a.name; dolu($('ki-yatak'), yatak(a.av, { mood: on === 0 ? 'uyku' : 'mutlu', boy: 150 })); $('ki-durum').textContent = ark ? DURUM_UZUN[on] : odada ? 'Bu odada' : '';
  if (f.istek.some(x => x.id === a.id)) t('tus genis', 'tamam', 'İsteği kabul et', () => son({ t: 'kabul' }));
  else if (!ark && f.giden.includes(a.id)) T.push(h('p.bos-yazi', null, 'İstek gönderildi, kabul etmesi bekleniyor.'));
  else if (!ark) t('tus genis', 'arkadas', 'Arkadaş ekle', () => { ekle(a.id); kapat('s-kisi'); });
  else if (!odada && on === 1) t('tus genis', 'arkadas', 'Oyuna çağır', e => oyunaCagir(a, e.currentTarget));
  else if (!odada) t('tus genis deniz', 'paylas', 'Oyun linki gönder', e => Net.room ? (kapat('s-kisi'), odaLinki()) : odaKur(e.currentTarget, { gonder: true }));
  if (odada && Net.room.host === Net.me?.id) t('satir', 'cikis', 'Odadan çıkar', async () => { if (await sor(a.name + ' odadan çıkarılsın mı?', 'Yerine bot oturur, aynı odaya geri giremez.', [['Odadan çıkar', true, KIZIL], VAZGEC])) { Net.send({ t: 'at', id: a.id }); kapat('s-kisi'); } });
  if (ark) t('satir', 'cop', 'Arkadaşlıktan çıkar', async () => { if (await sor(a.name + ' listenden çıksın mı?', 'Sen de onun listesinden çıkarsın.', [['Listeden çıkar', true, KIZIL], VAZGEC])) son({ t: 'cikar' }); });
  t('satir tehlike', 'kapat', 'Engelle', async () => { if (await sor(a.name + ' engellensin mi?', 'Sana istek ve davet gönderemez. Fikrin değişirse koduyla yeniden ekleyebilirsin.', [['Engelle', true, KIZIL], VAZGEC])) { son({ t: 'engelle' }); tost('Engellendi'); } });
  dolu($('ki-tuslar'), T);
}
async function oyunaCagir(a, t) { if (Net.room) { cagir(a.id); tost(a.name + ' çağrıldı'); return kapat('s-kisi'); } await odaKur(t, { cagrilan: [a.id] }); }

// --- davet gönderme ---
const cagrildi = new Map(), yeniCagri = id => Date.now() - (cagrildi.get(id) || 0) < 5000; // aynı kişiye 5 sn'de bir
function cagir(id) { if (!Net.room || yeniCagri(id)) return; cagrildi.set(id, Date.now()); Net.social({ t: 'davet', id, room: Net.room.code }); setTimeout(() => { if (acikMi('s-davet')) davetCiz(); }, 5100); }
function davetAc() { if (Net.room) { davetCiz(); ac('s-davet'); } }
function davetCiz() {
  if (!Net.room) return kapat('s-davet'); const kod = Net.room.code, icerde = new Set(Net.room.slots.map(s => s.p?.id)), L = sirali(Net.friends.list.filter(a => !icerde.has(a.id)));
  $('da-kod').textContent = kod; $('da-wa').href = 'https://wa.me/?text=' + encodeURIComponent(ODA_YAZI + ' ' + link('o', kod)); $('da-paylas').hidden = !navigator.share; $('da-say').hidden = !L.length; $('da-say').textContent = 'Arkadaşların';
  tazele($('da-liste'), L, a => a.id, a => [a.name, a.av, a.on, yeniCagri(a.id), cagrildi.has(a.id)], a => { const y = yeniCagri(a.id); return kisiSatir(a, a.on === 1 ? tus('tus ufak', y ? 'Çağrıldı' : cagrildi.has(a.id) ? 'Tekrar çağır' : 'Çağır', () => { cagir(a.id); davetCiz(); }, { disabled: y, 'aria-label': a.name + (y ? ' çağrıldı' : ' oyuna çağır') }) : a.on === 0 && tus('tus krem ufak', 'Link gönder', odaLinki, { 'aria-label': a.name + ' için link gönder' })); });
}
$('da-paylas').addEventListener('click', odaLinki); $('da-kopya').addEventListener('click', () => kopyala(link('o', Net.room.code), 'Link kopyalandı'));
Net.on('davetret', m => { if (ekranAd !== 'oyun') tost((m.name || 'Arkadaşın') + ' şimdi gelemiyor'); });

// --- gelen davet: maç dışında her yerde açılır, 15 sn sonra kendiliğinden kapanır ---
let cagri = null, cagriZ = 0; const CAGRI_SN = 15;
const BASLIK = document.title; function cagriKapat() { clearInterval(cagriZ); cagri = null; $('cagri').hidden = true; document.title = BASLIK; }
Net.on('davet', m => {
  if (ekranAd === 'oyun' || acikMi('say') || Net.room?.code === m.room) return; cagriKapat(); cagri = m; $('ca-ad').textContent = m.from.name; document.title = m.from.name + ' seni çağırıyor'; boya($('ca-resim'), m.from.av); dolu($('ca-resim'), portre(m.from.av, 'mutlu', 68, FON[m.from.av])); $('cagri').hidden = false;
  const c = $('ca-cubuk'); c.style.transition = 'none'; c.style.transform = 'scaleX(1)'; c.offsetWidth; c.style.transition = `transform ${CAGRI_SN}s linear`; c.style.transform = 'scaleX(0)';
  let n = CAGRI_SN; const yaz = () => { $('ca-hayir').textContent = `Şimdi değil (${n})`; }; yaz(); cagriZ = setInterval(() => { if (--n <= 0) cagriKapat(); else yaz(); }, 1000); cal('davet'); titre([70, 60, 70]);
});
$('ca-evet').addEventListener('click', () => { const m = cagri; cagriKapat(); if (m) { hepsiniKapat(); if (Net.room) { Net.leave(); ekran('ana'); } odayaGir(m.room); } });
$('ca-hayir').addEventListener('click', () => { if (cagri) Net.social({ t: 'davetret', id: cagri.from.id }); cagriKapat(); });

// --- odaya giriş ve hataları ---
function kodAc() { notYaz('ko-not', 'Odayı kuran arkadaşının ekranında yazıyor.'); $('ko-kod').removeAttribute('aria-invalid'); ac('s-kod', 'ko-kod'); }
$('ko-form').addEventListener('submit', e => { e.preventDefault(); const k = kodBul($('ko-kod').value, 5); if (k.length !== 5) return yanlis('ko-kod', 'ko-not', 'Oda kodu 5 karakter olur.'); calis($('ko-form').lastElementChild, () => odayaGir(k)); });
async function odayaGir(kod, yenileme) {
  if (!await cevrimici()) return; if (ekranAd !== 'yukle') tost('Odaya giriliyor…', 9);
  try { await Net.join(kod); $('ko-kod').value = ''; kapat('s-kod'); tostSus(); } catch (e) { tostSus(); if (yenileme && ['yok', 'kapandi', 'dolu'].includes(e.err)) { ekran('ana'); tost('Odan bu arada kapanmış'); } else if (e.err !== 'ayrildi') odaHata(e.err, kod); }
}
async function odaHata(neden, kod) {
  if (neden === 'uye') { await Net.retry(); dusmus = null; if (Net.state === 'var' && !Net.me) { if (await hesabaDon(true)) odayaGir(kod); return; } }
  if (['yukle', 'lobi', 'oyun'].includes(ekranAd)) ekran('ana'); const YENI = ['Yeni oda kur', 'yeni'], [b, y, ...t] = {
    dolu: ['Bu oda dolu', 'Bütün yataklar kapılmış. Kendi odanı kurup arkadaşlarını çağırabilirsin.', YENI], yok: ['Böyle bir oda yok', 'Oda kapanmış ya da kodda bir harf kaymış olabilir.', YENI, ['Kodu yeniden yaz', 'kod', KREM]], kapandi: ['Oda kapandı', 'Uzun süre kimse kalmayınca oda kendiliğinden kapanır.', YENI],
    atildin: ['Odadan çıkarıldın', 'Oda sahibi yerini boşalttı. Kendi odanı kurabilirsin.', YENI], baska: ['Oyun başka yerde açık', 'Başka bir sekmede ya da telefonda odaya girdin. Buradan devam etmek ister misin?', ['Buradan devam et', 'tekrar']], cok: ['Çok hızlı girip çıktın', 'Birkaç saniye bekleyip tekrar dene.', ['Tekrar dene', 'tekrar']], uye: ['Seni tanıyamadık', 'Sayfayı yenileyip tekrar dene.', ['Yenile', 'yenile']],
  }[neden] || ['Odaya bağlanılamadı', 'Bağlantın zayıf olabilir. Bir daha deneyelim.', ['Tekrar dene', 'tekrar']];
  const c = await sor(b, y, [...t, KAPAT]); if (c === 'yeni') { kapat('s-kod'); odaKur($('ana-basla')); } if (c === 'kod' && !acikMi('s-kod')) kodAc(); if (c === 'tekrar') odayaGir(kod); if (c === 'yenile') location.reload();
}
Net.on('odabitti', m => {
  sayimKapat(); serit(); if (ekranAd === 'oyun') { Oyun.stop(); macBitti(); } else if (ekranAd === 'son') { sonTuslar(); if (m.neden === 'kapandi' || m.neden === 'koptu') return; }
  hepsiniKapat(); ekran('ana'); odaHata(m.neden, m.code);
});

// --- lobi ---
let sonRol = null, bittiMi = false, rovans = false;
Net.on('oda', m => {
  if (m.st === 'oyun') return; // hemen ardından 'basla' gelir
  if (m.st === 'lobi') { sayimKapat(); if (ekranAd === 'oyun') { if (bittiMi) return; Oyun.stop(); macBitti(); } if (ekranAd === 'son' && !rovans) return rovansHazir(); }
  if (m.st === 'son' && ['oyun', 'son'].includes(ekranAd)) return;
  if (m.st === 'son' && !macSonu) { macSonu = setTimeout(() => { macSonu = 0; if (Net.room?.st === 'son' && !['oyun', 'son'].includes(ekranAd)) lobiAc(Net.room); }, 500); return; } // oynadıysak hemen ardından 'son' gelir, yeni geldiysek lobide bekleriz
  lobiAc(m);
});
let macSonu = 0;
function lobiAc(m) {
  rovans = false; lobiCiz(m); if (ekranAd !== 'lobi') { hepsiniKapat(); cagriKapat(); sonRol = null; ekran('lobi'); }
  const rol = m.you ? 'kid' : 'doc'; if (rol !== sonRol) { sonRol = rol; setTimeout(lobiNasil, 900); }
}
const lobiNasil = () => { if (ekranAd === 'lobi' && Net.room?.st === 'lobi' && !yigin.length && !cagri && !document.hidden) nasil(Net.room.you ? 'kid' : 'doc'); };
const iliski = id => id === Net.me?.id ? 'ben' : arkMi(id) ? 'ark' : Net.friends.giden.includes(id) ? 'giden' : 'yabanci';
function lobiCiz(m) {
  const sahibim = m.host === Net.me?.id, doktorum = m.you === 0, ch = m.slots[m.you]?.ch; $('lobi-kod').textContent = m.code;
  tazele($('lobi-servis'), m.slots.map((s, i) => ({ s, i })), o => o.i, ({ s, i }) => [s.ch, s.p, i === m.you, s.p?.id === m.host, s.p && iliski(s.p.id), ifadeler.get(i)?.n], o => koltuk(o.s, o.i, m));
  const ks = doktorum ? 'doc' : ch; if ($('lobi-kar')._s !== ks) { $('lobi-kar')._s = ks; dolu($('lobi-kar'), yuz(doktorum ? 5 : ch, 'mutlu', 46), h('span.met', null, h('b', null, doktorum ? 'Doktorsun' : NAMES[ch]), h('br'), doktorum ? 'Herkesi yatağına yolla, kaos dolmasın.' : PERKS[ch]), h('u', null, doktorum ? 'Nasıl?' : 'Değiştir')); }
  const g = $('lobi-gece'), gs = sahibim + '|' + m.night; if (g._s !== gs) {
    g._s = gs; g.classList.toggle('izle', !sahibim); sahibim ? g.setAttribute('role', 'radiogroup') : g.removeAttribute('role');
    dolu(g, sahibim ? NIGHTS.map((n, i) => h('button', { type: 'button', role: 'radio', tabIndex: i === m.night ? 0 : -1, 'aria-checked': String(i === m.night), 'aria-label': `${i + 1}. gece: ${n.title}`, tik: () => { Net.send({ t: 'gece', n: i }); depo.koy('nb-gece', i); } }, i + 1 + '. gece')) : `${m.night + 1}. gece: ${NIGHTS[m.night]?.title || ''}`);
  }
  const bos = m.slots.filter(s => !s.p).length, sahip = m.slots.find(s => s.p?.id === m.host)?.p; const bitti = m.st === 'son'; $('lobi-basla').hidden = !sahibim && !bitti; $('lobi-bekle').hidden = sahibim || bitti; $('lobi-basla').firstElementChild.textContent = bitti ? 'Rövanş' : 'Başla';
  $('lobi-bot').textContent = bitti ? 'Maç yeni bitti' : !bos ? 'Kadro tamam!' : bos === 4 ? 'Boş yerlere bot oturur' : bos + ' yere bot oturacak'; $('lobi-bekle').textContent = sahip?.on === 0 ? sahip.name + ' birazdan döner' : sahip ? sahip.name + ' başlatınca oyun açılacak' : 'Başlatması bekleniyor';
}
function koltuk(s, i, m) {
  const benim = i === m.you, p = s.p, masa = i === 0, av = masa ? 5 : s.ch, yer = masa ? 'Doktor masası' : NAMES[s.ch] + ' yatağı', boy = masa ? 160 : 140;
  const e = h('div.koltuk' + (masa ? '.doktor' : '') + (benim ? '.benim' : '') + (p ? '' : '.bot'), null, ifadeler.has(i) && h('p.balon.var', null, IFADE[ifadeler.get(i).e] || '')), altta = (...x) => h('div.altta', null, x);
  if (!p) { e.append(h('button.yer', { type: 'button', 'aria-label': yer + ' boş, arkadaşını çağır', tik: davetAc }, yatak(av, { mood: 'uyku', sinif: '.bosyer', boy }), artiDisk()), h('span.isim', null, ic('bot'), h('span', null, 'Bot')), altta(tus('cip', masa ? 'Doktor ol' : 'Buraya geç', () => Net.send({ t: 'otur', slot: i }), { 'aria-label': yer + ', buraya geç' }))); return e; }
  const kopuk = p.on === 0, r = iliski(p.id); e.append(h('button.yer', { type: 'button', 'aria-label': `${yer}: ${p.name}${benim ? ', sen' : ''}`, tik: () => !benim ? kisiAc(p) : masa ? nasil('doc', true) : karakterAc() }, yatak(av, { mood: kopuk ? 'uyku' : 'mutlu', sinif: kopuk ? '.los' : '', boy }), p.id === m.host && h('span.tac', { role: 'img', 'aria-label': 'Oda sahibi' }, ic('tac'))), h('span.isim', null, h('span', null, p.name)),
    altta(kopuk ? h('span.rol-yazi', null, 'Bağlantısı koptu') : r === 'yabanci' ? tus('cip', '+ arkadaş ekle', () => ekle(p.id), { 'aria-label': p.name + ' arkadaş ekle' }) : h('span.rol-yazi', null, benim ? (masa ? 'Sen, doktor' : 'Sen, ' + NAMES[s.ch]) : r === 'giden' ? 'İstek gönderildi' : masa ? 'Doktor' : NAMES[s.ch]))); return e;
}
$('lobi-kar').addEventListener('click', () => Net.room?.you === 0 ? nasil('doc', true) : karakterAc()); $('lobi-paylas').addEventListener('click', davetAc); $('lobi-cik').addEventListener('click', lobidenCik);
$('lobi-basla').addEventListener('click', () => { if (!Net.send({ t: Net.room?.st === 'son' ? 'rovans' : 'basla' })) tost('Bağlantı yenileniyor, bir saniye.'); });
async function lobidenCik() { if (Net.room?.slots.some(s => s.p && s.p.id !== Net.me?.id) && !await sor('Odadan çıkıyor musun?', 'Yerine bot oturur. Kodla geri dönebilirsin.', [['Çık', true, KIZIL], ['Kal', false, 'yazi-tus']])) return; Net.leave(); ekran('ana'); }
Net.on('ayrildi', () => { serit(); sayimKapat(); ifadeler.clear(); sonRol = null; if (acikMi('s-davet')) kapat('s-davet'); });
Net.on('err', m => { if (ekranAd !== 'oyun' || m.err === 'mac-koptu') tost(hataYazi(m), m.err === 'mac-koptu' ? 5 : 3); rovans = false; });
function karakterAc() {
  const m = Net.room, benimCh = m?.slots[m.you]?.ch; if (benimCh == null) return;
  dolu($('ka-liste'), NAMES.map((ad, i) => { const p = m.slots.find((s, j) => j && j !== m.you && s.p && s.ch === i)?.p; return h('button.karakter', { type: 'button', role: 'radio', 'aria-checked': String(i === benimCh), disabled: !!p, tik: () => { if (i !== benimCh) Net.send({ t: 'ch', ch: i }); kapat('s-karakter'); } }, yuz(i, 'mutlu', 62), h('div', null, h('b', null, ad), h('span', null, p ? p.name + ' bunu seçti' : `${PERKS[i]}. Tuzağı ${TUZAK[TRAPS[i]]}.`))); })); ac('s-karakter');
}
// hazır sözler
const ifadeler = new Map(); let ifadeN = 0, ifadeT = 0;
function ifadeKapat() { $('lobi-ifadeler').hidden = true; $('lobi-ifade').setAttribute('aria-expanded', 'false'); }
dolu($('lobi-ifadeler'), IFADE.map((y, e) => tus('soz', y, () => { if (Date.now() - ifadeT > 1200) { ifadeT = Date.now(); Net.send({ t: 'ifade', e }); } ifadeKapat(); })));
$('lobi-ifade').addEventListener('click', e => { const a = $('lobi-ifadeler').hidden; $('lobi-ifadeler').hidden = !a; e.currentTarget.setAttribute('aria-expanded', String(a)); if (a) $('lobi-ifadeler').firstChild.focus({ preventScroll: true }); });
document.addEventListener('click', e => { if (acikMi('lobi-ifadeler') && !e.target.closest('#lobi-ifadeler,#lobi-ifade')) ifadeKapat(); });
Net.on('ifade', m => { if (ekranAd !== 'lobi' || !Net.room) return; const n = ++ifadeN; ifadeler.set(m.slot, { e: m.e, n }); lobiCiz(Net.room); cal('ifade'); setTimeout(() => { if (ifadeler.get(m.slot)?.n !== n) return; ifadeler.delete(m.slot); if (Net.room && ekranAd === 'lobi') lobiCiz(Net.room); }, 2600); });

// --- 3-2-1 ve maç ---
let macOnline = false; const sayimKapat = () => { $('say').hidden = true; };
Net.on('say', m => {
  hepsiniKapat(); cagriKapat(); ifadeKapat(); tostSus(); const o = Net.room, s = $('say-n'); if (o && ekranAd !== 'lobi') { lobiCiz(o); ekran('lobi'); }
  $('say-rol').textContent = !o ? '' : o.you === 0 ? 'Bu gece doktor sensin' : 'Bu gece karakterin ' + NAMES[o.slots[o.you].ch]; s.textContent = m.n; s.classList.remove('vur'); s.offsetWidth; s.classList.add('vur'); $('say').hidden = false; cal('say');
});
function maca(basla, online) { sayimKapat(); hepsiniKapat(); cagriKapat(); tostSus(); macOnline = online; sonuc = null; bittiMi = false; ekran('oyun'); Net.social({ t: 'durum', on: 2 }); basla(); }
function macBitti() { Net.social({ t: 'durum', on: 1 }); muzik('menu'); }
Net.on('basla', m => { serit(); maca(() => Oyun.online(m), true); });
Net.on('kopma', () => serit('Bağlantı koptu, geri dönülüyor', ekranAd === 'oyun' ? null : 'Çık', () => { Net.leave(); ekran('ana'); }));
Net.on('baglandi', () => { serit(); if (ekranAd !== 'oyun') tost('Yeniden bağlandın'); });
Oyun.onEnd = r => sonucGeldi(r);
Oyun.onExit = () => { macBitti(); if (macOnline) { Net.leave(); ekran('ana'); } else tekAc(); };
// Maç sürerken sonucu Oyun gösterir (kapanış sahnesinden sonra); sonuç ekranında sayfa yenilendiyse doğrudan buradan kurulur
Net.on('son', m => { bittiMi = true; sonSlot = m.sonuc?.slots; if (ekranAd !== 'oyun' && ekranAd !== 'son') { macOnline = true; sonuc = null; sonucGeldi(m.sonuc); } });

// --- tek başına ---
let rol = depo.al('nb-rol') === 'kid' ? 'kid' : 'doc', tekCh = Math.min(4, +depo.al('nb-ch') || 0);
const enIyi = () => { try { return JSON.parse(depo.al('nobet1')) || {}; } catch { return {}; } };
const YILDIZ = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="${d ? '#ffc83d' : '#8a76b355'}" stroke="${d ? '#c27a12' : '#8a76b388'}" stroke-width="1.300" stroke-linejoin="round" d="${EK.yildiz}"/></svg>`;
function tekAc() { hepsiniKapat(); tekCiz(); ekran('tek'); }
function tekCiz() {
  const e = enIyi(), k = $('tek-kar'), kartlar = [['doc', 5, 'Doktor', 'Servisi sabaha çıkar'], ['kid', tekCh, 'Çocuk', 'Doktoru bezdir']];
  dolu($('tek-rol'), kartlar.map(([r, av, ad, y]) => h('button.rol', { type: 'button', role: 'radio', 'aria-checked': String(r === rol), tabIndex: r === rol ? 0 : -1, tik: () => { if (rol === r) return; rol = r; depo.koy('nb-rol', r); tekCiz(); } }, yatak(av, { boy: 140 }), h('b', null, ad), h('span', null, y))));
  if (rol === 'doc') dolu(k, h('p', null, 'Çocuğu yakala, derdini çöz, yatağına yolla. Kaos dolarsa başhekim gelir.')); else {
    const s = h('div.avatar-sira', { role: 'radiogroup', 'aria-label': 'Karakterin' }), y = h('p'), yaz = () => { y.textContent = `${NAMES[tekCh]}: ${PERKS[tekCh]}.`; }; yaz(); dolu(k, s, y);
    avatarSira(s, tekCh, i => { tekCh = i; depo.koy('nb-ch', i); yaz(); $('tek-rol').querySelector('[aria-checked=true] .yatak').replaceWith(yatak(i, { boy: 140 })); }, 5);
  }
  dolu($('tek-gece'), NIGHTS.map((n, i) => {
    const s = e[rol + i] || 0, sag = rol === 'doc' ? h('span.uc', { role: 'img', 'aria-label': s + ' yıldız' }) : h(s ? 'span.kazandi' : 'span', null, s ? 'Kazandın' : ''); if (rol === 'doc') sag.innerHTML = [1, 2, 3].map(j => YILDIZ(j <= s)).join('');
    return h('button.gece', { type: 'button', tik: () => tekBasla(i) }, h('strong', null, i + 1 + '. gece'), h('em', null, n.title), sag);
  }));
}
async function tekBasla(night) { await nasil(rol); maca(() => Oyun.solo({ role: rol, night, ch: tekCh }), false); }
document.querySelector('#e-tek .geri').addEventListener('click', () => ekran('ana')); $('tek-eriskin').textContent = 'Erişkin servisi: yakında';

// --- sonuç ---
let sonuc = null, sonSlot = null;
const SOZ = { docdoc: ['Sabah oldu!', ['Çay soğudu ama servis ayakta.', 'Herkes uyudu. Sen hariç.', 'Epikrizler hâlâ duruyor, sen de.']], dockids: ['Başhekim geldi!', ['Ve seni masanın altında buldu.', 'Tam da yastık kalesi kurulmuşken.', 'Terlik hâlâ havadaydı.']], kidkids: ['Servis sizin!', ['Doktor çayını bile içemedi.', 'Başhekimin kafasına bir terlik düştü.', 'Kimse uyumadı, herkes mutlu.']], kiddoc: ['Doktor kazandı', ['Herkes yatağında. Şimdilik.', 'Terlikler toplandı, rövanş yakın.', 'Bir gözün açık uyumak da sayılmıyor.']] };
const SAYI = { doc: [['calm', 'çocuk yatırdı'], ['fix', 'yeri topladı'], ['med', 'ilaç verdi'], ['rage', 'kez tepesi attı']], kid: [['prank', 'yaramazlık'], ['hit', 'isabet'], ['trap', 'tuzak'], ['free', 'kurtarma'], ['esc', 'kaçış'], ['spit', 'yutulmayan ilaç'], ['cry', 'ağlama']] };
const istatistik = p => SAYI[p.kim === 'doc' ? 'doc' : 'kid'].filter(([k]) => p.st?.[k] > 0).slice(0, p.kim === 'doc' ? 2 : 3).map(([k, y]) => p.st[k] + ' ' + y).join(', ') || 'Bu gece pek usluydu';
const kidMi = () => sonuc.me !== 'doc', kazandimMi = () => sonuc.win === (kidMi() ? 'kids' : 'doc');
function sonucGeldi(r) {
  if (!r) return; if (ekranAd === 'oyun') macBitti(); rovans = false; const you = Net.room?.you, tek = !macOnline; sonuc = { ...r, slots: r.slots || (tek ? null : sonSlot) }; if (tek) sonuc.me = r.me || rol; else sonuc.me = r.me || (you ? 'k' + (you - 1) : 'doc'); if (sonuc.me === 'kid') sonuc.me = 'k0';
  const kazandi = kazandimMi(), kid = kidMi(), [b, soz] = SOZ[(kid ? 'kid' : 'doc') + sonuc.win]; $('son-b').textContent = b; $('son-b').parentElement.classList.toggle('kotu', !kazandi); $('son-alt').textContent = tek && !kazandi && !kid && sonuc.tip ? 'İpucu: ' + sonuc.tip : sec(soz);
  $('son-yildiz').innerHTML = tek && !kid && kazandi ? [1, 2, 3].map(i => YILDIZ(i <= sonuc.stars)).join('') : '';
  if (tek && kazandi) { const e = enIyi(), k = (kid ? 'kid' : 'doc') + sonuc.night; e[k] = Math.max(e[k] || 0, kid ? 1 : sonuc.stars); depo.koy('nobet1', JSON.stringify(e)); }
  const y = sonuc.players.find(p => p.kim === sonuc.yildiz?.kim); $('son-kisi').hidden = !y; if (y) dolu($('son-kisi'), yatak(y.kim === 'doc' ? 5 : y.ch, { boy: 160 }), h('div.met', null, h('small', null, ic('tac'), 'Gecenin yıldızı'), h('strong', null, tek && y.kim === sonuc.me ? ben()?.name || y.name : y.name), h('span.un', null, `${sonuc.yildiz.unvan}: ${sonuc.yildiz.neden}`)));
  dolu($('son-liste')); sonListe(); sonTuslar(); $('son-kod').hidden = !(Net.me && Net.recovery && !depo.al('nb-kodgor')); ekran('son'); if (!tek && Net.room?.st === 'lobi') rovansHazir();
}
function sonListe() {
  const kimlik = kim => sonuc.slots?.[kim === 'doc' ? 0 : +kim.slice(1) + 1]?.p;
  tazele($('son-liste'), [...sonuc.players].sort((a, b) => b.puan - a.puan), p => p.kim, p => { const k = kimlik(p.kim); return [p, k && iliski(k.id)]; }, p => {
    const k = kimlik(p.kim), doktor = p.kim === 'doc', benim = p.kim === sonuc.me, rolu = doktor ? 'doktor' : p.name !== NAMES[p.ch] || benim ? NAMES[p.ch] : '';
    return h('li' + (benim ? '.benim' : ''), null, yuz(doktor ? 5 : p.ch, 'mutlu', 44), h('div', null, h('b', null, benim ? 'Sen' : p.name === 'Doktor' ? 'Doktor' : p.name, h('i', null, [p.name === 'Doktor' && !benim ? '' : rolu, !p.human && 'bot'].filter(Boolean).join(', '))), h('span.st', null, istatistik(p))),
      h('div.sag', null, k && iliski(k.id) === 'yabanci' && tus('tus deniz ufak', 'Ekle', () => ekle(k.id), { 'aria-label': p.name + ' arkadaş ekle' }), h('span.puan', null, p.puan)));
  });
}
function sonTuslar() {
  const T = [];
  if (macOnline && Net.room) T.push(tus('tus ana', 'Rövanş', () => { rovans = true; tostSus(); if (Net.room?.st === 'lobi') { sonRol = null; lobiCiz(Net.room); ekran('lobi'); lobiNasil(); } else if (!Net.send({ t: 'rovans' })) { rovans = false; tost('Bağlantı yenileniyor, bir saniye.'); } }));
  else if (macOnline) T.push(tus('tus ana', 'Yeni oda kur', e => odaKur(e.currentTarget)));
  else { const ileri = kazandimMi() && sonuc.night < 2; if (ileri) T.push(tus('tus ana', 'Sonraki gece', () => tekBasla(sonuc.night + 1))); T.push(tus(ileri ? 'tus krem' : 'tus ana', ileri ? 'Tekrar' : kazandimMi() ? 'Tekrar oyna' : 'Tekrar dene', () => tekBasla(sonuc.night))); }
  T.push(tus('tus mor', 'Menü', sondanCik)); dolu($('son-tuslar'), T);
}
function rovansHazir() { const t = $('son-tuslar').firstChild; if (t?.classList.contains('hazir')) return; sonTuslar(); $('son-tuslar').firstChild.classList.add('hazir'); tost('Rövanş kuruldu, seni bekliyorlar'); cal('davet'); }
function sondanCik() { if (macOnline) { Net.leave(); ekran('ana'); } else tekAc(); }
$('son-kod').append(h('b', null, 'Hesabını kaybetme'), 'Kurtarma kodunu bir yere yaz.'); $('son-kod').addEventListener('click', kurtarAc);

// --- ayarlar ---
const sesKoy = o => { try { Ses.set(o); } catch {} }, doluluk = e => e.style.setProperty('--dolu', e.value + '%');
function ayarAc() { let s = { muzik: .7, efekt: 1, titresim: true }; try { s = { ...s, ...Ses.get() }; } catch {} for (const [id, v] of [['ay-muzik', s.muzik], ['ay-efekt', s.efekt]].map(([i, v]) => [i, s.acik === false ? 0 : v])) { $(id).value = Math.round(v * 100); doluluk($(id)); } $('ay-titre').checked = !!s.titresim; for (const e of document.querySelectorAll('#s-ayar .uye')) e.hidden = !Net.me; if (Net.recovery) $('ay-kurtar').hidden = false; ac('s-ayar'); }
for (const id of ['ay-muzik', 'ay-efekt']) $(id).addEventListener('input', e => { doluluk(e.target); sesKoy({ acik: true, muzik: $('ay-muzik').value / 100, efekt: $('ay-efekt').value / 100 }); }); $('ay-efekt').addEventListener('change', () => cal('calm'));
$('ay-titre').addEventListener('change', e => { sesKoy({ titresim: e.target.checked }); if (e.target.checked) titre([60]); });
$('ay-profil').addEventListener('click', profilAc); $('ay-kurtar').addEventListener('click', kurtarAc);
$('ay-nasil').addEventListener('click', async () => { const r = await sor('Hangisini anlatalım?', '', [['Doktor', 'doc', 'tus genis deniz'], ['Çocuk', 'kid', 'tus genis pembe'], KAPAT]); if (r) nasil(r, true); });
$('ay-cikis').addEventListener('click', async () => { const c = await sor('Bu telefondan çıkılsın mı?', 'Geri dönmek için kurtarma kodun gerekir. Önce onu bir yere yaz.' + (Net.oldRecovery ? ' Önceki hesabının kodu da bu telefondan silinir.' : ''), [['Kodumu göster', 'kod'], ['Çık', 'cik', KIZIL], VAZGEC]); if (c === 'kod') return kurtarAc(); if (c !== 'cik') return; try { await Net.logout(); temizle(); } catch (e) { tost(hataYazi(e)); } });
$('ay-sil').addEventListener('click', async () => { if (!await sor('Hesabın silinsin mi?', 'Adın, arkadaş listen ve kurtarma kodun kalıcı olarak silinir. Geri alınamaz.', [['Hesabımı sil', true, KIZIL], VAZGEC])) return; try { await Net.remove(); temizle(); tost('Hesabın silindi'); } catch (e) { tost(hataYazi(e)); } });
function unutArkadas() { gorulen.clear(); cagrildi.clear(); secilen.clear(); ilkListe = true; }
function temizle() { unutArkadas(); $('hos-ad').value = ''; hosAc(); }
async function kurtarAc() { // önce oturuma bak: kod başka telefonda yenilendiyse bu telefonun oturumu kapanmıştır
  depo.koy('nb-kodgor', '1'); $('son-kod').hidden = true; kurtarCiz(true); ac('s-kurtar'); await Net.retry(); if (acikMi('s-kurtar')) kurtarCiz();
}
function kurtarCiz(bakiyor) {
  const k = Net.recovery, uye = Net.state === 'var' && !!Net.me, supheli = Net.doubt, goster = !!k && !bakiyor; $('ku-kod').hidden = !goster; $('ku-kopya').hidden = !goster || supheli; $('ku-kod').textContent = goster ? k : ''; $('ku-kod').classList.toggle('supheli', supheli);
  $('ku-yeni').hidden = bakiyor || !uye; $('ku-yeni').className = supheli ? 'tus genis' : 'yazi-tus'; $('ku-eski').hidden = bakiyor || !uye || !Net.oldRecovery;
  $('ku-yazi').textContent = bakiyor ? 'Kodun denetleniyor…' : !k ? 'Kodun bu telefonda kayıtlı değil. Bir yere yazdıysan hâlâ geçerli; kaybettiysen yenisini oluştur.' : supheli ? 'Son yenileme yarıda kaldı, bu kod artık çalışmayabilir. Yeni bir kod oluştur.'
    : !uye ? 'Şu an sunucuya soramadık. Kodunu başka telefonda yenilediysen bu kod geçersizdir.' : 'Telefon değiştirirsen ya da tarayıcı verilerin silinirse hesabını bu kodla geri alırsın. Kimseyle paylaşma.';
}
$('ku-eski').addEventListener('click', async e => { const t = e.currentTarget; if (await sor('Önceki hesabına dönülsün mü?', 'Şimdiki hesabının kodu bu telefonda durur, istersen geri dönersin.', [['Önceki hesabıma dön', true], VAZGEC])) calis(t, async () => { try { await Net.recover(Net.oldRecovery); hepsiniKapat(); unutArkadas(); ekran('ana'); anaCiz(); tost('Önceki hesabındasın'); } catch (err) { kurtarCiz(); tost(hataYazi(err)); } }); });
$('ku-kopya').addEventListener('click', () => kopyala(Net.recovery, 'Kod kopyalandı'));
$('ku-yeni').addEventListener('click', async e => { const t = e.currentTarget; if (await sor('Yeni kod oluşturulsun mu?', 'Eski kodun çalışmaz olur, öbür telefonlarda da oturumun kapanır.', [['Yeni kod oluştur', true], VAZGEC])) calis(t, async () => { try { await Net.newRecovery(); kurtarCiz(); tost('Yeni kodun hazır'); } catch (err) { kurtarCiz(); tost(hataYazi(err)); } }); });

// --- nasıl oynanır: rol başına üç kart, bir kez ---
const oy = (av, mood, stil, kucuk) => { const c = portre(av, mood, 136, null, 190); c.className = 'oyuncu' + (kucuk ? ' kucuk' : '') + (kucuk === 'ustte' ? ' ustte' : ''); Object.assign(c.style, stil); return c; };
const renkli = (e, c) => { e.style.setProperty('--c', c); return e; }, ikon = (ad, renk, stil) => { const e = renkli(h('span.na-ikon', null, ic(ad)), renk); Object.assign(e.style, stil); return e; }, orta = 'calc(50% - 31px)';
const NASIL = {
  doc: [['Yakala', 'Uyumayan çocuğun peşinden koş. Dokunman yeter; uzaksa Atıl tuşuna bas.', () => [oy(5, 'mutlu', { left: '2%' }), oy(0, 'saskin', { right: '4%' }, 1), ikon('atil', '#ff9f5c', { left: orta, top: '22px' })]],
    ['Derdini çöz', 'Yakaladığın çocuk derdini söyler. Üç seçenekten ona iyi geleni seç, yatağına dönsün.', () => [oy(1, 'uyku', {}, 'ustte'), h('div.na-secenek', null, [['melatonin', '#b79cff'], ['sohbet', '#ff7a9c'], ['oyun', '#ffc83d']].map(([a, c]) => renkli(h('span', null, ic(a)), c)))]],
    ['Sinirini koru', 'Televizyon ve telefon kaosu büyütür: yanına git, çıkan tuşa bas. Sinirin dolarsa tepen atar!', () => [oy(3, 'saskin', { left: '0' }, 1), oy(5, 'kizgin', { left: '0', right: '0', margin: '0 auto' }), oy(2, 'saskin', { right: '0' }, 1)]]],
  kid: [['Ortalığı karıştır', 'İşaretli yere git, çıkan tuşa bas ve bitene kadar kıpırdama. Ağla tuşu da kaosu büyütür. Çubuk dolarsa kazanırsınız!', () => [oy(2, 'mutlu', { left: '3%' }), oy(4, 'mutlu', { right: '5%' }, 1), ikon('tamam', '#ffc83d', { left: orta, top: '22px' })]],
    ['Doktordan kaç', 'Yakalanırsan hızlı hızlı bas, çırpın. Arkadaşın doktoru terlikle vurursa çok daha çabuk kurtulursun.', () => [oy(5, 'kizgin', { left: '2%' }), oy(0, 'saskin', { right: '4%' }, 1), ikon('firlat', '#ff7a9c', { left: orta, top: '22px' })]],
    ['Tuzak kur', 'Koridora sabun, araba, ördek bırak. Doktor basınca kayar, sen de gülersin.', () => [ikon('sabun', '#5fd6ee', { left: '8%', bottom: '18px' }), oy(5, 'saskin', { left: '0', right: '0', margin: '0 auto' }), ikon('ordek', '#ffc83d', { right: '8%', bottom: '18px' })]]],
};
let naRol = 'doc', naI = 0, naBitti = null;
function nasil(r, zorla) { if (!zorla && depo.al('nb-nasil-' + r)) return Promise.resolve(); naSon(); return new Promise(ok => { naRol = r; naI = 0; naBitti = ok; naCiz(); ac('s-nasil'); }); }
function naCiz() { const L = NASIL[naRol], [b, y, r] = L[naI], son = naI === L.length - 1; $('na-b').textContent = b; $('na-yazi').textContent = y; dolu($('na-resim'), r()); dolu($('na-nokta'), L.map((_, i) => h(i === naI ? 'i.su' : 'i'))); $('na-ileri').textContent = son ? 'Tamam' : 'Devam'; $('na-gec').style.visibility = son ? 'hidden' : ''; }
function naSon() { const f = naBitti; if (!f) return; naBitti = null; depo.koy('nb-nasil-' + naRol, '1'); f(); }
$('na-gec').addEventListener('click', () => kapat('s-nasil')); $('na-ileri').addEventListener('click', () => { if (naI < NASIL[naRol].length - 1) { naI++; naCiz(); } else kapat('s-nasil'); });

// --- sunucu durumu, sürüm ---
let yeniSurum = false; function surumSerit() { serit('Oyunun yeni sürümü hazır', 'Yenile', () => location.reload(), true); }
Net.on('surum', () => { yeniSurum = true; if (ekranAd === 'ana') surumSerit(); });
Net.on('sunucu', async d => { if (d === 'var' && !Net.me && !['hos', 'yukle', 'oyun'].includes(ekranAd)) { await hesabaDon(); } if (ekranAd === 'ana') anaCiz(); });
Net.on('baskasekme', acik => { if (acik && ekranAd !== 'oyun') tost('Oyun başka sekmede açıldı'); if (ekranAd === 'ana') anaCiz(); });
Net.on('me', m => { if (ekranAd === 'ana') anaCiz(); if (m && acikMi('s-kurtar')) kurtarCiz(); });

// --- sabit simgeler ---
$('ana-yatak').before(document.querySelector('.pencere').cloneNode(true));
for (const [id, s, y] of [['ana-ayar', 'ayar'], ['ana-ark', 'arkadas'], ['ana-gonder', 'paylas', 'Arkadaşına gönder'], ['lobi-cik', 'geri'], ['lobi-paylas', 'paylas', 'Çağır'], ['lobi-ifade', 'sohbet'], ['ar-paylas', 'paylas', 'Linkimi gönder'], ['da-paylas', 'paylas', 'Link gönder'], ['da-kopya', 'kopyala', 'Kopyala'], ['ku-kopya', 'kopyala', 'Kodu kopyala'], ['say-cevir', 'cevir', 'Telefonu yan çevir'], ['ay-profil', 'kalem', 'Adım ve karakterim'], ['ay-nasil', 'soru', 'Nasıl oynanır?'], ['ay-kurtar', 'anahtar', 'Kurtarma kodum'], ['ay-cikis', 'cikis', 'Bu telefondan çık'], ['ay-sil', 'cop', 'Hesabımı sil']]) dolu($(id), ic(s), y);
document.querySelector('#e-tek .geri').append(ic('geri')); $('da-wa').textContent = 'WhatsApp'; $('ku-eski').textContent = 'Önceki hesabıma dön';
document.addEventListener('contextmenu', e => { if (!e.target.closest('input,.kod-goster,#ar-benim')) e.preventDefault(); });

// Klavye açılınca sayfa ve form onun üstünde kalsın (telefonlar yalnız görünen alanı küçültür)
const vv = window.visualViewport; if (vv) vv.addEventListener('resize', () => {
  const k = Math.round(innerHeight - vv.height * vv.scale), a = document.activeElement; kok.style.setProperty('--klavye', (k > 120 ? k : 0) + 'px'); if (k > 120 && a?.matches('input')) setTimeout(() => a.scrollIntoView({ block: 'center' }), 60);
});

// --- açılış ---
async function hedefeGit() { // linkle gelen doğrudan odaya ya da arkadaşlığa, sayfayı yenileyen odasına
  const hd = window.NOBET?.hedef, kod = hd ? hd.kod : Net.pending; if (window.NOBET) window.NOBET.hedef = null; if (hd) history.replaceState(null, '', document.baseURI); if (!kod) return false;
  if (hd?.tur === 'e') { ekran('ana'); if (await cevrimici()) ekle(kod); return true; }
  if (Net.state !== 'var') { ekran('ana'); if (!hd) return true; } await odayaGir(kod, !hd); return true;
}
(async () => {
  if (Net.last && !window.NOBET?.hedef && !Net.pending) ekran('ana'); // bilinen oyuncu beklemez
  await Net.ready; if (Net.state === 'var' && !Net.me && !await hesabaDon()) return;
  if (!Net.me && !Net.last) return hosAc();
  if (!await hedefeGit() && ekranAd === 'yukle') ekran('ana');
})();
window.Ekran = { get ad() { return ekranAd; }, ekran, ac, kapat, tost };
})();
