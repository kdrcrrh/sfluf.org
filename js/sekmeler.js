// Komite ve program günü sekmeleri. Klavyede ok tuşlarıyla da gezilir.
(() => {
  const sekmeleriKur = (secici) => {
    const sekmeler = [...document.querySelectorAll(secici)];

    const goster = (secilen) => {
      sekmeler.forEach((sekme) => {
        const acik = sekme === secilen;
        const panel = document.getElementById(sekme.getAttribute("aria-controls"));
        sekme.setAttribute("aria-selected", acik);
        sekme.tabIndex = acik ? 0 : -1;
        panel.hidden = !acik;
        panel.classList.toggle("show", acik);
      });
    };

    sekmeler.forEach((sekme, i) => {
      sekme.addEventListener("click", () => goster(sekme));
      sekme.addEventListener("keydown", (e) => {
        const son = sekmeler.length - 1;
        const hedefler = {
          ArrowRight: i === son ? 0 : i + 1,
          ArrowDown: i === son ? 0 : i + 1,
          ArrowLeft: i === 0 ? son : i - 1,
          ArrowUp: i === 0 ? son : i - 1,
          Home: 0,
          End: son,
        };
        if (!(e.key in hedefler)) return;
        e.preventDefault();
        const hedef = sekmeler[hedefler[e.key]];
        goster(hedef);
        hedef.focus();
      });
    });
  };

  sekmeleriKur(".tab");
  sekmeleriKur(".day");
})();
