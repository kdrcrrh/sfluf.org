// Başvur bölümü: metin ve buton, ayarlar.js'teki tarihlere göre değişir.
(() => {
  const metin = document.getElementById("basvuruMetni");
  const buton = document.getElementById("basvuruButonu");
  const durum = document.getElementById("basvuruDurumu");

  if (BUGUN > AYARLAR.basvuruKapanis) {
    metin.textContent = "Delege başvuruları sona erdi. Kabul mektupları e-postayla gönderilir.";
    durum.textContent = "Başvurular kapandı";
    return;
  }

  if (BUGUN < AYARLAR.basvuruAcilis) return; // sayfadaki hazır metin kalır

  metin.textContent = AYARLAR.basvuruFormu
    ? "Delege başvuruları açık. Formu bireysel olarak doldurman yeterli."
    : "Delege başvuruları açık. Form bağlantısı @sfl.uf Instagram profilinde.";

  if (AYARLAR.basvuruFormu) {
    buton.href = AYARLAR.basvuruFormu;
    buton.querySelector("span").textContent = "Başvuru formunu aç";
  }
})();
