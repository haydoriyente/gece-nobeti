// Oyun sunucusunun adresi. Sunucu kurulunca buraya yaz, ör. 'https://gece-nobeti.adin.workers.dev'
// Boşken oyun bulunduğu adreste çalışır; orada sunucu yoksa tek başına oynanır.
window.NOBET = { server: 'https://gece-nobeti.haydaronurerol.workers.dev' };

// Buradan aşağısına dokunma: sayfa başka adreste açıldıysa ziyaretçiyi sunucuya götürür, davet linkini korur.
(() => {
  // Davet linki üç biçimde gelebilir: /o/KOD, ?o=KOD, #o=KOD (arkadaş için e)
  const bul = t => { const m = (location.pathname + location.search + location.hash).match(new RegExp('[/?&#]' + t + '[/=]([2-9A-Za-z]{5,7})(?![0-9A-Za-z])')); return m ? m[1].toUpperCase() : null; };
  const oda = bul('o'), uye = bul('e');
  window.NOBET.hedef = oda && oda.length === 5 ? { tur: 'o', kod: oda } : uye && uye.length === 7 ? { tur: 'e', kod: uye } : null;
  const s = window.NOBET.server; if (!s) return;
  let u; try { u = new URL(s); } catch { return; }
  const yerel = !location.host || /^(localhost|127\.|\[::1\]|192\.168\.|10\.)/.test(location.host);
  if (yerel || u.host === location.host) return;
  const h = window.NOBET.hedef; window.NOBET.gidiyor = true;
  location.replace(u.origin + '/' + (h ? h.tur + '/' + h.kod : ''));
})();
