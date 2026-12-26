# MANIGHT: sanat yönü

Bağlayıcıdır. Tek cümle: **gece yarısı, el feneriyle bakılan bir oyuncak servis.**

## 1. Neyi düzeltiyoruz

Oyuncunun sözü: "fazlasıyla renkli, karakterleri seçmekte zorlanıyorum, yapay zekâ yapımı gibi duruyor."
Ölçüm (eski ekran): karakterler mobilyayla aynı ton aralığında; bulanık siyah-beyazda kayboluyorlar. Oda, halı, yatak ve oyuncaklar karakter kadar doygun. Her şey aynı kalınlıkta konturlu, her köşe dolu, dinlenme alanı yok.

## 2. Beş kural

1. **Ton renkten önce gelir.** Zemin orta-koyu ve düz, çocuklar açık ve doygun, doktor ekrandaki en açık şey. Siyah-beyazda da okunur.
2. **Doygunluk yalnız oyuna aittir.** Servis tek renk ailesidir: mavi-mor gri. Doygun renk üç şeyde olur: çocuk, yaramazlık, basılacak yer. Süs asla doygun olmaz.
3. **Yaramazlık = sıcak ışık.** Sakin servis loş ve soğuktur. Açılan her yaramazlık odasını kendi sıcak ışığıyla boyar; düzelince ışık söner. Kaos çubuğuna bakmadan durum odalardan okunur.
4. **Her karakter siluetinden tanınır.** Tek kimlik rengi, tek büyük şekil. Küçük detay yok.
5. **Boşluk da tasarımdır.** Oda başına bir kahraman eşya, en çok iki sessiz eşya. Zeminde desen yok ya da ton farkı çok az. Duvara yazı, çıkartma, afiş doldurulmaz.

## 3. Karakterler: gündelik kıyafetli çocuklar

Oyunun sahibi hayvan tulumlarını istemedi (26 Aralık 2026): **kostüm yok**. Ayrım kıyafet rengi ve saç siluetiyle sağlanır. Baş büyük, gövde küçük, eller yuvarlak.

| ch | Ad | Kıyafet | Renk | Saç |
|---|---|---|---|---|
| 0 | Roket | şeritli tişört, kot şort | turuncu | dikenli kestane |
| 1 | Pamuk | elbise | pembe | iki sarı örgü, pembe lastik |
| 2 | Zıpır | fermuarlı üst, şort | yeşil | kıvırcık, yeşil saç bandı |
| 3 | Fırtına | çizgili tişört, şort | turkuaz | kızıl ibik |
| 4 | Bıcır | tişört, kot salopet | sarı | iki topuz, sarı lastik |
| 5 | Doktor | beyaz önlük, deniz yeşili forma | beyaz | tepeden topuz, el feneri |

Koyu saç loş zeminde kaybolur: saç L* değeri zeminden belirgin açık tutulur. Çocuklar sevimli ve güçlüdür; mağdur, hasta ya da korkutucu değil.

Öfke (rage) oyunun en abartılı anıdır: ten kıpkırmızı, iki kulaktan yana duman, kafadan üç katmanlı alev, bastığı yerde kısa süre ateş, büyüyen gövde. Alev yüzü asla kapatmaz.

Canlılık: koşarken yaylanma ve öne yatma, dururken nefes, dönüşte örgü ve topuz geriden gelir, göz kırpma, bakış yönü en yakın tehdide döner. Yakalanınca havada debelenme, yatakta horlama, ağlarken büyük yay gözyaşları, saklanınca sepetten çıkan saçlar. Her durum yüzden ve duruştan, yazısız anlaşılır.

## 4. Işık ve renk

- Zemin `#454a68`, `#4f5474`, koridor `#5a5f80`; duvar üstü `#7f86a8`; eşya `#59628a`, `#6a6580`, masa `#75646e`; dış boşluk `#11142a`. Bunlar başlangıç değerleri; ekrandaki sonuç ölçülerle tutmalı.
- Işık: yumuşak ay ışığı (tek gölge ışığı), masada sıcak lamba, koridorda gece lambası, doktorun feneri, yaramazlık ışıkları.
- Yaramazlık ışıkları: TV pembe-kırmızı `#ff3f6e`, kaşık turuncu `#ff8a24`, oyuncak sarı `#ffc21a`, yatak kırmızı-turuncu `#ff4f3a`, zil kırmızı, duvar boyası mor-pembe, sebil parlak mavi, kale büyük pembe-mor. Çocuk rengiyle karışmaması için zemine yayılır, karaktere boyanmaz (karakter üstüne etkisi sınırlı tutulur).
- Doktor sinirlenince (rage) feneri kırmızılaşır, kısa ekran vurgusu olur.
- Kontur çizgisi yok; ayrım ton, gölge ve ince kenar ışığıyla sağlanır. Temas gölgesi her karakterde var.

## 5. Kamera

Eğik yukarıdan bakış, dönüş yok (yukarı her zaman yukarı). Harita genişliğinin yaklaşık %75-85'i görünür, oyuncuyu yumuşak izler, kenarda durur. Karakter boyu 844×390 ekranda en az yüksekliğin %14'ü. Ekran dışı önemli olay, kenarda ok ve simgeyle gösterilir.

## 6. Arayüz dili

- Oyun ekranında az şey: saat, kaos, sinir. Kalın çerçeve, çok renkli çubuk, köşe süsü yok. Koyu yarı saydam zemin, açık yazı, tek vurgu rengi: sıcak lamba sarısı `#ffc56b`.
- Menüler aynı servisin ışığı: koyu mavi-mor zemin, 3B karakter görselleri, büyük boşluk. Bir ekranda bir ana tuş.
- Yazı tipi iki role ayrılır: başlık ve metin. Yalnız kendi sunucumuzdan, açık lisanslı.
- Logo: MANIGHT, altında küçük "manic night". Logo düz tek renk hâliyle de çalışır.

## 7. Yapay duran şeyler: yasak liste

Her yüzeyde degrade, her öğede parıltı/yıldız/konfeti, eşit kalınlıkta mor kontur, rastgele serpiştirilmiş oyuncak ve sembol, gökkuşağı yastıklar, her kartta gölge ve yuvarlak çerçeve, simge+başlık+açıklama üçlüsünün tekrarı, emoji, ünlem yağmuru.

## 8. Ölçülen kabul şartları (`test/gorsel/okunur.py`)

844×390 ekranda, en az 6 temsili sahnede (sakin, yoğun, doktor kızgın, tuzaklı koridor, ilaç saati, karanlık):
- Karakter siluetinin ortalama L* değeri ile 24 piksellik çevresinin farkı: çocuk ≥ 18, doktor ≥ 28 (yaramazlık ışığı altında en az 12 ve 20).
- Karakterler hariç ekranın ortalama doygunluğu (HSV S) ≤ 0,45; hiçbir süs eşyası çocuktan doygun değil.
- Zemin L* değerinin oda içi standart sapması ≤ 7 (yaramazlık ışığı yokken).
- 9 piksel bulanıklaştırılmış siyah-beyaz karede çocukların ve doktorun yeri seçiliyor.
- Kırmızı-yeşil renk körlüğü benzetiminde beş çocuk siluet ve tonla ayrılıyor.
- iPhone SE ve orta Android bütçesi: çizim çağrısı ≤ 120, üçgen ≤ 90 bin, tek gölge haritası ≤ 1024, gerçek zamanlı nokta ışığı en çok 4; ışık havuzları gerekirse zemine çizilen toplamalı lekelerle. Kare süresi uzarsa kalite kendiliğinden düşer (piksel oranı, gölge).
