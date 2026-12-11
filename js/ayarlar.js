// Sitede tarihlere ve başvuru bağlantısına bağlı her şey buradan okunur.
const AYARLAR = {
  // Geri sayımın biteceği an (Türkiye saati)
  forumBaslangici: "2026-12-18T17:00:00+03:00",

  // Delege başvurularının ilk ve son günü
  basvuruAcilis: "2026-12-01",
  basvuruKapanis: "2026-12-10",

  // Başvurular 10 Aralık 2026'da kapandı; form bağlantıları siteden kaldırıldı.
};

// Türkiye saatine göre bugün, "2026-12-01" biçiminde
const BUGUN = new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Istanbul" });

const HAREKETI_AZALT = matchMedia("(prefers-reduced-motion: reduce)").matches;
