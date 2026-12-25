# Gece nöbeti

Yukarıdan bakışlı, yatay oynanan komik bir parti oyunu. Doktor servisi sabaha çıkarmaya, çocuklar kaosu büyütmeye çalışır.

Durum: tek kişilik prototip. Doktor ya da çocuk olarak botlara karşı oynanır, 3 gece var. Kişiler ve olaylar kurgudur.

## Çalıştırma

`index.html` dosyasını tarayıcıda aç. Kurulum ya da derleme gerekmez.

## Dosyalar

- `sim.js`: oyun kuralları ve botlar. Çizim ve ses içermez, ileride sunucuda da çalışacak.
- `draw.js`: çizim
- `audio.js`: müzik ve efektler
- `main.js`: ekranlar, dokunma ve klavye

## Kontroller

- Telefon: sol tarafta kumanda kolu, sağda tuşlar
- Klavye: WASD ya da oklar, Yap için boşluk, diğer tuşlar için 1-4

## Doktorun döngüsü

1. Çocuğu yakala (dokunmak yeter).
2. Derdini oku, üç seçenekten doğru yaklaşımı seç. Tek kişilikte seçim sırasında servis bekler.
3. Çocuk bir süre yatağına döner; bu arada diğerlerini yakala, açık kalan TV, telefon, sebil gibi işleri toparla.

Dertler ve çözümleri `sim.js` içindeki `CASES` listesinde. Seçenekler oyun içindir, tıbbi öneri değildir; bir çocuk psikiyatristinin gözden geçirmesi gerekir.

## İçerik kuralları

Oyunda iğne, bağlama, elektrot, tanı adı, gerçek hasta ve hastane adı yer almaz.

## Yapılacaklar

1. Oda koduyla iki telefonu bağlamak
2. Bir doktora karşı dört çocuk, gerçek oyuncularla denge
3. Görsel cila ve yeni bölümler
4. Erişkin servisi
