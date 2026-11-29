/* Hero: Startanimation (fotorealistisch, Higgsfield nach Blender-Render der Containex-Pläne der Plus Line) läuft beim Öffnen einmal ab
   und bleibt auf der fertigen Anlage stehen. Kein Scrollen nötig. */
(function () {
  "use strict";
  var box = document.querySelector("[data-hero]");
  if (!box) return;
  var vid = box.querySelector(".hero-vid"), poster = box.querySelector(".hero-poster");
  var cap = document.querySelector("[data-cap]"), bar = document.querySelector(".hero-bar i");
  // Untertitel passend zur Animation (Sekunden): Erdgeschoss, Obergeschoss, fertig
  var CAPS = [
    [0, "Plus Line: Modul für Modul zum Gebäude."],
    [2.8, "Das Obergeschoss wird einfach aufgesetzt."],
    [5.2, "Zwei Geschosse aus sechs Modulen, bezugsfertig übergeben."]
  ];
  function showEnd() {
    if (vid) vid.remove();
    poster.hidden = false;
    cap.textContent = CAPS[CAPS.length - 1][1];
    if (bar) bar.style.transform = "scaleX(1)";
  }
  if (!vid || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { showEnd(); return; }

  vid.addEventListener("timeupdate", function () {
    var t = vid.currentTime, txt = CAPS[0][1];
    for (var k = 0; k < CAPS.length; k++) if (t >= CAPS[k][0]) txt = CAPS[k][1];
    if (cap.textContent !== txt) cap.textContent = txt;
    if (bar && vid.duration) bar.style.transform = "scaleX(" + Math.min(1, t / vid.duration).toFixed(3) + ")";
  });
  vid.addEventListener("ended", function () {
    cap.textContent = CAPS[CAPS.length - 1][1];
    if (bar) bar.style.transform = "scaleX(1)";
  });
  vid.addEventListener("error", showEnd, true);
  // Falls der Browser Autoplay blockiert (Stromsparmodus o. ä.): fertige Anlage zeigen
  var p = vid.play && vid.play();
  if (p && p.catch) p.catch(showEnd);
})();
