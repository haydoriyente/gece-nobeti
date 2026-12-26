# MANIGHT: mimari sözleşme

Bu dosya bağlayıcıdır. Bir arayüzü değiştirmek gerekiyorsa önce burada değiştir, sahibine haber ver.

## 1. Ürün

- Telefonda tarayıcıdan oynanan, yatay, yukarıdan bakışlı parti oyunu. 1 doktor, 4 çocuk. Boş yerleri bot doldurur.
- Hedef kitle: psikiyatri servislerinde çalışanlar ve arkadaşları. Türkçe. Reklam, satın alma, serbest metin sohbeti YOK.
- İçerik yasakları: iğne, bağlama/kısıtlama, elektrot/şok, tanı adı, "deli/delirmek" sözcükleri, gerçek hasta ya da hastane adı. Mizah nöbetin saçmalığından gelir, hastalıktan değil. Çocuklar sevimli ve güçlüdür, mağdur değildir.
- Tanıdık kalıplar (Brawl Stars, Among Us, Stumble Guys): takma adla hemen başlama, arkadaş kodu, çevrimiçi arkadaş listesi, "+" boş yere davet, davet penceresi, paylaşılabilir link, boş yere bot, 3-2-1 sayımı, hazır ifadeler, sonuçta "gecenin yıldızı", rövanşta takım dağılmaz ve doktorluk sırayla geçer.

## 2. Klasörler ve sahipler

| Yol | İş | Sahip |
|---|---|---|
| `public/js/sim.js`, `public/js/netcode.js`, `public/js/audio.js`, `test/oyun/`, `docs/DINAMIK.md` | Kurallar, botlar, tahmin, olay sesleri | DİNAMİK |
| `public/js/game.js`, `public/js/ust.js`, `public/css/hud.css`, `test/arayuz/dokunma.py` | Döngü, dokunma, maç içi göstergeler, oyun hissi | KONTROL |
| `src/sahne/`, `public/js/sahne.js` (derlenmiş), `public/img/kar/`, `test/gorsel/` | 3B sahne, karakterler, ışık, kamera, karakter görselleri | SANAT |
| `public/index.html`, `public/css/style.css`, `public/css/yazi.css`, `public/font/`, `public/js/ui.js`, `public/js/net.js`, `public/js/simge.js`, `public/gizlilik.html`, `public/manifest.webmanifest`, `public/img/` (kar hariç), kök `index.html`, `README.md` | Marka, ekranlar, simge takımı | MARKA |
| `server/`, `wrangler.jsonc`, `package.json`, `test/server/`, `docs/SANAT.md`, `docs/MIMARI.md` | Sunucu, sözleşmeler | YÖNETİCİ |

Kurallar: Yalnızca kendi dosyalarını değiştir. `git` komutuyla commit/push yapma, YÖNETİCİ yapar. Çatı (React vb.) yok; düz script. Tek derleme adımı 3B sahnedir: `npm run sahne` komutu `src/sahne/` klasörünü esbuild ile `public/js/sahne.js` dosyasına paketler ve sonuç depoya konur (sunucu derlemez). Yorumlar kısa ve Türkçe. Geçici dosyaları depo dışına (`/home/claude/tmp-<ad>/`) koy.

`public/` iki yerde çalışır: Cloudflare Worker kökü (`https://x.workers.dev/`) ve GitHub Pages alt klasörü (`/gece-nobeti/public/`). Bu yüzden bütün yollar GÖRELİ. Kök `index.html` yalnızca `public/` klasörüne yönlendirir.

Script sırası (`index.html`): `config.js, js/sim.js, js/netcode.js, js/audio.js, js/simge.js, js/net.js, js/ust.js, js/game.js, js/ui.js`; `js/sahne.js` `async` yüklenir, menü onu beklemez. Sürüm eki `?v=N` hepsinde aynı.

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
`Oyun.solo({role:'doc'|'kid', night, ch})`, `Oyun.online(baslaMesaji)`, `Oyun.attract(bool)` (menü arkasında bot maçı), `Oyun.el('sag'|'sol')` (tuşların yeri; değersiz çağrı okur, `nb-el` anahtarında saklanır), `Oyun.stop()`, `Oyun.result` geri çağrıları: `Oyun.onEnd = sonuc => {}`, `Oyun.onExit = () => {}` (oyuncu maçtan çıktı). Oyun ekranı kendi `#oyun` öğesini doldurur, dik telefonda kendini 90° çevirir. Menüler dönmez, dik ve yatay ekrana uyum sağlar.

`sonuc = {win:'doc'|'kids', me:'doc'|'k0'.., online:bool, night, stars, score, chaos, players:[{kim, ch, name, human, st:{...}, puan}], yildiz:{kim, unvan, neden}, tip}`

