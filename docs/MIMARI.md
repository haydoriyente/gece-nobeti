# Gece nöbeti: mimari sözleşme

Bu dosya bağlayıcıdır. Bir arayüzü değiştirmek gerekiyorsa önce burada değiştir, sahibine haber ver.

## 1. Ürün

- Telefonda tarayıcıdan oynanan, yatay, yukarıdan bakışlı parti oyunu. 1 doktor, 4 çocuk. Boş yerleri bot doldurur.
- Hedef kitle: psikiyatri servislerinde çalışanlar ve arkadaşları. Türkçe. Reklam, satın alma, serbest metin sohbeti YOK.
- İçerik yasakları: iğne, bağlama/kısıtlama, elektrot/şok, tanı adı, "deli/delirmek" sözcükleri, gerçek hasta ya da hastane adı. Mizah nöbetin saçmalığından gelir, hastalıktan değil. Çocuklar sevimli ve güçlüdür, mağdur değildir.
- Tanıdık kalıplar (Brawl Stars, Among Us, Stumble Guys): takma adla hemen başlama, arkadaş kodu, çevrimiçi arkadaş listesi, "+" boş yere davet, davet penceresi, paylaşılabilir link, boş yere bot, 3-2-1 sayımı, hazır ifadeler, sonuçta "gecenin yıldızı", rövanşta takım dağılmaz ve doktorluk sırayla geçer.

## 2. Klasörler ve sahipler

| Yol | İş | Sahip |
|---|---|---|
| `public/js/sim.js` | Kurallar, botlar (sunucu ve tarayıcı ortak) | YÖNETİCİ |
| `public/js/netcode.js` | Girdi kuyruğu, paket, tahmin, ara değer (ortak) | YÖNETİCİ |
| `public/js/game.js`, `public/css/hud.css` | Oyun döngüsü, dokunma, maç içi göstergeler | YÖNETİCİ |
| `server/`, `wrangler.jsonc`, `package.json`, `test/server/` | Sunucu | SUNUCU |
| `public/index.html`, `public/css/style.css`, `public/js/net.js`, `public/js/ui.js`, `public/gizlilik.html`, `public/manifest.webmanifest`, `public/config.js`, kök `index.html` | Ekranlar, bağlantı | ARAYÜZ |
| `public/js/draw.js`, `public/img/` | Çizim, simge, logo, paylaşım görseli | GÖRSEL |
| `public/js/audio.js` | Müzik, efekt, titreşim | SES |

Kurallar: Yalnızca kendi dosyalarını değiştir. `git` komutuyla commit/push yapma, YÖNETİCİ yapar. Derleme adımı, çatı (React vb.) yok; düz script. Yorumlar kısa ve Türkçe. Geçici dosyaları depo dışına (`/home/claude/tmp-<ad>/`) koy.

`public/` iki yerde çalışır: Cloudflare Worker kökü (`https://x.workers.dev/`) ve GitHub Pages alt klasörü (`/gece-nobeti/public/`). Bu yüzden bütün yollar GÖRELİ. Kök `index.html` yalnızca `public/` klasörüne yönlendirir.

Script sırası (`index.html`): `config.js, js/sim.js, js/netcode.js, js/audio.js, js/draw.js, js/net.js, js/game.js, js/ui.js`. Sürüm eki `?v=N` hepsinde aynı.

## 3. Karakterler ve roller

- Karakter dizini `ch`: 0 Roket, 1 Pamuk, 2 Zıpır, 3 Fırtına, 4 Bıcır. `NobetSim.NAMES`, `NobetSim.TRAITS`, `NobetSim.PERKS` (oyuncuya gösterilecek kısa özellik metni), `NobetSim.TRAPS[ch]` (`araba|sabun|ordek`).
- Avatar = sevdiği karakter (`0-4`) ya da `5` doktor.
- Oda: 5 koltuk. `slot 0` doktor, `slot 1-4` çocuk. Bir çocuk karakteri aynı anda tek kişide olur.

## 4. HTTP uçları

Bütün yanıtlar JSON. Hata: `{"err":"kod"}` ve uygun HTTP kodu. Kimlik: `nb` çerezi (HttpOnly, Secure, SameSite=Lax, Path=/, 400 gün). Çerez değeri `id.sır`. Sunucuda yalnız SHA-256 özeti durur. Değiştiren isteklerde ve WebSocket'te `Origin` aynı köken olmalı.

- `GET /api/health` → `{ok:true, v}`
- `GET /api/me` → `{me}` ya da 401. `me = {id, name, av}`
- `POST /api/register {name, av}` → `{me, kurtarma}` + çerez. Zaten çerezli geçerli üye varsa onu döndürür.
- `POST /api/recover {code}` → `{me}` + çerez. Kod: `id` + gizli bölüm, tireli gösterilir. Yanlış denemede kilit.
- `POST /api/profile {name?, av?}` → `{me}`
- `POST /api/recovery` → `{kurtarma}` (eskisi geçersiz olur)
- `POST /api/logout`, `POST /api/delete` (hesabı ve bütün verisini siler, arkadaş listelerinden düşer)
- `POST /api/rooms {night}` → `{code}`
- `GET /o/KOD` ve `GET /e/UYEID`: `index.html` döner; `<base href="/">` eklenir, paylaşım başlığı davet edene göre yazılır.

