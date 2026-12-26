// Çok eski tarayıcıda öteki dosyalar hiç çalışmaz: boş ekranda bırakmayıp söyler. Bilerek eski yazımla.
setTimeout(function () {
  if (window.Ekran) return; var e = document.querySelector('#e-yukle p'); if (!e) return;
  e.textContent = 'Oyun bu tarayıcıda açılamadı. Telefonunu güncelle ya da linki Safari veya Chrome ile aç (iPhone için iOS 15 ve üstü).';
}, 9000);