### `Simge` (simge.js, MARKA)
- `Simge.svg(ad)` satır içi SVG; adlar: `melatonin nefes aile oyun sohbet cizelge resim ilac firlat kos agla atil tamam tuzak cirpin araba sabun ordek arti paylas arkadas ayar ses sessiz duraklat cikis tac kopyala bot doktor kalem geri` ve yaramazlık simgeleri `zil duvar oyuncak sebil yatak tv kasik kale telefon cay`.
- `Simge.COL` tedavi renkleri. `Simge.kar(av, mood)` karakter görselinin göreli yolu: `img/kar/{0-5}-{mutlu|saskin|uyku|kizgin}.webp` (şeffaf, 320×320, SANAT üretir).

### `Sahne` (sahne.js, SANAT)
Dünyayı çizer; yazı, balon, ok, ad ÇİZMEZ. S'yi okur, değiştirmez. Dünya birimi sim ile aynıdır (0-1280 × 0-720).
- `Sahne.baslat(canvas)` → `true|false` (WebGL yoksa `false`; KONTROL bunu nazik bir iletiyle gösterir). Tekrar çağrılabilir, bağlam kaybını kendi toparlar.
- `Sahne.boyut(w, h, dpr, {ust,alt,sol,sag})`: css piksel; son bölüm göstergelerin kapladığı kenar payı. Dik tutulan telefonda sahne css ile 90° döndürülür; `Sahne` bunu bilmez.
- `Sahne.kare(S, {dt, clock, role:'doc'|'kid'|null, me, izle:{x,y}|null, sars:0-1, mod:'oyna'|'vitrin', sade:bool})`: bir kare çizer. `izle` kameranın izlediği nokta, `sade` azaltılmış hareket.
- `Sahne.ekran(x, y, yukseklik)` → `{x, y, icinde}`: dünya noktasının css piksel karşılığı (balon, ad, ok için). `yukseklik` sim birimi (karakter boyu yaklaşık 75).
- `Sahne.olay(e)`: sim olayını (`catch, hit, slip, duck, prank, fix, dash, lunge, miss, dodge, calm, land, rage...`) efekte çevirir.
- `Sahne.isitma()`: gölgelendiricileri menüdeyken hazırlar; ilk maç takılmaz.
- `Sahne.bilgi()` → `{cagri, ucgen, ms, kalite}`.

### `Ust` (ust.js, KONTROL)
`Ust.kur, soyle, yazi, kare, sil`. Çakışma önceliği: eylem simgesi > balon > ekran dışı oku.
`#ust` 2B tuvali ya da HTML katmanı: konuşma balonları, adlar, "sen" işareti, hedef oku, ilerleme halkası, ekran dışı okları, `PAT!` yazıları.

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

- iPhone SE (2020) ve orta seviye Android'de 60 kare/sn. İlk açılış 4G'de 2 sn altı, toplam indirme 900 KB altı (sahne.js sıkıştırılmış 230 KB altı).
- Dokunma hedefi en az 44 px. Yazı en az 13 px (oyunda gerçek ekranda da). `prefers-reduced-motion` desteklenir.
- Metinler kısa, düz, doğal Türkçe. Emoji simge olarak kullanılmaz.
- Bitti demeden önce gerçekten çalıştırılıp ekran görüntüsüyle bakılmış olmalı.

## 10b. Dokunma kuralları

- Düğme olmayan her nokta yönlendirme koludur. Ölü bölge 7, tam hız 24 css piksel; ölçüler sahne ölçeğine bağlı değildir.
- Son sürükleyen parmak kazanır, o kalkınca önceki sürer. Kart ya da mola açılınca basılı parmak unutulmaz.
- Düğmeden başlayan 18 pikselden uzun sürükleme yöne döner. Yakalanınca ekranın her yeri çırpınma tuşudur.
- Arayüz testleri çizmeyen bir sahne vekiliyle koşar; `sayfa(..., sahne=True)` gerçek sahneyi yükler.

## 10c. Yakalama ve nişan (çevrimiçi)

- Doktorun telefonu, ekranda çocuğa değdiği tikte `{t:'i',k,d,f,y}` yollar (`y`: çocuk 0-3). Sunucu çocuğun son 0,27 sn'deki yerlerine bakıp onaylar (`Sim.iddia`). Kart beklemeden açılır, sorular onayla gelir. Telefon susarsa sunucu 0,3 sn sonra kendisi yakalar.
- Atılmanın nişan payını telefon hesaplar, sunucu ikinci kez hesaplamaz.
- Ölçüm: `node test/oyun/yakala.mjs`.
- Karakter ağları `npm run sahne` ile `public/js/kar.bin` dosyasına yazılır; giriş sayfasında 3B çalışmaz.

## 11. MANIGHT dönüşümünde değişmeyenler

- Çerez, üye, arkadaş, oda ve davet düzeni aynen kalır; var olan üyeler kaybolmaz. localStorage anahtarları değişmez.
- İçerik yasakları (bölüm 1) sürer. Tek istisna oyunun adı: "MANIGHT" ve altındaki "manic night". Oyun metninde "mani", "manik" ya da başka tanı sözcüğü geçmez.
- Sim değişikliği paket biçimini bozarsa `server/ayar.js` `SURUM` artırılır (YÖNETİCİ yapar, haber ver).
- Her an çalışır halde bırak: yarım değişiklikle dosya bırakma. YÖNETİCİ ara kayıt alır.
