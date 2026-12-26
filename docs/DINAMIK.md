# MANIGHT: oyun dinamikleri

Tek cümle: **düz koridorda doktor, köşede çocuk üstündür; gece sakin başlar, ortasında ışık gider, son 20 saniyede çözülür.**

## 1. Çok oynanan oyunlardan aldığımız ilkeler

| İlke | Nereden | Bizde karşılığı |
|---|---|---|
| Baskı dalga dalga gelsin, final hızlansın | [Pac-Man dosyası](https://www.gamedeveloper.com/design/the-pac-man-dossier): hayaletler ara ara dağılır, bölüm sonunda biri hızlanır | Üç perde |
| Kaçan köşede kazansın | Aynı kaynak: Pac-Man dönüşe erken girer, hayalet giremez | Doktor ağır gövdeli, çocuk anında döner |
| Kovalamaca bir yerde çözülsün | [Dead by Daylight, Bloodlust](https://deadbydaylight.wiki.gg/wiki/Status_HUD/Bloodlust): uzayan kovalamacada kovalayan hızlanır | Sinir arttıkça doktor hızlanır |
| Yakalanan için kurtarma umudu | [DbD'nin doğuşu](https://www.shacknews.com/article/150907/embrace-chaos-the-origin-of-dead-by-daylight?page=6) | Terlikle kurtarma, 2 sn'lik yatak |
| Parmağın küçük hatasını oyun affetsin | [Celeste ve bağışlayıcılık](https://maddymakesgames.com/articles/celeste_and_forgiveness/index.html) | Kapı ve köşe payı, tuş tamponu, nişan payı |
| İş birliği süs değil, çekirdek olsun | [Overcooked](https://www.gonintendo.com/archives/264687-overcooked-special-edition-devs-talk-about-building-a-deeply-cooperative-experience) | Zincir: başka çocuk, başka oda |
| Kaybeden de gülsün | [Fall Guys](https://wccftech.com/fall-guys-interview-with-joe-walsh-bloodless-battle-royale-incoming/), [Untitled Goose Game](https://www.vice.com/en/article/honks-vs-quacks-a-long-chat-with-the-developers-of-untitled-goose-game/) | Herkese unvan, gecenin anı, "tek yaramazlık daha yeterdi" |
| Görüşü kısan olay oyunu tazeler | [Among Us, ışık sabotajı](https://among-us.fandom.com/wiki/Guide:Sabotage) | Elektrik kesintisi ve fener |

## 2. Eski oyunun teşhisi (ölçüm, bot ve oyuncu modeliyle)

- **Tempo düzdü.** Final ortadan daha sönüktü (saniyede 1,12 olaya karşı 1,65). Tek kişilik ilk gecede kaos bütün gece 1-2'de kalıyordu.
- **Asıl fikir gölgede kalmıştı.** Orta doktorun tepesi gecede 3,7-5,8 kez atıyor, bağırarak yatırma, yakalayıp derdini çözmenin yaklaşık 4 katı oluyordu (yeni sürümde 1,5 katı).
- **Atılma fazla uzundu.** Uzanma payıyla 230 birimden yakalıyordu, çocuk kaçmaya 160'ta başlıyor; ıskalamanın ve ucuz kurtulmanın karşılığı yoktu.
- **Çocuklar yan yana ama ayrı oynuyordu.** Birlikte yapmanın ödülü yalnız yastık kalesindeydi.
- **Acemi doktor eziliyordu** (acemilere karşı bile ilk gecede %13).

## 3. Seçtiklerimiz

1. **Üç perde.** İlk %20 ısınma; orta bölümde ilaç saati ve karanlık, üst üste binmez; son 20 sn'de herkes uyanır, çay hazır olur, yaramazlık ve düzeltme iki kat sayılır.
2. **Karanlık (gecede bir, 11 sn).** Doktor yalnız fenerinin gördüğünü ve çok yakınını görür. Fırlatan, yaramazlık açan ve ağlayan kendini belli eder: fırsat bedava değildir. Üç halkalı zincir sigortayı erken attırır, yani çocuklar zamanını seçebilir.
3. **Zincir.** 7 sn içinde başka çocuk, başka oda: x2, x3, en çok x4. Doktor son halkayı söndürerek ya da onu takan çocuğu yakalayarak koparır. Kovalamak mı, koşup söndürmek mi: tek bakışta verilen karar.
4. **Cesaret.** Yakalanmayan çocuğun her yaramazlığı biraz daha ağırdır (en çok 3 kademe), yakalanınca sıfırlanır ve cesur çocuğu yatırmak daha çok kaos indirir. Açık kalan yaramazlık da 18 sn boyunca büyür. İkisi birlikte "yalnız düzelt" ve "yalnız kovala" kestirmelerini kapatır.
5. **Kovalamaca ustalığı.** Kısa atılma, ıskalayınca sersemlik; dibinden kaçan çocuğa hız ve hazır Koş (kıl payı). Keskin dönüş doktoru yavaşlatır.
6. **Öfke = sayılı av.** Her öfkede her çocuk bir kez korkutulur, art arda değeri artar, hepsi bitince öfke söner.
7. **İlaç saati kovalamacaya bağlandı.** Tepsi eldeyken yakalamak ilacı verir, dil altındayken yakalamak yutturur.
8. **Karakterler.** Tilki %6 hızlı; tavşan sepetten fırlarken hızlanır; kurbağa yatak ve masanın üstünden aşar; ejderin terliği %25 hızlı; kedi alttan geçer.
9. **Gizli dengeleyici.** Beklenen kaos eğrisinin gerisinde kalan taraf destek alır, son 20 puan zor gelir. Bitirmek için zincir, kale ya da final gerekir.
10. **Maç sonu.** Herkese ayrı unvan, gecenin anı, ne kadar yaklaşıldığı ve kaos çizgisi.

## 4. Seçmediklerimiz

- **Yeni tuş, güçlendirici, para, seviye:** ilk maçta öğrenilen dört tuş yeter; öğrenme yükü eğlenceyi geciktirir.
- **Doktora karanlığı erken bitirme görevi:** 11 saniyede ikinci bir iş, kovalamacayı böler.
- **Yakalananı oyundan düşürme:** parti oyununda bekleyen oyuncu telefonu bırakır; 2 sn kuralı değişmez.
- **Dar kapıda itişme, çarpışma:** telefonda ve gecikmeli ağda haksızlık gibi hissettirir.
- **Uzun süren kovalamaca için ayrı gösterge:** sinir çubuğu bu işi zaten görüyor.

## 5. Denge

Ölçen: `node test/oyun/denge.mjs [maç] [cift|hile|bot|tek]`. Üç düzey insan **modeli** (tepki gecikmesi, dalma, yanlış seçim) kullanır; gerçek oyuncu değildir. Gerçek kişilerle ilk 20-30 maçtan sonra yalnız `ONLINE[].heat` ayarlanmalı: büyütmek çocukları, küçültmek doktoru güçlendirir (0,07 yaklaşık 15 puan oynatır).

Doktorun kazanma oranı, eski → yeni, aynı modellerle. Çiftler 80, stratejiler 40, botlu satır 50, tek kişilik 60 maç; tek hücrenin örnek hatası ±5-8 puan.

| Doktor / çocuklar | 1. gece | 2. gece | 3. gece |
|---|---|---|---|
| orta / 4 orta | 33 → **63** | 21 → **71** | 43 → **54** |
| usta / 4 usta | 46 → 65 | 44 → 75 | 59 → 50 |
| acemi / 4 acemi | 13 → 36 | 10 → 41 | 18 → 36 |
| orta / 4 bot | 92 → 66 | 92 → 62 | 78 → 38 |
| usta, yatak başında bekler | 0 → 0 | 0 → 0 | 0 → 0 |
| usta, tek odada durur | 40 → 43 | 28 → 38 | 68 → 13 |
| usta, yalnız düzeltir | 55 → 18 | 43 → 33 | 65 → 23 |
| usta, yalnız kovalar | 50 → 28 | 28 → 45 | 38 → 18 |
| tek kişilik, acemi doktor | 100 → 100 | 100 → 87 | 100 → 60 |
| tek kişilik, acemi çocuk (çocuk kazanır) | 65 → 82 | 75 → 55 | 100 → 45 |

Orta/orta, ilk gece: son 20 sn'ye canlı giren maç %86 → %100; o andaki kaosa bakarak sonucu bilme %72 → %64 (yazı tura %50); lider değişimi 3,4 → 7,8; finalde saniyedeki olay 1,12 → 1,68; öfkede geçen süre %23 → %15. Kovalamaca sayısı 17 → 20, orta süresi değişmedi (2,9 sn).

Kural denetimi: `node test/oyun/kural.mjs` (bozuk durum, karanlıkta konum sızıntısı, kapı geçişi, unvanlar). Ağ tahmini: `node test/oyun/ag.mjs`.