`id` aynı zamanda arkadaş kodudur: 7 karakter, `23456789ABCDEFGHJKMNPQRSTUVWXYZ` alfabesi. Oda kodu 5 karakter, aynı alfabe.
Takma ad: 2-12 karakter, harf/rakam/boşluk/`_-.`, baştaki-sondaki boşluk kırpılır, görünmez karakter yok, küçük bir kaba söz süzgeci var. E-posta, telefon, gerçek ad, konum İSTENMEZ.

## 5. `WS /ws/me` (çevrimiçi durumu, arkadaş, davet)

Sunucu → istemci
- `{t:'arkadas', list:[{id,name,av,on}], istek:[{id,name,av}], giden:[id]}`; `on`: 0 çevrimdışı, 1 çevrimiçi, 2 maçta. Bağlanınca ve her değişiklikte tam liste.
- `{t:'davet', from:{id,name,av}, room}`
- `{t:'davetret', id, name}` davet reddedildi
- `{t:'err', err, id?}`

İstemci → sunucu
- `{t:'ekle', id}`, `{t:'kabul', id}`, `{t:'ret', id}`, `{t:'cikar', id}`, `{t:'engelle', id}`
- `{t:'davet', id, room}`, `{t:'davetret', id}`
- `{t:'durum', on:1|2}`

Sınırlar: 60 arkadaş, 30 bekleyen istek, aynı kişiye 5 sn'de bir davet. Engellenen kişi istek ve davet gönderemez. İki taraf birbirini eklerse istek beklemeden arkadaş olurlar.

## 6. `WS /ws/room/KOD` (lobi ve maç)

