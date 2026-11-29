// Forum günlerinde programda o günü açar ve o an süren satırı işaretler.
(() => {
  const panel = document.querySelector(`.sched-panel[data-date="${BUGUN}"]`);
  if (!panel) return;

  document.getElementById(panel.getAttribute("aria-labelledby")).click();

  const isaretle = () => {
    // "17.05" biçiminde; metin olarak karşılaştırılır
    const simdi = new Date()
      .toLocaleTimeString("tr-TR", { timeZone: "Europe/Istanbul", hour: "2-digit", minute: "2-digit" })
      .replace(":", ".");

    panel.querySelectorAll("li").forEach((li) => {
      const [bas, bit] = li.querySelector("time").textContent.split(" – ");
      li.classList.toggle("simdi", Boolean(bit) && bas <= simdi && simdi < bit);
    });
  };
  isaretle();
  setInterval(isaretle, 30000);
})();
