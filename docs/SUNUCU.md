# Sunucu

Cloudflare Workers üzerinde çalışır, ücretsiz plan yeter. Sayfa ve oyun aynı adresten gelir. Arayüz sözleşmesi `MIMARI.md` 4-7. bölümlerdedir.

## Parçalar

| Dosya | İş |
|---|---|
| `server/index.js` | Giriş kapısı: `/api/*`, `/ws/*`, `/o/KOD`, `/e/ID`. Çerez, köken denetimi, paylaşım başlığı |
| `server/uye.js` | `Uye`: üye başına bir nesne. Hesap, arkadaşlar, çevrimiçi durumu, davet |
| `server/oda.js` | `Oda`: oda başına bir nesne. Lobi uyur, maçta saniyede 30 tik döner |
| `server/sinir.js` | `Sinir`: ağ (IP) başına kayıt ve kurtarma sayacı. IP yazılmaz, yalnız özeti nesnenin adıdır; süre dolunca silinir |
| `server/ayar.js` | Bütün sınırlar ve süreler |
| `public/_headers` | Durağan dosyaların güvenlik ve önbellek başlıkları |

Sır ve kurtarma kodu yalnız SHA-256 özeti olarak durur. 400 gün girilmeyen hesap kendiliğinden silinir. Cloudflare'in Rate Limiting bağlantısı kullanılmadı: belgelerinde ücretsiz planda çalıştığı yazmıyor.

## Sınırlar

- Üye: 60 arkadaş, 30 bekleyen istek, 5 cihaz, 10 dakikada 12 oda ve 30 arkadaş isteği.
- Kurtarma: 10 yanlış denemede 15 dakika kilit. Aynı ağdan 15 dakikada 20 deneme, saatte 40 yeni kayıt.
- Mesaj: 512 bayt. Bozuk ya da çok sık yollayanın bağlantısı kapanır.
- Oda: herkes koparsa 10 dakika durur, hareketsiz kalırsa 2 saatte kapanır. Maçta kopanın yeri 60 saniye saklanır.

## Ücretsiz planın yettiği yer

Günlük haklar 03.00'te (UTC gece yarısı) sıfırlanır: 100.000 Worker isteği, 100.000 nesne isteği (gelen 20 mesaj = 1 istek), 13.000 GB-sn süre, 100.000 satır yazma.

Yerelde ölçülen, beş gerçek istemcili 100 saniyelik maç: 268 nesne isteği, 12,5 GB-sn, 14 satır, 6 Worker isteği. Yani günde **yaklaşık 350 dolu maç**; önce istek hakkı biter, onun da yaklaşık %85'i oyuncu girdisidir. 140 saniyelik üçüncü gecede yaklaşık 260. Botlu maçlar daha ucuzdur. Hak bitince üyelik ve odalar ertesi güne kadar çalışmaz; ana sayfa ve tek kişilik oyun açılmaya devam eder.

## Yerelde çalıştırma

```
npm install
npm run dev        # http://localhost:8787, giriş gerekmez
npm test           # yaklaşık 5 dakika, sunucuyu kendi açıp kapatır
```

Testler gerçek sunucuyu boş bir kapıda açar. `test/server/giris.mjs` yalnız testte kullanılır, yayına gitmez.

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
