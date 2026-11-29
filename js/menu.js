// Üst menü: arka plan, okuma çizgisi, telefon menüsü, etkin bağlantı.
(() => {
  const nav = document.getElementById("nav");
  const dugme = nav.querySelector(".burger");
  const menu = document.getElementById("menu");
  const sayfa = document.querySelectorAll("main, footer");

  const kaydirma = () => {
    const toplam = document.documentElement.scrollHeight - innerHeight;
    nav.classList.toggle("scrolled", scrollY > 30);
    nav.style.setProperty("--okunan", toplam > 0 ? scrollY / toplam : 0);
  };
  addEventListener("scroll", kaydirma, { passive: true });
  kaydirma();

  // Telefon menüsü
  [...menu.children].forEach((li, i) => li.style.setProperty("--sira", i));

  const menuyuAyarla = (acik) => {
    nav.classList.toggle("open", acik);
    dugme.setAttribute("aria-expanded", acik);
    dugme.setAttribute("aria-label", acik ? "Menüyü kapat" : "Menüyü aç");
    document.documentElement.style.overflow = acik ? "hidden" : "";
    sayfa.forEach((s) => (s.inert = acik));
  };
  const acikMi = () => nav.classList.contains("open");

  dugme.addEventListener("click", () => menuyuAyarla(!acikMi()));
  menu.addEventListener("click", (e) => {
    if (e.target.closest("a") && acikMi()) menuyuAyarla(false);
  });
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && acikMi()) {
      menuyuAyarla(false);
      dugme.focus();
    }
  });
  // Ekran genişleyip masaüstü menüsüne geçilirse kapat
  matchMedia("(min-width: 1081px)").addEventListener("change", () => menuyuAyarla(false));

  // Ekrandaki bölümün bağlantısını işaretle
  const baglantilar = [...menu.querySelectorAll("a:not(.btn)")];
  const gozcu = new IntersectionObserver(
    (kayitlar) => {
      kayitlar.forEach((kayit) => {
        if (!kayit.isIntersecting) return;
        baglantilar.forEach((a) => {
          if (a.hash === "#" + kayit.target.id) a.setAttribute("aria-current", "true");
          else a.removeAttribute("aria-current");
        });
      });
    },
    { rootMargin: "-45% 0px -50% 0px" },
  );
  document.querySelectorAll("main > section[id]").forEach((bolum) => gozcu.observe(bolum));
})();
