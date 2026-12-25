// Sunucunun bütün sınırları ve süreleri tek yerde. Süreler ms, "sn" ile bitenler saniye.
export const SURUM = 1; // sayfa bunu /api/health ile karşılaştırır; uyumsuz protokol değişince artır
export const BOLGE = 'eeur'; // Durable Object yeri: Türkiye'ye en yakın desteklenen bölge

export const AYAR = {
  // --- üyelik ---
  cihaz: 5,                                  // üye başına oturum
  hesapOmru: 400 * 864e5,                    // bu kadar süre girilmeyen hesap silinir
  kurtarHak: 10, kurtarKilit: 15 * 6e4,      // üye başına yanlış kurtarma denemesi ve kilit
  ip: { kayit: { n: 40, sn: 3600 }, kurtar: { n: 20, sn: 900 } }, // hastane ve operatör ağında IP ortaktır, bol tut
  odaHak: { n: 12, sn: 600 },                // üye başına açılan oda
  profilHak: { n: 20, sn: 600 },
  ekleHak: { n: 30, sn: 600 },
  arkadas: 60, istek: 30, engel: 200,
  davetAra: 5000,
  soketUye: 8,                               // aynı üyenin açık sekmesi, cihaz sayısından az olmasın
  // --- çevrimiçi durumu ---
  yokla: 5 * 6e4,                            // ölü soket denetimi
  sessiz: 100e3,                             // ping atan istemci bu kadar susarsa ölü sayılır
  pingsiz: 10 * 6e4,                         // hiç ping atmayan soketin ömrü
  ayrilis: 4000,                             // sayfa yenilemede "çevrimdışı" yanıp sönmesin
  durumAra: 1500,
  // --- oda ---
  hiz: 1,                                    // yalnız testlerde maçı hızlandırır
  sayimMs: 1000,
  sahipBekle: 10e3,                          // kopan sahibin yerine geçilmesi
  koltukLobi: 120e3, koltukMac: 60e3,        // kopan oyuncunun yeri bu kadar saklanır
  koltukZorla: 15e3,                         // dolu lobide yeni gelen, bu kadar kopuk olanın yerini alır
  macSessiz: 8000, lobiSessiz: 60e3,         // ses vermeyen oyuncu kopmuş sayılır
  odaBos: 10 * 6e4,                          // kimse yokken oda saklanır (link paylaşırken telefon uyuyabilir)
  odaOmru: 2 * 36e5,                         // hareketsiz oda kapanır
  lobiYokla: 60e3,
  ifadeAra: 1200,
  // --- mesaj ---
  mesajBoy: 512, hataHak: 5,
  odaKova: { n: 90, sn: 45 }, uyeKova: { n: 25, sn: 2 }, isKova: { n: 20, sn: 1 }, // birikme ve saniyede dolan
};
