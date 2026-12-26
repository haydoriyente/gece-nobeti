// Ekranlar: giriş, ana ekran, lobi, sonuç, sayfalar.
// Başka kişiden gelen her metin düğüm olarak eklenir; HTML olarak yalnız bu dosyadaki sabit çizimler basılır.
(() => {
'use strict';
if (window.NOBET?.gidiyor) return;
const $ = id => document.getElementById(id), kok = document.body;
const { NAMES, PERKS, NIGHTS, TRAPS } = NobetSim, IFADE = NobetNet.EMOTES;
const TUZAK = { araba: 'oyuncak araba', sabun: 'sabun', ordek: 'ördek' };
const OFKELI = ['YATAAAĞAAA!', 'Kim kaydırdı bu sabunu?!', 'Saat kaç, haberiniz var mı?!', 'Epikriz bekliyor!', 'O terlik kimin?!'];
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
const ic = ad => { const s = h('span.ic', { 'aria-hidden': 'true' }); s.innerHTML = Simge.svg(ad); return s; };

// --- karakterler: hazır görseller, çerçevesiz ---
function kar(av, hal = 'mutlu', buyuk) { // görsel inmezse önce küçüğü, o da yoksa sade siluet
  const g = h('img.kar', { alt: '', width: 320, height: 320, draggable: false, decoding: 'async' }), sira = [Simge.kar(av, hal), Simge.yedek(av, hal)]; if (buyuk) sira.unshift(sira[0].replace('.webp', '@2x.webp'));
  g.onerror = () => { const s = sira.shift(); if (s) g.src = s; else g.onerror = null; }; g.src = sira.shift(); return g;
}
const dr = av => av === 5 ? '.dr' : ''; // doktor çocuklardan bir baş uzun, kadrajı ayrı
const figur = (av, { hal, sinif = '', buyuk } = {}) => h('span.figur' + dr(av) + sinif, null, kar(av, hal, buyuk)); // ayakta duran karakter; .isikta: zemini aydınlık, .los: karanlıkta
const ofkeli = () => { const r = new Image(); r.src = Simge.gorsel('kar/ofke.webp'); r.className = 'kar'; r.alt = ''; r.draggable = false; r.width = r.height = 900; r.onerror = () => { r.onerror = null; r.src = Simge.kar(5, 'kizgin'); }; return h('span.figur.ofkeli', null, r); }; // açılışın kahramanı
const yuz = (av, hal) => h('span.yuz' + dr(av), null, kar(av, hal)); // yuvarlak küçük portre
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
  if (['ana', 'tek', 'lobi'].includes(ad)) Oyun.hazirla();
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
const KIZIL = 'tus genis kizil', KREM = 'tus genis ikinci', VAZGEC = ['Vazgeç', false, 'yazi-tus'], KAPAT = ['Kapat', false, 'yazi-tus'];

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
  dolu(kap, Array.from({ length: adet }, (_, i) => h('button.avatar', { type: 'button', role: 'radio', 'aria-label': i === 5 ? 'Doktor' : NAMES[i], tik: () => { sec(i); degisti(i); } }, figur(i)))); sec(secili);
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
  dolu($('hos-yatak'), ofkeli()); avatarSira($('hos-av'), hosAv, i => { hosAv = i; });
  $('hos-cagri').hidden = !hd && !cikmis; $('hos-cagri').textContent = cikmis ? 'Bu telefonda oturumun kapanmış. Hesabına dönmek için aşağıdan Hesabım var de.' : hd?.tur === 'o' ? 'Seni nöbete bekliyorlar.' : 'Arkadaşın seni listesine ekliyor.';
  $('hos-basla').textContent = hd?.tur === 'o' ? 'Odaya gir' : 'Başla'; $('hos-kod').hidden = Net.state === 'yok'; notYaz('hos-not', '2-12 karakter. Gerçek adın gerekmez.'); hepsiniKapat(); ekran('hos');
}
$('hos-form').addEventListener('submit', e => { e.preventDefault(); calis($('hos-basla'), async () => { if (navigator.cookieEnabled === false) return notYaz('hos-not', 'Tarayıcın çerezleri engelliyor. Ayarlardan izin ver ya da linki Safari veya Chrome ile aç.', true); notYaz('hos-not', 'Giriliyor…'); await Promise.race([Net.ready, new Promise(r => setTimeout(r, 6000))]); if (!await adKaydet('hos-ad', 'hos-not', hosAv)) return; document.activeElement?.blur(); if (!await hedefeGit()) ekran('ana'); }); });
// Giriş sayfasında bir şey ters giderse oyuncu nedenini görsün, bize de söyleyebilsin
const aksilik = m => { if (ekranAd === 'hos' && m) notYaz('hos-not', 'Bir sorun çıktı, sayfayı yenile. Kod: ' + String(m).slice(0, 90), true); };
addEventListener('error', e => aksilik(e.message)); addEventListener('unhandledrejection', e => aksilik(e.reason?.err || e.reason?.message));
function girisAc(not = 'Eski telefonunda Ayarlar bölümünde yazıyor.') { const k = Net.oldRecovery; $('gi-kod').value = k || ''; $('gi-kod').removeAttribute('aria-invalid'); notYaz('gi-not', k ? 'Bu telefonda duran önceki hesabının kodu. Başka kodun varsa onu yaz.' : not); ac('s-giris', 'gi-kod'); }
$('hos-kod').addEventListener('click', () => girisAc());
$('gi-form').addEventListener('submit', e => { e.preventDefault(); const k = $('gi-kod').value.trim(); if (!k) return $('gi-kod').focus(); calis($('gi-form').lastElementChild, async () => {
  try { await Net.ready; await Net.recover(k); $('gi-kod').value = ''; kapat('s-giris'); if (!await hedefeGit()) ekran('ana'); tost('Tekrar hoş geldin!'); } catch (err) { yanlis('gi-kod', 'gi-not', hataYazi(err)); } }); });
let prAv = 0;
function profilAc() { const b = ben(); if (!b) return; prAv = b.av; $('pr-ad').value = b.name; $('pr-ad').removeAttribute('aria-invalid'); notYaz('pr-not', '2-12 karakter. Arkadaşların bu adı görür.'); avatarSira($('pr-av'), prAv, i => { prAv = i; }); ac('s-profil'); }
$('pr-form').addEventListener('submit', e => { e.preventDefault(); calis($('pr-form').lastElementChild, async () => { if (await adKaydet('pr-ad', 'pr-not', prAv)) { kapat('s-profil'); if (ekranAd === 'ana') anaCiz(); tost('Kaydedildi'); } }); });

// --- paylaşım ---
const link = (tur, kod) => new URL(tur + '/' + kod, document.baseURI).href;
const ODA_YAZI = 'MANIGHT oynuyoruz, bir yatak boş kaldı. Uyumaya değil, doktoru yormaya gel.', EKLE_YAZI = 'MANIGHT oynuyorum, beni ekle. Doktor ben olursam kaçacak yer ara.';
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
  if ($('ana-ben')._s !== s) { $('ana-ben')._s = s; dolu($('ana-ben'), yuz(b.av), h('span', null, b.name)); dolu($('ana-yatak'), ofkeli()); $('ana-yatak').setAttribute('aria-label', 'Tepesi atmış doktor, dokununca bağırır'); }
  for (const id of secilen) if (!f.list.some(a => a.id === id && a.on === 1)) secilen.delete(id);
  if (Net.elsewhere) secilen.clear(); const on = Net.elsewhere ? 0 : f.list.filter(a => a.on === 1).length, n = secilen.size, r = f.istek.length; dolu($('ark-b'), 'Arkadaşların', on > 0 && h('small', null, n ? '' : on > 1 ? on + ' kişi uyanık, dokun ve seç' : '1 kişi uyanık, dokun ve seç'));
  tazele($('ana-serit'), Net.elsewhere ? [{ id: 'bos' }] : [{ id: '+' }, ...sirali(f.list), ...(f.list.length ? [] : [{ id: 'bos' }])], a => a.id, a => a.id === 'bos' ? [Net.state, !!Net.me, Net.elsewhere] : [a.name, a.av, a.on, secilen.has(a.id)], a => a.id === '+' ? ekleYatak() : a.id === 'bos' ? bosSerit() : arkYatak(a));
  $('ana-alt-yazi').textContent = !n ? '' : n > 4 ? '4 yatak var, ilk gelen kapar' : n === 1 ? f.list.find(a => secilen.has(a.id)).name + ' çağrılacak' : n + ' arkadaşın çağrılacak';
  dolu($('ana-ark'), ic('arkadas'), r > 0 && h('span.rozet', null, r)); $('ana-ark').setAttribute('aria-label', r ? `Arkadaşlar, ${r} yeni istek` : 'Arkadaşlar');
}
function ekleYatak() {
  return h('div', { role: 'listitem' }, h('button.ayatak', { type: 'button', tik: arkAc, 'aria-label': 'Arkadaş ekle' }, h('span.figur.bosta', null, artiDisk()), h('b', null, 'Ekle'), h('i', null, 'Arkadaş')));
}
function bosSerit() {
  if (Net.elsewhere) return h('div.serit-bos.genis', { role: 'listitem' }, h('span', null, 'Oyun başka sekmede açık. Davetler oraya gidiyor.'), tus('tus ikinci ufak', 'Burada kullan', () => Net.useHere()));
  const hesap = Net.state === 'var' && !Net.me, yazi = hesap ? 'Hesabına ulaşamadık. Dönünce arkadaşların burada görünür.' : { yok: 'Çevrimiçi oyun henüz bağlı değil. Bağlanınca arkadaşların burada yatacak.', koptu: 'Sunucuya ulaşılamıyor. Bağlanınca arkadaşların burada görünür.' }[Net.state] || 'Yataklar boş. Arkadaşını ekle, uyanıkken burada görürsün.';
  return h('div.serit-bos', { role: 'listitem' }, yazi, (hesap || Net.state === 'koptu') && tus('yazi-tus', 'Tekrar dene', e => hesap ? hesabaDon() : calis(e.currentTarget, () => Net.retry())));
}
function arkYatak(a) {
  const s = secilen.has(a.id), b = h('button.ayatak', { type: 'button', 'aria-label': `${a.name}, ${DURUM_UZUN[a.on]}` + (a.on === 1 ? ', oyuna çağırmak için seç' : ''), 'aria-pressed': a.on === 1 ? String(s) : null, tik: () => { if (a.on !== 1) return kisiAc(a); s ? secilen.delete(a.id) : secilen.add(a.id); anaCiz(); } },
    figur(a.av, { hal: ['uyku', 'mutlu', 'saskin'][a.on], sinif: ['.los', '.isikta', ''][a.on] }), h('span.secim', { 'aria-hidden': 'true' }, ic('tamam')), h('b', null, a.name), h('i', null, DURUM[a.on]));
  return h('div', { role: 'listitem' }, b);
}
let balonZ = 0;
$('ana-yatak').addEventListener('click', () => { const k = $('ana-balon'); k.textContent = sec(OFKELI); k.classList.add('var'); clearTimeout(balonZ); const f = $('ana-yatak').firstChild; f.classList.remove('zipla'); f.offsetWidth; f.classList.add('zipla'); balonZ = setTimeout(() => k.classList.remove('var'), 2200); });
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
  const y = h('span.portre', null, yuz(a.av, a.on === 0 ? 'uyku' : 'mutlu'), a.on != null && h('span.nokta.n' + a.on));
  return h('li.kisi' + (a.on === 0 ? '.uyur' : ''), null, y, h('div.met', null, h('b', null, a.name), h('span', null, alt ?? DURUM_UZUN[a.on] ?? '')), h('div.sag', null, sag));
}
async function arkAc() { if (!await cevrimici()) return; Net.useHere(); notYaz('ar-not', ''); $('ar-kod').value = ''; $('ar-kod').removeAttribute('aria-invalid'); $('ar-benim').textContent = Net.me.id; arkCiz(); ac('s-ark'); }
function arkCiz() {
  const f = Net.friends; $('ar-istek').hidden = !f.istek.length;
  tazele($('ar-istekler'), f.istek, a => a.id, a => [a.name, a.av], a => kisiSatir(a, [tus('tus ikinci ufak', 'Kabul et', () => { Net.social({ t: 'kabul', id: a.id }); tost(a.name + ' artık arkadaşın'); }, { 'aria-label': a.name + ' isteğini kabul et' }), h('button.diger', { type: 'button', 'aria-label': a.name + ' isteğini sil', tik: () => Net.social({ t: 'ret', id: a.id }) }, ic('kapat'))], 'Seni ekledi'));
  $('ar-say').textContent = f.list.length ? f.list.length + ' arkadaşın var' : 'Henüz arkadaşın yok';
  tazele($('ar-liste'), f.list.length ? sirali(f.list) : [{ id: 'bos' }], a => a.id, a => [a.name, a.av, a.on, !!Net.room], a => a.id === 'bos' ? h('li.bos-yazi', null, 'Linkini gönder. Açan kişi sana istek yollar, sen de kabul edersin.') : kisiSatir(a, [a.on === 1 && tus('tus ikinci ufak', 'Çağır', e => oyunaCagir(a, e.currentTarget), { 'aria-label': a.name + ' oyuna çağır' }), h('button.diger', { type: 'button', 'aria-label': a.name + ' için seçenekler', tik: () => kisiAc(a) }, ic('diger'))]));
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
  $('ki-b').textContent = a.name; dolu($('ki-yatak'), figur(a.av, { hal: on === 0 ? 'uyku' : 'mutlu', sinif: on === 0 ? '.los' : '.isikta' })); $('ki-durum').textContent = ark ? DURUM_UZUN[on] : odada ? 'Bu odada' : '';
  if (f.istek.some(x => x.id === a.id)) t('tus genis', 'tamam', 'İsteği kabul et', () => son({ t: 'kabul' }));
  else if (!ark && f.giden.includes(a.id)) T.push(h('p.bos-yazi', null, 'İstek gönderildi, kabul etmesi bekleniyor.'));
  else if (!ark) t('tus genis', 'arkadas', 'Arkadaş ekle', () => { ekle(a.id); kapat('s-kisi'); });
  else if (!odada && on === 1) t('tus genis', 'arkadas', 'Oyuna çağır', e => oyunaCagir(a, e.currentTarget));
  else if (!odada) t('tus genis', 'paylas', 'Oyun linki gönder', e => Net.room ? (kapat('s-kisi'), odaLinki()) : odaKur(e.currentTarget, { gonder: true }));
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
  tazele($('da-liste'), L, a => a.id, a => [a.name, a.av, a.on, yeniCagri(a.id), cagrildi.has(a.id)], a => { const y = yeniCagri(a.id); return kisiSatir(a, a.on === 1 ? tus('tus ikinci ufak', y ? 'Çağrıldı' : cagrildi.has(a.id) ? 'Tekrar çağır' : 'Çağır', () => { cagir(a.id); davetCiz(); }, { disabled: y, 'aria-label': a.name + (y ? ' çağrıldı' : ' oyuna çağır') }) : a.on === 0 && tus('tus ikinci ufak', 'Link gönder', odaLinki, { 'aria-label': a.name + ' için link gönder' })); });
}
$('da-paylas').addEventListener('click', odaLinki); $('da-kopya').addEventListener('click', () => kopyala(link('o', Net.room.code), 'Link kopyalandı'));
Net.on('davetret', m => { if (ekranAd !== 'oyun') tost((m.name || 'Arkadaşın') + ' şimdi gelemiyor'); });

