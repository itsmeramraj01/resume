/* =========================================================
   CINEMATIC LOADER
   Simulates a short progress ramp, then fades the loader out
   and unlocks scroll. Dispatches "app:loaded" when done.
   ========================================================= */
(function () {
  var loaderEl = document.getElementById('loader');
  var barEl = document.getElementById('loader-bar');
  var pctEl = document.getElementById('loader-pct');

  if (!loaderEl) return;

  document.body.classList.add('no-scroll');

  var progress = 0;
  var target = 0;
  var raf;

  function bump() {
    target = Math.min(target + Math.random() * 18 + 8, 100);
  }

  function tick() {
    progress += (target - progress) * 0.18;
    if (target - progress < 0.5) progress = target;
    var shown = Math.min(Math.round(progress), 100);
    barEl.style.width = shown + '%';
    pctEl.textContent = shown + '%';

    if (progress >= 100) {
      finish();
      return;
    }
    raf = requestAnimationFrame(tick);
  }

  function finish() {
    cancelAnimationFrame(raf);
    setTimeout(function () {
      loaderEl.classList.add('is-hidden');
      document.body.classList.remove('no-scroll');
      window.dispatchEvent(new CustomEvent('app:loaded'));
    }, 250);
  }

  var steps = [0, 1, 2, 3].map(function (i) { return i * 220 + 150; });
  steps.forEach(function (delay) { setTimeout(bump, delay); });
  setTimeout(function () { target = 100; }, 1200);

  window.addEventListener('load', function () {
    target = Math.max(target, 60);
  });

  requestAnimationFrame(tick);

  // Safety net: never block the site for more than ~4s
  setTimeout(function () {
    if (!loaderEl.classList.contains('is-hidden')) finish();
  }, 4000);
})();
