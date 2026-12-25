# Sunucu

Cloudflare Workers üzerinde çalışır, ücretsiz plan yeter. Sayfa ve oyun aynı adresten gelir. Arayüz sözleşmesi `MIMARI.md` 4-7. bölümlerdedir.

## Parçalar

| Dosya | İş |
|---|---|
| `server/index.js` | Giriş kapısı: `/api/*`, `/ws/*`, `/o/KOD`, `/e/ID`. Çerez, köken denetimi, paylaşım başlığı |
| `server/uye.js` | `Uye`: üye başına bir nesne. Hesap, arkadaşlar, çevrimiçi durumu, davet |
| `server/oda.js` | `Oda`: oda başına bir nesne. Lobi uyur, maçta saniyede 30 tik döner |
| `server/sinir.js` | `Sinir`: ağ (IP) başına kayıt ve kurtarma sayacı. IP yazılmaz; nesnenin adı, IP'nin rastgele üretilmiş gizli bir anahtarla alınmış özetidir (HMAC). Süre dolunca silinir |
| `server/ayar.js` | Bütün sınırlar ve süreler |
| `public/_headers` | Durağan dosyaların güvenlik ve önbellek başlıkları |

Çerezin adı yayında `__Host-nb`, yerelde (http) `nb`. Sır ve kurtarma kodu yalnız SHA-256 özeti olarak durur. 400 gün girilmeyen hesap kendiliğinden silinir. Cloudflare'in Rate Limiting bağlantısı kullanılmadı: belgelerinde ücretsiz planda çalıştığı yazmıyor.

## Sınırlar

Haklar üyeye aittir: sekme açmak ya da yeniden bağlanmak yenilemez.

- Üye: 60 arkadaş, 30 bekleyen istek, 5 cihaz. 31. istek geri çevrilmez, en eski istek düşer.
- 10 dakikada: 12 oda, 30 arkadaş ekleme, 30 engelleme, 60 kabul/ret/çıkarma, 60 davet. Saatte 40 maç başlatma, 600 durum haberi.
- Oda: bir üye aynı anda tek odada oturur; ikinci odaya girince birincideki yeri boşalır.
- Kurtarma: 10 yanlış denemede 15 dakika kilit. Kilit yalnız yanlış kodu durdurur, doğru kod her zaman geçer. Yeni kod oluşturmak öbür cihazların oturumunu kapatır.
- Ağ başına: saatte 300 yeni kayıt, 15 dakikada 100 yanlış kurtarma. IPv4'te adres, IPv6'da /48 öbeği sayılır.
- Durum haberi: sayfa yenilemede arkadaşlara haber gitmez (8 saniye beklenir). "Maçta" yazısı maçtan sonra 25 saniye daha durur, hemen rövanş yapılırsa hiç değişmez.
- Mesaj: 512 bayt üstü atılır, 4 KB üstü bağlantıyı hemen kapatır. Bozuk ya da çok sık yollayanın bağlantısı da kapanır.
- Çıkış, hesap silme ve oturum düşmesi oda bağlantısını da bitirir; ad ve kimlik oda kaydından silinir. Hesap önce veri tabanından silinir; silinemezse `yogun` döner ve hesap olduğu gibi kalır.
- Oda: herkes koparsa 10 dakika durur, hareketsiz kalırsa 2 saatte kapanır. Maçta kopanın yeri 60 saniye saklanır.

## Ücretsiz planın yettiği yer

Günlük haklar 03.00'te (UTC gece yarısı) sıfırlanır: 100.000 Worker isteği, 100.000 nesne isteği (gelen 20 mesaj = 1 istek), 13.000 GB-sn süre, 100.000 satır yazma.

Yerelde ölçülen nesne isteği (beş gerçek istemci, 100 saniyelik maç, herkesin 12 çevrimiçi arkadaşı var):

| İş | Nesne isteği |
|---|---|
| Sayfa yenileme (8 saniye içinde dönen) | 2 |
| Sayfayı açma / kapatma, kişi başına | 14 / 13 |
| Oda açma, 4 davet, 5 giriş | 16 |
| Maç, baştaki "maçta" haberi dahil | 307 (yaklaşık 250'si oyuncu girdisi) |
| Maçtan çıkış haberi, beş kişi | 65 |

Beş kişinin sayfayı açıp üç maç oynayıp kapattığı bir akşam 1.025 istek tutar, maç başına 342. Yani günde **yaklaşık 290 dolu maç**; 140 saniyelik üçüncü gecede yaklaşık 225. Önce istek hakkı biter; süre hakkı 900 maça yeter. Botlu maçlar ve arkadaş listesi kısa oyuncular daha ucuzdur. Girdi sayısı rastgele oynayan istemciyle ölçüldü, gerçek oyuncuda değişebilir. Hak bitince üyelik ve odalar ertesi güne kadar çalışmaz; ana sayfa ve tek kişilik oyun açılmaya devam eder.

Biri siteye doğrudan istek yağdırırsa günlük hak yine de biter; ücretsiz planda buna karşı kesin bir önlem yok.

## Yerelde çalıştırma

```
npm install
npm run dev        # http://localhost:8787, giriş gerekmez
npm test           # yaklaşık 6 dakika, sunucuyu kendi açıp kapatır
```

Testler gerçek sunucuyu boş bir kapıda açar. `giris.mjs` ve `sahte.mjs` yalnız testte kullanılır, yayına gitmez.

## Yayınlama (Cloudflare paneli)

1. dash.cloudflare.com → **Workers & Pages** → **Create application** → **GitHub**.
2. GitHub'a izin ver, `gece-nobeti` deposunu seç.
3. Hiçbir alanı değiştirme. Ad `gece-nobeti` kalmalı, yoksa yayın hata verir. **Save and Deploy**.
4. Bitince adres görünür: `https://gece-nobeti.<hesap-adın>.workers.dev`.
5. Bu adresi `public/config.js` içindeki `server` alanına yaz; GitHub Pages'e gelenler oyuna yönlenir.

Bundan sonra ana dala her gönderim kendiliğinden yayınlanır. O an süren maçlar yarıda kalıp lobiye dönebilir; yayını sakin saatte yap.

Yayından önce: `public/js` ya da `public/css` değiştiyse `index.html` içindeki `?v=` sayısını artır (bu dosyalar telefonda bir yıl saklanır). Eski sayfayla konuşamayacak bir protokol değişikliğinde `server/ayar.js` içindeki `SURUM` da artar.

## Kayıtlar

Panel → Worker → **Observability**. Yalnız olaylar (`oda`, `mac`, `macson`) ve hatalar (`"hata"`) yazılır; ad, kimlik, IP yazılmaz. Hata aramak için `hata` yaz.

## Kapatma

1. **Settings → Builds → Disconnect**: yeni gönderim siteyi geri açmasın.
2. Geçici: **Settings → Domains & Routes** → workers.dev satırında **Disable**. Veriler durur.
3. Kalıcı: Worker ayarlarından Worker'ı sil. Bütün üyelikler de silinir, geri gelmez.

Eski sürüme dönmek için **Deployments** sekmesinden önceki sürümü seç.
