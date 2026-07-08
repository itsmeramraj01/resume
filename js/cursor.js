/* =========================================================
   CUSTOM MAGNETIC CURSOR
   Disabled automatically on touch devices via CSS media query;
   this script still runs harmlessly if so.
   ========================================================= */
(function () {
  var dot = document.getElementById('cursor-dot');
  var ring = document.getElementById('cursor-ring');
  if (!dot || !ring) return;

  if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return;

  var mouseX = 0, mouseY = 0;
  var ringX = 0, ringY = 0;

  window.addEventListener('mousemove', function (e) {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top = mouseY + 'px';
    dot.classList.add('is-active');
    ring.classList.add('is-active');
  }, { passive: true });

  function raf() {
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    ring.style.left = ringX + 'px';
    ring.style.top = ringY + 'px';
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  var hoverSelector = 'a, button, .galaxy__node, .timeline-item__content, .tag, [role="button"]';

  document.addEventListener('mouseover', function (e) {
    if (e.target.closest(hoverSelector)) ring.classList.add('is-hover');
  });
  document.addEventListener('mouseout', function (e) {
    if (e.target.closest(hoverSelector)) ring.classList.remove('is-hover');
  });

  document.addEventListener('mouseleave', function () {
    dot.classList.remove('is-active');
    ring.classList.remove('is-active');
  });
})();
