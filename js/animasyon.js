// Kaydırınca beliren öğeler. Görünümleri css/animasyon.css içinde.
(() => {
  if (HAREKETI_AZALT || !("IntersectionObserver" in window)) return;
  document.documentElement.classList.add("js");

  // Tek başına beliren öğeler
  const tekler =
    ".eyebrow, h2, .lede, .letter, .who, .cal, .add-cal, .folder, .days, .day-head, .sched, .stamp, " +
    ".posts .btn, .apply-bar, .apply .wrap > p:not(.eyebrow), .apply .hero-actions, .deadline, .foot";

  // Çocukları sırayla beliren listeler
  const gruplar = ".facts, .steps, .dress, .rule-list, .triptych, .qa, .people, .teams";

  const izle = (oge, sira = 0) => {
    oge.dataset.belir = "";
    oge.style.setProperty("--sira", sira);
    gozcu.observe(oge);
  };

  const gozcu = new IntersectionObserver(
    (kayitlar) => {
      kayitlar.forEach((kayit) => {
        if (!kayit.isIntersecting) return;
        kayit.target.classList.add("gorundu");
        gozcu.unobserve(kayit.target);
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -5% 0px" },
  );

  document.querySelectorAll("main > section:not(.hero), footer").forEach((bolum) => {
    bolum.querySelectorAll(tekler).forEach((oge) => {
      if (!oge.closest('[role="tabpanel"]')) izle(oge);
    });
    bolum.querySelectorAll(gruplar).forEach((grup) => {
      [...grup.children].forEach((oge, i) => izle(oge, Math.min(i, 8)));
    });
  });

  // "3 gün, 5 komite, 100 delege" sayıları sıfırdan sayar
  const sayac = new IntersectionObserver((kayitlar) => {
    kayitlar.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      sayac.unobserve(target);
      const son = Number(target.textContent);
      const baslangic = performance.now();
      const adim = (an) => {
        const oran = Math.min(1, (an - baslangic) / 1200);
        target.textContent = Math.round(son * (1 - (1 - oran) ** 3));
        if (oran < 1) requestAnimationFrame(adim);
      };
      requestAnimationFrame(adim);
    });
  });
  document.querySelectorAll(".fact b").forEach((b) => {
    if (/^\d+$/.test(b.textContent)) sayac.observe(b);
  });
})();
