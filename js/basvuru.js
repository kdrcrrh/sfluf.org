// Başvur bölümü: metin ve HEMEN BAŞVUR şeridi, ayarlar.js'teki tarihlere göre değişir.
(() => {
  const metin = document.getElementById("basvuruMetni");
  const serit = document.getElementById("basvuruSeridi");
  const durum = document.getElementById("basvuruDurumu");

  if (BUGUN > AYARLAR.basvuruKapanis) {
    metin.textContent = "Delege başvuruları sona erdi. Kabul mektupları e-postayla gönderilir.";
    durum.textContent = "Başvurular kapandı";
    return;
  }

  if (BUGUN < AYARLAR.basvuruAcilis) return; // sayfadaki hazır metin kalır

  metin.textContent = "Delege başvuruları açık. Başvurular ile ilgili tüm bilgiler Instagram'da.";

  if (AYARLAR.basvuruFormu) {
    serit.href = AYARLAR.basvuruFormu;
    serit.target = "_blank";
    serit.rel = "noopener";
    serit.setAttribute("aria-label", "Hemen başvur: başvuru formunu aç");
  }
})();
