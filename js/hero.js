// Açılış ekranı: kayan kurdele yazısı ve geri sayım.
(() => {
  // Kurdele yazısı
  const yazi = document.getElementById("ribbonText");
  if (!HAREKETI_AZALT) {
    const metin = yazi.parentNode;
    let tekrarUzunlugu = 0; // yazı kurdelede 4 kez tekrar ediyor
    let konum = 0;
    let sonAn = performance.now();
    let gorunuyor = true;

    const olc = () => (tekrarUzunlugu = metin.getComputedTextLength() / 4);
    olc();
    document.fonts.ready.then(olc);

    new IntersectionObserver(([kayit]) => (gorunuyor = kayit.isIntersecting)).observe(metin.closest("section"));

    const kaydir = (an) => {
      const gecen = Math.min(64, an - sonAn);
      sonAn = an;
      if (gorunuyor && tekrarUzunlugu) {
        konum = (konum + gecen * 0.045) % tekrarUzunlugu;
        yazi.setAttribute("startOffset", (-konum).toFixed(1));
      }
      requestAnimationFrame(kaydir);
    };
    requestAnimationFrame(kaydir);
  }

  // Geri sayım
  const hedef = new Date(AYARLAR.forumBaslangici).getTime();
  const kutu = document.getElementById("countdown");
  const yaz = (ad, deger) => (kutu.querySelector(`[data-cd="${ad}"]`).textContent = deger);
  const ikiHane = (n) => String(n).padStart(2, "0");

  const say = () => {
    const saniye = Math.max(0, Math.floor((hedef - Date.now()) / 1000));
    yaz("d", Math.floor(saniye / 86400));
    yaz("h", ikiHane(Math.floor(saniye / 3600) % 24));
    yaz("m", ikiHane(Math.floor(saniye / 60) % 60));
    yaz("s", ikiHane(saniye % 60));
    if (saniye === 0) kutu.querySelector(".cd-label").innerHTML = "SFLUF'26 başladı<br>Adapazarı, Sakarya";
  };
  say();
  setInterval(say, 1000);
})();