// --- gelen davet: maç dışında her yerde açılır, 15 sn sonra kendiliğinden kapanır ---
let cagri = null, cagriZ = 0; const CAGRI_SN = 15;
const BASLIK = document.title; function cagriKapat() { clearInterval(cagriZ); cagri = null; $('cagri').hidden = true; document.title = BASLIK; }
Net.on('davet', m => {
  if (ekranAd === 'oyun' || acikMi('say') || Net.room?.code === m.room) return; cagriKapat(); cagri = m; $('ca-ad').textContent = m.from.name; document.title = m.from.name + ' seni çağırıyor'; dolu($('ca-resim'), figur(m.from.av)); $('cagri').hidden = false;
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
  if (['yukle', 'hos', 'lobi', 'oyun'].includes(ekranAd)) ekran('ana'); const YENI = ['Yeni oda kur', 'yeni'], [b, y, ...t] = {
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
  const ks = doktorum ? 'doc' : ch; if ($('lobi-kar')._s !== ks) { $('lobi-kar')._s = ks; dolu($('lobi-kar'), yuz(doktorum ? 5 : ch), h('span.met', null, h('b', null, doktorum ? 'Doktorsun' : NAMES[ch]), h('span.tanim', null, doktorum ? 'Herkesi yatağına yolla, kaos dolmasın.' : PERKS[ch])), h('u', null, doktorum ? 'Nasıl?' : 'Değiştir')); }
  const g = $('lobi-gece'), gs = sahibim + '|' + m.night; if (g._s !== gs) {
    g._s = gs; g.classList.toggle('izle', !sahibim); sahibim ? g.setAttribute('role', 'radiogroup') : g.removeAttribute('role');
    dolu(g, sahibim ? NIGHTS.map((n, i) => h('button', { type: 'button', role: 'radio', tabIndex: i === m.night ? 0 : -1, 'aria-checked': String(i === m.night), 'aria-label': `${i + 1}. gece: ${n.title}`, tik: () => { Net.send({ t: 'gece', n: i }); depo.koy('nb-gece', i); } }, i + 1 + '. gece')) : `${m.night + 1}. gece: ${NIGHTS[m.night]?.title || ''}`);
  }
  const bos = m.slots.filter(s => !s.p).length, sahip = m.slots.find(s => s.p?.id === m.host)?.p; const bitti = m.st === 'son'; $('lobi-basla').hidden = !sahibim && !bitti; $('lobi-bekle').hidden = sahibim || bitti; $('lobi-basla').firstElementChild.textContent = bitti ? 'Rövanş' : 'Başla';
  $('lobi-bot').textContent = bitti ? 'Maç yeni bitti' : !bos ? 'Kadro tamam' : bos === 4 ? 'Boş yerlere bot oturur' : bos + ' yere bot oturacak'; $('lobi-bekle').textContent = sahip?.on === 0 ? sahip.name + ' birazdan döner' : sahip ? sahip.name + ' başlatınca oyun açılacak' : 'Başlatması bekleniyor';
}
function koltuk(s, i, m) {
  const benim = i === m.you, p = s.p, masa = i === 0, av = masa ? 5 : s.ch, yer = masa ? 'Doktor masası' : NAMES[s.ch] + ' yatağı';
  const e = h('div.koltuk' + (masa ? '.doktor' : '') + (benim ? '.benim' : '') + (p ? '' : '.bot'), null, ifadeler.has(i) && h('p.balon.var', null, IFADE[ifadeler.get(i).e] || '')), altta = (...x) => h('div.altta', null, x);
  if (!p) { e.append(h('button.yer', { type: 'button', 'aria-label': yer + ' boş, arkadaşını çağır', tik: davetAc }, figur(av, { hal: 'uyku', sinif: '.los' }), artiDisk()), h('span.isim', null, ic('bot'), h('span', null, 'Bot')), altta(tus('cip', masa ? 'Doktor ol' : 'Buraya geç', () => Net.send({ t: 'otur', slot: i }), { 'aria-label': yer + ', buraya geç' }))); return e; }
  const kopuk = p.on === 0, r = iliski(p.id); e.append(h('button.yer', { type: 'button', 'aria-label': `${yer}: ${p.name}${benim ? ', sen' : ''}`, tik: () => !benim ? kisiAc(p) : masa ? nasil('doc', true) : karakterAc() }, figur(av, { hal: kopuk ? 'uyku' : 'mutlu', sinif: kopuk ? '.los' : '.isikta' })), h('span.isim', null, p.id === m.host && h('span.ic.tac', { role: 'img', 'aria-label': 'Oda sahibi' }, ic('tac')), h('span', null, p.name)),
    altta(kopuk ? h('span.rol-yazi', null, 'Bağlantısı koptu') : r === 'yabanci' ? tus('cip', 'Arkadaş ekle', () => ekle(p.id), { 'aria-label': p.name + ' arkadaş ekle' }) : h('span.rol-yazi', null, benim ? (masa ? 'Sen, doktor' : 'Sen, ' + NAMES[s.ch]) : r === 'giden' ? 'İstek gönderildi' : masa ? 'Doktor' : NAMES[s.ch]))); return e;
}
$('lobi-kar').addEventListener('click', () => Net.room?.you === 0 ? nasil('doc', true) : karakterAc()); $('lobi-paylas').addEventListener('click', davetAc); $('lobi-cik').addEventListener('click', lobidenCik);
$('lobi-basla').addEventListener('click', () => { if (!Net.send({ t: Net.room?.st === 'son' ? 'rovans' : 'basla' })) tost('Bağlantı yenileniyor, bir saniye.'); });
async function lobidenCik() { if (Net.room?.slots.some(s => s.p && s.p.id !== Net.me?.id) && !await sor('Odadan çıkıyor musun?', 'Yerine bot oturur. Kodla geri dönebilirsin.', [['Çık', true, KIZIL], ['Kal', false, 'yazi-tus']])) return; Net.leave(); ekran('ana'); }
Net.on('ayrildi', () => { serit(); sayimKapat(); ifadeler.clear(); sonRol = null; if (acikMi('s-davet')) kapat('s-davet'); });
Net.on('err', m => { if (ekranAd !== 'oyun' || m.err === 'mac-koptu') tost(hataYazi(m), m.err === 'mac-koptu' ? 5 : 3); rovans = false; });
function karakterAc() {
  const m = Net.room, benimCh = m?.slots[m.you]?.ch; if (benimCh == null) return;
  dolu($('ka-liste'), NAMES.map((ad, i) => { const p = m.slots.find((s, j) => j && j !== m.you && s.p && s.ch === i)?.p; return h('button.karakter', { type: 'button', role: 'radio', 'aria-checked': String(i === benimCh), disabled: !!p, tik: () => { if (i !== benimCh) Net.send({ t: 'ch', ch: i }); kapat('s-karakter'); } }, figur(i, { sinif: i === benimCh ? '.isikta' : '' }), h('div.met', null, h('b', null, ad), h('span', null, p ? p.name + ' bunu seçti' : `${PERKS[i]}. Tuzağı ${TUZAK[TRAPS[i]]}.`))); })); ac('s-karakter');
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
  $('say-rol').textContent = !o ? '' : o.you === 0 ? 'Bu gece doktor sensin' : 'Bu gece karakterin ' + NAMES[o.slots[o.you].ch]; s.textContent = m.n; $('say').dataset.n = m.n; s.classList.remove('vur'); s.offsetWidth; s.classList.add('vur'); $('say').hidden = false; cal('say');
});
function maca(basla, online) { sayimKapat(); hepsiniKapat(); cagriKapat(); tostSus(); macOnline = online; sonuc = null; bittiMi = false; ekran('oyun'); Net.social({ t: 'durum', on: 2 }); basla(); }
function macBitti() { Net.social({ t: 'durum', on: 1 }); muzik('menu'); }
Net.on('basla', m => { serit(); maca(() => Oyun.online(m), true); });
Net.on('kopma', () => ekranAd === 'oyun' ? null : serit('Bağlantı koptu, geri dönülüyor', 'Çık', () => { Net.leave(); ekran('ana'); }));
Net.on('baglandi', () => { serit(); if (ekranAd !== 'oyun') tost('Yeniden bağlandın'); });
Oyun.onEnd = r => sonucGeldi(r);
Oyun.onExit = () => { macBitti(); if (macOnline) { Net.leave(); ekran('ana'); } else tekAc(); };
// Maç sürerken sonucu Oyun gösterir (kapanış sahnesinden sonra); sonuç ekranında sayfa yenilendiyse doğrudan buradan kurulur
Net.on('son', m => { bittiMi = true; sonSlot = m.sonuc?.slots; if (ekranAd !== 'oyun' && ekranAd !== 'son') { macOnline = true; sonuc = null; sonucGeldi(m.sonuc); } });

// --- tek başına ---
let rol = depo.al('nb-rol') === 'kid' ? 'kid' : 'doc', tekCh = Math.min(4, +depo.al('nb-ch') || 0);
const enIyi = () => { try { return JSON.parse(depo.al('nobet1')) || {}; } catch { return {}; } };
const YILDIZ = d => Simge.svg('yildiz').replace('<svg', d ? '<svg' : '<svg class="sonuk"');
function tekAc() { hepsiniKapat(); tekCiz(); ekran('tek'); }
function tekCiz() {
  const e = enIyi(), k = $('tek-kar'), kartlar = [['doc', 5, 'Doktor', 'Servisi sabaha çıkar'], ['kid', tekCh, 'Çocuk', 'Doktoru bezdir']];
  dolu($('tek-rol'), kartlar.map(([r, av, ad, y]) => h('button.rol', { type: 'button', role: 'radio', 'aria-checked': String(r === rol), tabIndex: r === rol ? 0 : -1, tik: () => { if (rol === r) return; rol = r; depo.koy('nb-rol', r); tekCiz(); } }, figur(av, { sinif: r === rol ? '.isikta' : '.los' }), h('b', null, ad), h('span', null, y))));
  if (rol === 'doc') dolu(k, h('p', null, 'Çocuğu yakala, derdini çöz, yatağına yolla. Kaos dolarsa başhekim gelir.')); else {
    const s = h('div.avatar-sira', { role: 'radiogroup', 'aria-label': 'Karakterin' }), y = h('p'), yaz = () => { y.textContent = `${NAMES[tekCh]}: ${PERKS[tekCh]}.`; }; yaz(); dolu(k, s, y);
    avatarSira(s, tekCh, i => { tekCh = i; depo.koy('nb-ch', i); yaz(); $('tek-rol').querySelector('.rol[aria-checked=true] .figur').replaceWith(figur(i, { sinif: '.isikta' })); }, 5);
  }
  const sira = Math.max(0, NIGHTS.findIndex((_, i) => !e[rol + i])); // ana tuş: henüz kazanılmamış ilk gece
  dolu($('tek-gece'), NIGHTS.map((n, i) => {
    const s = e[rol + i] || 0, sag = rol === 'doc' ? h('span.uc', { role: 'img', 'aria-label': s + ' yıldız' }) : h(s ? 'span.kazandi' : 'span', null, s ? 'Kazandın' : ''); if (rol === 'doc') sag.innerHTML = [1, 2, 3].map(j => YILDIZ(j <= s)).join('');
    return h('button.gece' + (i === sira ? '.sira' : ''), { type: 'button', tik: () => tekBasla(i) }, h('strong', null, i + 1 + '. gece'), h('em', null, n.title), sag);
  }));
}
async function tekBasla(night) { await nasil(rol); maca(() => Oyun.solo({ role: rol, night, ch: tekCh }), false); }
document.querySelector('#e-tek .geri').addEventListener('click', () => ekran('ana')); $('tek-eriskin').textContent = 'Erişkin servisi yakında açılıyor.';

// --- sonuç ---
let sonuc = null, sonSlot = null;
const SOZ = { docdoc: ['Sabah oldu', ['Çay soğudu ama servis ayakta.', 'Herkes uyudu. Sen hariç.', 'Epikrizler hâlâ duruyor, sen de.']], dockids: ['Başhekim geldi', ['Ve seni masanın altında buldu.', 'Tam da yastık kalesi kurulmuşken.', 'Terlik hâlâ havadaydı.']], kidkids: ['Başhekimi getirttiniz', ['Doktor çayını bile içemedi.', 'Başhekimin kafasına bir terlik düştü.', 'Kimse uyumadı, herkes mutlu.']], kiddoc: ['Doktor kazandı', ['Herkes yatağında. Şimdilik.', 'Terlikler toplandı, rövanş yakın.', 'Bir gözün açık uyumak da sayılmıyor.']] };
const SAYI = { doc: [['calm', 'çocuk yatırdı'], ['fix', 'yeri topladı'], ['med', 'ilaç verdi'], ['rage', 'kez tepesi attı']], kid: [['prank', 'yaramazlık'], ['hit', 'isabet'], ['trap', 'tuzak'], ['free', 'kurtarma'], ['esc', 'kaçış'], ['spit', 'yutulmayan ilaç'], ['cry', 'ağlama']] };
const istatistik = p => SAYI[p.kim === 'doc' ? 'doc' : 'kid'].filter(([k]) => p.st?.[k] > 0).slice(0, p.kim === 'doc' ? 2 : 3).map(([k, y]) => p.st[k] + ' ' + y).join(', ') || 'Bu gece pek usluydu';
const kidMi = () => sonuc.me !== 'doc', kazandimMi = () => sonuc.win === (kidMi() ? 'kids' : 'doc');
function sonucGeldi(r) {
  if (!r) return; if (ekranAd === 'oyun') macBitti(); rovans = false; const you = Net.room?.you, tek = !macOnline; sonuc = { ...r, slots: r.slots || (tek ? null : sonSlot) }; if (tek) sonuc.me = r.me || rol; else sonuc.me = r.me || (you ? 'k' + (you - 1) : 'doc'); if (sonuc.me === 'kid') sonuc.me = 'k0';
  const kazandi = kazandimMi(), kid = kidMi(), [b, soz] = SOZ[(kid ? 'kid' : 'doc') + sonuc.win]; $('son-b').textContent = b; $('son-b').parentElement.classList.toggle('kotu', !kazandi); const neden = sonuc.win === 'kids' ? 'Kaos 100’e ulaştı, başhekim servise geldi. ' : 'Saat 08:00 oldu, kaos 100’e varmadı. '; $('son-alt').textContent = neden + (sonuc.kilpayi || (tek && !kazandi && !kid && sonuc.tip ? 'İpucu: ' + sonuc.tip : sec(soz))); // önce ne oldu, sonra ne kadar yaklaşıldığı: bir daha oynatan cümle
  $('son-yildiz').innerHTML = tek && !kid && kazandi ? [1, 2, 3].map(i => YILDIZ(i <= sonuc.stars)).join('') : '';
  if (tek && kazandi) { const e = enIyi(), k = (kid ? 'kid' : 'doc') + sonuc.night; e[k] = Math.max(e[k] || 0, kid ? 1 : sonuc.stars); depo.koy('nobet1', JSON.stringify(e)); }
  const y = sonuc.players.find(p => p.kim === sonuc.yildiz?.kim); $('son-kisi').hidden = !y; if (y) dolu($('son-kisi'), figur(y.kim === 'doc' ? 5 : y.ch, { buyuk: true }), h('div.met', null, h('small', null, 'Gecenin yıldızı'), h('strong', null, tek && y.kim === sonuc.me ? ben()?.name || y.name : y.name), h('span.un', null, `${sonuc.yildiz.unvan}: ${sonuc.yildiz.neden}`)));
  sonAn(); dolu($('son-liste')); sonListe(); sonTuslar(); const kacinci = +depo.al('nb-sonsay') || 0; depo.koy('nb-sonsay', String(kacinci + 1)); $('son-kod').hidden = !(Net.me && Net.recovery && !depo.al('nb-kodgor') && kacinci % 4 === 0); ekran('son'); if (!tek && Net.room?.st === 'lobi') rovansHazir();
}
// Gecenin çizgisi: kaosun sabaha kadarki yolu, üstünde en iyi an
function sonAn() {
  const k = $('son-an'), a = sonuc.an, E = (sonuc.egri || []).map(v => Math.min(100, Math.max(0, +v || 0))), n = E.length - 1; k.hidden = !a?.metin || n < 2; if (k.hidden) return;
  const X = i => (4 + 104 * i / n).toFixed(1), Y = v => (34 - .3 * v).toFixed(1), u = Math.min(n, Math.max(0, n * (+a.t || 0) / (+sonuc.t || 1))), i = Math.min(n - 1, u | 0), g = h('span', { 'aria-hidden': 'true' });
  g.innerHTML = `<svg viewBox="0 0 112 38"><path d="M${E.map((v, j) => X(j) + ' ' + Y(v)).join('L')}"/><circle cx="${X(u)}" cy="${Y(E[i] + (E[i + 1] - E[i]) * (u - i))}" r="5"/></svg>`;
  dolu(k, g, h('span', null, h('small', null, 'Gecenin anı, ' + a.saat), a.metin));
}
function sonListe() {
  const kimlik = kim => sonuc.slots?.[kim === 'doc' ? 0 : +kim.slice(1) + 1]?.p;
  tazele($('son-liste'), [...sonuc.players].sort((a, b) => b.puan - a.puan), p => p.kim, p => { const k = kimlik(p.kim); return [p, k && iliski(k.id)]; }, p => {
    const k = kimlik(p.kim), u = sonuc.unvanlar?.find(x => x.kim === p.kim), doktor = p.kim === 'doc', benim = p.kim === sonuc.me, rolu = doktor ? 'doktor' : p.name !== NAMES[p.ch] || benim ? NAMES[p.ch] : '';
    return h('li' + (benim ? '.benim' : ''), null, yuz(doktor ? 5 : p.ch), h('div', null, h('b', null, benim ? 'Sen' : p.name === 'Doktor' ? 'Doktor' : p.name, h('i', null, [p.name === 'Doktor' && !benim ? '' : rolu, !p.human && 'bot'].filter(Boolean).join(', '))), h('span.st', null, u ? [h('em', null, u.unvan), h('span.neden', null, ', ' + u.neden)] : istatistik(p))),
      h('div.sag', null, k && iliski(k.id) === 'yabanci' && tus('tus ikinci ufak', 'Ekle', () => ekle(k.id), { 'aria-label': p.name + ' arkadaş ekle' }), h('span.puan', null, p.puan)));
  });
}
function sonTuslar() {
  const T = [];
  if (macOnline && Net.room) T.push(tus('tus ana', 'Rövanş', () => { rovans = true; tostSus(); if (Net.room?.st === 'lobi') { sonRol = null; lobiCiz(Net.room); ekran('lobi'); lobiNasil(); } else if (!Net.send({ t: 'rovans' })) { rovans = false; tost('Bağlantı yenileniyor, bir saniye.'); } }));
  else if (macOnline) T.push(tus('tus ana', 'Yeni oda kur', e => odaKur(e.currentTarget)));
  else { const ileri = kazandimMi() && sonuc.night < 2; if (ileri) T.push(tus('tus ana', 'Sonraki gece', () => tekBasla(sonuc.night + 1))); T.push(tus(ileri ? 'tus ikinci' : 'tus ana', ileri ? 'Tekrar' : kazandimMi() ? 'Tekrar oyna' : 'Tekrar dene', () => tekBasla(sonuc.night))); }
  T.push(tus('tus ikinci', 'Menü', sondanCik)); dolu($('son-tuslar'), T);
}
function rovansHazir() { const t = $('son-tuslar').firstChild; if (t?.classList.contains('hazir')) return; sonTuslar(); $('son-tuslar').firstChild.classList.add('hazir'); tost('Rövanş kuruldu, seni bekliyorlar'); cal('davet'); }
function sondanCik() { if (macOnline) { Net.leave(); ekran('ana'); } else tekAc(); }
$('son-kod').append(ic('anahtar'), h('span', null, h('b', null, 'Hesabını kaybetme'), 'Kurtarma kodunu bir yere yaz.')); $('son-kod').addEventListener('click', kurtarAc);

// --- ayarlar ---
const sesKoy = o => { try { Ses.set(o); } catch {} }, doluluk = e => e.style.setProperty('--dolu', e.value + '%');
function ayarAc() { let s = { muzik: .7, efekt: 1, titresim: true }; try { s = { ...s, ...Ses.get() }; } catch {} for (const [id, v] of [['ay-muzik', s.muzik], ['ay-efekt', s.efekt]].map(([i, v]) => [i, s.acik === false ? 0 : v])) { $(id).value = Math.round(v * 100); doluluk($(id)); } $('ay-titre').checked = !!s.titresim; for (const e of document.querySelectorAll('#s-ayar .uye')) e.hidden = !Net.me; if (Net.recovery) $('ay-kurtar').hidden = false; elCiz(); ac('s-ayar'); }
function elCiz() { // tuşların yeri: hangi elle basılacağı
  const var_ = typeof Oyun.el === 'function'; $('ay-el').hidden = !var_; if (!var_) return; const e = Oyun.el();
  for (const b of $('ay-el').querySelectorAll('button')) { b.setAttribute('aria-checked', String(b.dataset.el === e)); b.tabIndex = b.dataset.el === e ? 0 : -1; }
}
for (const b of $('ay-el').querySelectorAll('button')) b.addEventListener('click', () => { Oyun.el(b.dataset.el); elCiz(); });
for (const id of ['ay-muzik', 'ay-efekt']) $(id).addEventListener('input', e => { doluluk(e.target); sesKoy({ acik: true, muzik: $('ay-muzik').value / 100, efekt: $('ay-efekt').value / 100 }); }); $('ay-efekt').addEventListener('change', () => cal('calm'));
$('ay-titre').addEventListener('change', e => { sesKoy({ titresim: e.target.checked }); if (e.target.checked) titre([60]); });
$('ay-profil').addEventListener('click', profilAc); $('ay-kurtar').addEventListener('click', kurtarAc);
$('ay-nasil').addEventListener('click', async () => { const r = await sor('Hangisini anlatalım?', '', [['Doktor', 'doc', KREM], ['Çocuk', 'kid', KREM], KAPAT]); if (r) nasil(r, true); });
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
const yer = (e, stil) => { Object.assign(e.style, stil); return e; }, oy = (av, hal, stil, sinif = '') => yer(figur(av, { hal, sinif }), stil);
const ikon = (ad, stil, renk, sinif = '') => { const e = yer(h('span.na-ikon' + sinif, null, ic(ad)), stil || {}); if (renk) e.style.setProperty('--c', renk); return e; };
const surukle = av => { const git = (e, n) => { e.style.setProperty('--git', n); return e; }; // parmak nereye giderse karakter oraya
  return [h('span.na-yol', { style: 'left:22%;right:26%;bottom:17%' }), git(oy(av, 'mutlu', { left: '6%', bottom: '30%' }, '.kucuk.kay'), 'min(56cqh,48cqw)'), git(yer(h('span.na-parmak.kay', null, ic('el')), { left: '14%', bottom: '5%' }), '46cqw')]; };
const NASIL = {
  doc: [['Amacın: sabaha dayan', 'Saat 08:00 olana kadar servisi sakin tut. Üstteki kaos çubuğu dolarsa başhekim gelir, kaybedersin.', () => [oy(5, 'saskin', { left: '14%' }), ikon('bashekim', { right: '20%', top: '26%' })]],
    ['Bas ve sürükle', 'Ekranın herhangi bir yerine bas, parmağını sürükle: doktor o yöne koşar. Çocuğa yaklaşınca Atıl; ıskalarsan sersemlersin.', () => surukle(5)],
    ['Derdini çöz', 'Yakaladığın çocuk derdini söyler. Üç seçenekten ona iyi geleni seç, yatağına dönsün.', () => [oy(1, 'uyku', { left: '0', right: '0', margin: '0 auto', bottom: '37%' }, '.kucuk'), h('div.na-secenek', null, ['melatonin', 'sohbet', 'oyun'].map((a, i) => ikon(a, null, Simge.COL[a], i === 1 ? '.dogru' : '')))]],
    ['Kaosu ne artırır?', 'Açık kalan yaramazlık, ağlayan çocuk ve yediğin terlik artırır. Yaramazlığı kapatmak ve çocuğu yatırmak düşürür.', () => [oy(5, 'kizgin', { left: '0', right: '0', margin: '0 auto' }), ikon('tv', { left: '9%', top: '16%' }), ikon('zil', { right: '9%', top: '16%' })]]],
  kid: [['Amacınız: başhekimi getirtin', 'Üstteki kaos çubuğunu sabah 08:00 olmadan doldurun. Dolunca başhekim gelir, çocuklar kazanır.', () => [oy(3, 'mutlu', { left: '14%' }), ikon('bashekim', { right: '20%', top: '26%' })]],
    ['Bas ve sürükle', 'Ekranın herhangi bir yerine bas, parmağını sürükle: çocuk o yöne koşar. İşaretli yerde çıkan tuşa bas, kaos büyüsün.', () => surukle(2)],
    ['Zincir yapın', 'Farklı çocuklar 7 saniye içinde farklı odalarda yaramazlık açarsa zincir olur, kaos katlanır.', () => [h('span.na-yol', { style: 'left:24%;right:24%;top:calc(14% + 28px)' }), ikon('tv', { left: '16%', top: '14%' }), ikon('kale', { right: '16%', top: '14%' }), oy(4, 'mutlu', { left: '5%' }, '.kucuk'), oy(3, 'mutlu', { right: '5%' }, '.kucuk')]],
    ['Doktordan kaç', 'Köşelerden dönerek kaç. Yakalanırsan çırpın; arkadaşın doktoru terlikle vurursa kurtulursun.', () => [oy(5, 'kizgin', { left: '4%' }), oy(0, 'saskin', { right: '6%' }, '.kucuk')]]],
};
let naRol = 'doc', naI = 0, naBitti = null;
function nasil(r, zorla) { if (!zorla && depo.al('nb-nasil3-' + r)) return Promise.resolve(); naSon(); return new Promise(ok => { naRol = r; naI = 0; naBitti = ok; naCiz(); ac('s-nasil'); }); }
function naCiz() { const L = NASIL[naRol], [b, y, r] = L[naI], son = naI === L.length - 1; $('na-b').textContent = b; $('na-yazi').textContent = y; dolu($('na-resim'), r()); dolu($('na-nokta'), L.map((_, i) => h(i === naI ? 'i.su' : 'i'))); $('na-ileri').textContent = son ? 'Tamam' : 'Devam'; $('na-gec').style.visibility = son ? 'hidden' : ''; }
function naSon() { const f = naBitti; if (!f) return; naBitti = null; depo.koy('nb-nasil3-' + naRol, '1'); f(); }
$('na-gec').addEventListener('click', () => kapat('s-nasil')); $('na-ileri').addEventListener('click', () => { if (naI < NASIL[naRol].length - 1) { naI++; naCiz(); } else kapat('s-nasil'); });

// --- sunucu durumu, sürüm ---
let yeniSurum = false; function surumSerit() { serit('Oyunun yeni sürümü hazır', 'Yenile', () => location.reload(), true); }
Net.on('surum', () => { yeniSurum = true; if (ekranAd === 'ana') surumSerit(); });
Net.on('sunucu', async d => { if (d === 'var' && !Net.me && !['hos', 'yukle', 'oyun'].includes(ekranAd)) { await hesabaDon(); } if (ekranAd === 'ana') anaCiz(); });
Net.on('baskasekme', acik => { if (acik && ekranAd !== 'oyun') tost('Oyun başka sekmede açıldı'); if (ekranAd === 'ana') anaCiz(); });
Net.on('me', m => { if (ekranAd === 'ana') anaCiz(); if (m && acikMi('s-kurtar')) kurtarCiz(); });

// --- sabit simgeler ---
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
