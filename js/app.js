/* =========================================================
   APP BOOTSTRAP
   Fires the hero entrance animation once the loader finishes.
   Uses GSAP if the CDN loaded successfully; falls back to a
   plain CSS class so the hero is never stuck invisible.
   ========================================================= */
(function () {
  var heroContent = document.querySelector('.hero__content');
  var heroVisual = document.querySelector('.hero__visual');

  function playHeroEntrance() {
    if (window.gsap) {
      var tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.from('.hero__badge', { y: 20, opacity: 0, duration: 0.6 })
        .from('.hero__name', { y: 30, opacity: 0, duration: 0.7 }, '-=0.35')
        .from('.hero__title', { y: 20, opacity: 0, duration: 0.6 }, '-=0.4')
        .from('.hero__tagline', { y: 20, opacity: 0, duration: 0.6 }, '-=0.4')
        .from('.hero__actions .btn', { y: 16, opacity: 0, duration: 0.5, stagger: 0.1 }, '-=0.35')
        .from('.hero__social-link', { y: 16, opacity: 0, duration: 0.4, stagger: 0.08 }, '-=0.3')
        .from(heroVisual, { scale: 0.85, opacity: 0, duration: 0.8 }, '-=0.7');
    } else if (heroContent && heroVisual) {
      heroContent.style.opacity = 1;
      heroVisual.style.opacity = 1;
    }
  }

  window.addEventListener('app:loaded', playHeroEntrance, { once: true });

  // Safety net if the loader event never fires (e.g. script error upstream)
  setTimeout(function () {
    if (heroContent && heroContent.style.opacity !== '0') return;
    playHeroEntrance();
  }, 4500);
})();
