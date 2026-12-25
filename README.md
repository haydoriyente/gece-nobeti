# MANIGHT

*manic night.* Telefonda tarayıcıdan oynanan, yukarıdan bakışlı, komik bir parti oyunu. Bir doktor servisi sabaha çıkarmaya, dört uykusuz çocuk kaosu büyütmeye çalışır. Boş yerleri bot doldurur.

Oyna: https://gece-nobeti.muskufgames.workers.dev

Kişiler ve olaylar kurgudur. Kâr amacı yoktur: reklam, satın alma ve serbest yazışma yer almaz.

## Nasıl oynanır?

- **Yürümek:** Ekranın herhangi bir yerine bas, parmağını sürükle. Karakterin o yöne koşar.
- **Tek başına:** 3 gece, doktor ya da çocuk olarak.
- **Arkadaşlarla:** Takma adla başla, arkadaşını linkle çağır, lobide yerini seç.
- **Doktor:** Çocuğu yakala, derdini oku, üç çözümden doğrusunu seç. TV, telefon, zil gibi işleri toparla. Sinir çubuğu dolarsa tepen atar.
- **Çocuklar:** İşaretli yerlerde yaramazlık yap, doktoru vur, tuzak kur, arkadaşını kurtar. Yakalanınca çırpın. Farklı çocuklar 7 saniye içinde farklı odalarda yaramazlık açarsa zincir olur.
- **Gece:** Bir kez elektrik gider, doktor yalnız fenerinin gördüğünü görür. Son 20 saniye iki kat sayılır.
- Kaos dolarsa çocuklar, sabah olursa doktor kazanır.

## Belgeler

- `docs/SANAT.md`: görünüm ve arayüz dili
- `docs/MIMARI.md`: bütün parçaların sözleşmesi
- `docs/SUNUCU.md`: sunucu, yayına alma, kapatma

## Klasörler

- `public/`: oyunun kendisi. `public/index.html` tarayıcıda açılır.
- `public/js/sim.js`: kurallar ve botlar. Aynı dosya hem telefonda hem sunucuda çalışır.
- `public/js/netcode.js`: girdi kuyruğu, tahmin ve düzeltme.
- `public/js/simge.js`: simge takımı.
- `src/sahne/`: 3B sahnenin kaynağı. `npm run sahne` ile `public/js/sahne.js` dosyasına derlenir; başka derleme adımı yoktur.
- `server/`: Cloudflare Workers sunucusu (üyelik, arkadaşlar, odalar, maç döngüsü).
- `test/`: denge ölçümü, gecikmeli ağ denemesi, sunucu ve ekran testleri.

## Testler

```
node test/oyun/denge.mjs 14             # bot maçlarıyla denge
node test/oyun/ag.mjs                   # gecikmeli ağda tahmin sapması
npm test                                # sunucu
python3 test/arayuz/islev.py            # ekranların davranışı (sahte sunucu)
python3 test/arayuz/ekranlar.py KLASOR  # her ekranın görüntüsü, dört boyda
```

## İçerik kuralları

Oyunda iğne, bağlama, elektrot, tanı adı, gerçek hasta ve hastane adı yer almaz. Seçenekler oyun içindir, tıbbi öneri değildir; `CASES` listesini bir çocuk psikiyatristi gözden geçirmelidir.

## Yazı tipleri

Dela Gothic One ve Atkinson Hyperlegible Next, SIL Open Font License 1.1 ile dağıtılır; metinleri `public/font/` içinde. MANIGHT kelime markası bu oyun için çizildi.