Sunucu → istemci
- `{t:'oda', code, host:id, st:'lobi'|'sayim'|'oyun'|'son', night, bot:true, slots:[{ch, p:{id,name,av,on}|null}×5], you:slot}`; her değişiklikte tam durum.
- `{t:'say', n:3|2|1}`
- `{t:'basla', init, you:'doc'|'k0'..'k3', tick}`; `init = sim.initPack()`
- `{t:'s', ...}` anlık durum paketi: `sim.pack(kim)` çıktısı + `ack` (bu oyuncunun işlenen son istemci tik'i)
- `{t:'ifade', slot, e}`
- `{t:'son', sonuc}`; `sonuc = sim.result()` + `slots` (kim hangi roldeydi)
- `{t:'pong', c}`, `{t:'err', err}`, `{t:'atildin'}`

İstemci → sunucu
- `{t:'otur', slot}` boş koltuğa geç; `{t:'takas', id}` YOK. `{t:'ch', ch}` karakter seç (doluysa hata)
- `{t:'gece', n}`, `{t:'basla'}`, `{t:'at', id}` yalnız oda sahibi
- `{t:'i', k, d, f}` girdi değişimi (netcode.js üretir, sunucu içeriğe bakmadan `InputQueue.push` ile verir)
- `{t:'ifade', e}` (0-7), 1,2 sn'de bir
- `{t:'rovans'}` sonuçtan lobiye döner. Lobiye dönüşte doktorluk bir sonraki gerçek oyuncuya geçer (eski doktor onun yerine oturur).
- `{t:'ping', c}`, `{t:'ayril'}`

Kurallar: Maç sırasında kopan oyuncunun karakterini bot sürer; 60 sn içinde dönerse geri alır. Oda sahibi 10 sn'den uzun koparsa sahiplik sıradaki gerçek oyuncuya geçer. Son oyuncu çıkınca oda silinir. Maçta gelen yeni kişi botun yerine geçer. Dolu odada `err:'dolu'`.

## 7. Sunucuda maç döngüsü

```js
import '../public/js/sim.js'; import '../public/js/netcode.js';
const { Sim } = globalThis.NobetSim, { InputQueue, TICK, SNAP } = globalThis.NobetNet; // TICK=1/30 sn, SNAP=2 (her 2 tikte paket)
const sim = Sim.online({ night, seed, doc: {human:true, name}, kids: [{ch, human, name} ×4] });
// her tikte
inputs = {}; for (kim of insanlar) inputs[kim] = q[kim].next();   // kim: 'doc' | 'k0'..'k3'
sim.step(TICK, inputs);
if (tick % SNAP === 0) for (kim of insanlar) gonder(kim, {t:'s', ...sim.pack(kim), ack: q[kim].ack}); sim.clearEvents();
if (sim.over) → sim.result()
sim.setHuman(kim, true|false)  // kopma ve dönüş
```

Zamanlayıcı geç kalırsa en çok 5 tik telafi edilir. Hatalı ya da büyük mesaj (512 bayt üstü) sessizce atılır, tekrarında bağlantı kapatılır.

## 8. Tarayıcı modülleri

### `Net` (net.js)
Olay yayıcı: `Net.on(tür, fn)`, `Net.off`. `Net.ready` (Promise<boolean>: sunucu var mı), `Net.me`, `Net.friends`, `Net.room` (son `oda` mesajı).
`register, recover, profile, newRecovery, logout, remove` (Promise), `social(msg)`, `createRoom(night)`, `join(code)`, `leave()`, `send(msg)` (oda soketi). Kopunca artan aralıkla yeniden bağlanır. `Net.rtt` (ms). Oda soketinden gelen her mesaj `Net.on(msg.t)` ile yayılır.

### `Oyun` (game.js)
`Oyun.solo({role:'doc'|'kid', night, ch})`, `Oyun.online(baslaMesaji)`, `Oyun.attract(bool)` (menü arkasında bot maçı), `Oyun.stop()`, `Oyun.result` geri çağrıları: `Oyun.onEnd = sonuc => {}`, `Oyun.onExit = () => {}` (oyuncu maçtan çıktı). Oyun ekranı kendi `#oyun` öğesini doldurur, dik telefonda kendini 90° çevirir. Menüler dönmez, dik ve yatay ekrana uyum sağlar.

`sonuc = {win:'doc'|'kids', me:'doc'|'k0'.., online:bool, night, stars, score, chaos, players:[{kim, ch, name, human, st:{...}, puan}], yildiz:{kim, unvan, neden}, tip}`

### `Ciz` (draw.js)
- `Ciz.frame(ctx, S, view, time, parts, bubbles)`: S'yi okur, değiştirmez.
- `Ciz.svg(ad)` satır içi SVG; adlar: `melatonin nefes aile oyun sohbet cizelge resim ilac firlat kos agla atil tamam tuzak cirpin araba sabun ordek arti paylas arkadas ayar ses sessiz duraklat cikis tac kopyala bot doktor kalem geri`
- `Ciz.COL` tedavi renkleri. `Ciz.portrait(canvas, av, {mood:'mutlu'|'saskin'|'uyku'|'kizgin', bg})` avatar çizer.

`S` alanları (sim ile aynı): `t, cfg.dur, human('doc'|'kid'|null), mi (kendi çocuğunun kids dizini), chaos, flash, doc{x,y,fx,fy,v,stun,slow,tea,tray,nerve,rage,lungeT,slipT,pick,ch,actT,actDur,hurt}, kids[{i(karakter),name,human,x,y,fx,fy,v,calm,held,stun,hid,tired,dodgeT,dashT,slipT,decoy,med,cheek,cry,throwCd,bot,wrig}], spots[{id,x,y,on,prog,who,two,cd}], shots[{x,y,r,kind}], traps[{id,kind,x,y,by,arm}], phone{ring}, tea{ready}, med{on}`.
`parts`: `{x,y,vx,vy,life,s,c,text?,kind?,r?}`, `bubbles`: `{o:{x,y}, text, life}`.

### `Ses` (audio.js)
`Ses.init()` (ilk dokunuşta), `Ses.play(ad)`, `Ses.music('menu'|'oyun'|null)`, `Ses.chaos = 0-100`, `Ses.rage = bool`, `Ses.set({muzik:0-1, efekt:0-1, titresim:bool})`, `Ses.get()`, `Ses.buzz(desen)`. Efekt adları game.js'dekilerin tamamı + `tuzak kay sabun ordek cirp kurtul davet katil say basla ifade`.

## 9. Sonradan netleşenler

- `/ws/me`: istemci 25 sn'de bir `{"t":"ping"}` yollar. Aynı üye odayı ikinci sekmede açarsa eski bağlantı `err:'baska'` alır ve yeniden bağlanmaz.
- Hata kodları: oda girişi `yok dolu uye kapandi`; oda içi `ch-dolu koltuk-dolu yetki simdi-olmaz mac-koptu cok-hizli`; HTTP `bicim ad av giris koken kod kilit cok yogun`.
- `Net` ek alanları: `state last recovery pending lost retry`. `Net.createRoom` odaya da girer.
- `Ses.play(ad, {vol, pan, titre})`; doktorun yakalama sesi `yakala`.
- Yazı tipi `public/font/` içinden gelir, dışarıya istek yoktur.
- Her yayında `index.html` ve `gizlilik.html` içindeki `?v=` artar. Protokol uyumsuz değişirse `server/ayar.js` içindeki `SURUM` da artar.

## 10. Kalite çıtası

- iPhone SE (2020) ve orta seviye Android'de 60 kare/sn. İlk açılış 4G'de 2 sn altı, toplam indirme 600 KB altı.
- Dokunma hedefi en az 44 px. Yazı en az 13 px (oyunda gerçek ekranda da). `prefers-reduced-motion` desteklenir.
- Metinler kısa, düz, doğal Türkçe. Emoji simge olarak kullanılmaz.
- Bitti demeden önce gerçekten çalıştırılıp ekran görüntüsüyle bakılmış olmalı.
