# Gece nöbeti

Telefonda tarayıcıdan oynanan, yukarıdan bakışlı, komik bir parti oyunu. Bir doktor servisi sabaha çıkarmaya, dört çocuk kaosu büyütmeye çalışır. Boş yerleri bot doldurur.

Kişiler ve olaylar kurgudur. Kâr amacı yoktur: reklam, satın alma ve serbest yazışma yer almaz.

## Oyna

- Tek başına: 3 gece, doktor ya da çocuk olarak.
- Arkadaşlarla: takma adla üye ol, arkadaşını linkle çağır, lobide rolünü seç.

## Belgeler

- `docs/MIMARI.md`: bütün parçaların sözleşmesi
- `docs/SUNUCU.md`: sunucu, yayına alma, kapatma

## Klasörler

- `public/`: oyunun kendisi. Derleme gerekmez, `public/index.html` tarayıcıda açılır.
- `public/js/sim.js`: kurallar ve botlar. Aynı dosya hem telefonda hem sunucuda çalışır.
- `public/js/netcode.js`: girdi kuyruğu, tahmin ve düzeltme.
- `server/`: Cloudflare Workers sunucusu (üyelik, arkadaşlar, odalar, maç döngüsü).
- `test/`: denge ölçümü, gecikmeli ağ denemesi, sunucu ve ekran testleri.

## Testler

```
node test/oyun/denge.mjs 14   # bot maçlarıyla denge
node test/oyun/ag.mjs         # gecikmeli ağda tahmin sapması
npm test                      # sunucu
```

## Kurallar, kısaca

- **Doktor:** Çocuğu yakala, derdini oku, üç çözümden doğrusunu seç. TV, telefon, zil gibi işleri toparla. Sinir çubuğu dolunca tepen atar: hızlanırsın ama yatırdığın çocuk ağlayarak kalkar.
- **Çocuklar:** İşaretli yerlerde yaramazlık yap, doktoru vur, tuzak kur, arkadaşını kurtar. Yakalanınca çırpın; arkadaşının isabeti seni yarı yarıya kurtarır. Yatakta 2 saniye kalırsın.
- Kaos %100 olursa çocuklar, sabah olursa doktor kazanır.

## İçerik kuralları

Oyunda iğne, bağlama, elektrot, tanı adı, gerçek hasta ve hastane adı yer almaz. Seçenekler oyun içindir, tıbbi öneri değildir; `CASES` listesini bir çocuk psikiyatristi gözden geçirmelidir.
