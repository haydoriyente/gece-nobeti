// Sunucunun bütün sınırları ve süreleri tek yerde. Süreler ms, "sn" ile bitenler saniye.
export const SURUM = 1; // sayfa bunu /api/health ile karşılaştırır; uyumsuz protokol değişince artır
export const BOLGE = 'eeur'; // Durable Object yeri: Türkiye'ye en yakın desteklenen bölge

export const AYAR = {
  // --- üyelik ---
  cihaz: 5,                                  // üye başına oturum
  hesapOmru: 400 * 864e5,                    // bu kadar süre girilmeyen hesap silinir
  kurtarHak: 10, kurtarKilit: 15 * 6e4,      // üye başına yanlış kurtarma denemesi ve kilit; doğru kod kilitliyken de geçer
  ip: { kayit: { n: 300, sn: 3600 }, kurtar: { n: 100, sn: 900 } }, // operatör ve hastane ağında binlerce kişi tek IPv4 kullanır; IPv6'da /48 sayılır
  odaHak: { n: 12, sn: 600 },                // üye başına açılan oda
  profilHak: { n: 20, sn: 600 },
  baslaHak: { n: 40, sn: 3600 },             // oda sahibinin başlattığı maç
  ekleHak: { n: 30, sn: 600 }, engelleHak: { n: 30, sn: 600 }, sosyalHak: { n: 60, sn: 600 }, davetHak: { n: 60, sn: 600 }, // üye başına, soket değişse de sürer
  yayinHak: { n: 600, sn: 3600 },            // durum haberi için arkadaşlara giden çağrı
  odaListe: 8,                               // adının geçebileceği son odalar: silmede ve çıkışta haber verilir
  arkadas: 60, istek: 30, engel: 200,
  davetAra: 5000,
  soketUye: 8,                               // aynı üyenin açık sekmesi, cihaz sayısından az olmasın
  // --- çevrimiçi durumu ---
  yokla: 5 * 6e4,                            // ölü soket denetimi
  sessiz: 100e3,                             // ping atan istemci bu kadar susarsa ölü sayılır
  pingsiz: 10 * 6e4,                         // hiç ping atmayan soketin ömrü
  ayrilis: 8000,                             // sayfa yenilemede "çevrimdışı" yanıp sönmesin; bu sürede dönene haber gitmez
  durumAra: 10e3,                            // iki durum haberi arası
  macSonu: 25e3,                             // maç bitince "maçta" bu kadar daha görünür: hemen rövanş yapana haber gitmez
  // --- oda ---
  hiz: 1,                                    // yalnız testlerde maçı hızlandırır
  sayimMs: 1000,
  sahipBekle: 10e3,                          // maçta ve sonuçta kopan sahibin yerine geçilmesi
  sahipLobi: 40e3,                           // lobide kurucu link atmaya çıkmış olabilir: vekil bu kadar sonra geçer, kurucu dönünce geri alır
  koltukLobi: 120e3, koltukKurucu: 10 * 6e4, koltukMac: 60e3, // kopan oyuncunun yeri bu kadar saklanır
  koltukZorla: 15e3,                         // dolu lobide yeni gelen, bu kadar kopuk olanın yerini alır
  macSessiz: 3500, lobiSessiz: 60e3,         // ses vermeyen oyuncu kopmuş sayılır
  odaBos: 10 * 6e4,                          // kimse yokken oda saklanır (link paylaşırken telefon uyuyabilir)
  odaOmru: 2 * 36e5,                         // hareketsiz oda kapanır
  lobiYokla: 60e3,
  ifadeAra: 1200,
  // --- mesaj ---
  mesajBoy: 512, hataHak: 5, mesajDev: 4096, // büyük mesaj atılır, dev mesaj bağlantıyı hemen kapatır
  odaKova: { n: 90, sn: 45 }, uyeKova: { n: 25, sn: 2 }, isKova: { n: 20, sn: 1 }, // birikme ve saniyede dolan
};
