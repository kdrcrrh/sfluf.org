// Takvim bölümü: adımların durumu ve 18–20 Aralık çevresindeki daire.
(() => {
  // Tarihi geçen adım "Tamamlandı", ilk gelecek adım "Sıradaki" olur
  let siradakiBulundu = false;
  document.querySelectorAll("#steps li").forEach((li) => {
    const ilkGun = li.dataset.date;
    const sonGun = li.dataset.end || ilkGun;
    const etiket = li.querySelector(".tag");

    if (sonGun < BUGUN) {
      li.classList.add("done");
      etiket.textContent = "Tamamlandı";
    } else if (ilkGun <= BUGUN) {
      li.classList.add("now");
      siradakiBulundu = true;
      etiket.textContent = "Bugün";
    } else if (!siradakiBulundu) {
      li.classList.add("now");
      siradakiBulundu = true;
      etiket.textContent = "Sıradaki";
    } else {
      etiket.textContent = "Yaklaşıyor";
    }
  });

  // Elle çizilmiş daire
  const takvim = document.getElementById("cal");
  const daire = document.getElementById("circle");
  const tablo = takvim.querySelector("table");
  const ilk = takvim.querySelector('[data-f="start"]');
  const son = takvim.querySelector('[data-f="end"]');
  tablo.style.position = "relative";

  const daireyiCiz = () => {
    const en = son.offsetLeft + son.offsetWidth - ilk.offsetLeft + 12;
    const boy = ilk.offsetHeight + 8;
    daire.style.left = tablo.offsetLeft + ilk.offsetLeft - 8 + "px";
    daire.style.top = tablo.offsetTop + ilk.offsetTop - 5 + "px";
    daire.setAttribute("width", en + 4);
    daire.setAttribute("height", boy + 4);
    daire.setAttribute("viewBox", `0 0 ${en + 4} ${boy + 4}`);

    const x = (oran) => en * oran;
    const y = (oran) => boy * oran;
    const yol = daire.querySelector("path");
    yol.setAttribute(
      "d",
      `M ${x(0.55)} ${y(0.08)}
       C ${x(0.95)} ${y(0.02)}, ${x(1.02)} ${y(0.55)}, ${x(0.9)} ${y(0.82)}
       C ${x(0.75)} ${y(1.05)}, ${x(0.2)} ${y(1.06)}, ${x(0.06)} ${y(0.78)}
       C ${x(-0.04)} ${y(0.5)}, ${x(0.1)} ${y(0.12)}, ${x(0.5)} ${y(0.1)}
       C ${x(0.62)} ${y(0.09)}, ${x(0.7)} ${y(0.14)}, ${x(0.74)} ${y(0.2)}`,
    );
    yol.style.setProperty("--len", Math.ceil(yol.getTotalLength()));
  };
  daireyiCiz();
  document.fonts.ready.then(daireyiCiz);
  addEventListener("resize", daireyiCiz);

  new IntersectionObserver(
    ([kayit], gozcu) => {
      if (!kayit.isIntersecting) return;
      takvim.classList.add("drawn");
      gozcu.disconnect();
    },
    { threshold: 0.6 },
  ).observe(takvim);
})();
