/* =========================================================
   HERO — typed role rotation + subtle photo parallax
   ========================================================= */
(function () {
  var typedTarget = document.getElementById('typed-role');
  if (typedTarget && window.Typed) {
    new Typed('#typed-role', {
      strings: [
        'Technology Leader',
        'Agentic AI Specialist',
        'Engineering Manager',
        'Full-Stack MERN Engineer',
        'Automation Architect'
      ],
      typeSpeed: 45,
      backSpeed: 28,
      backDelay: 1400,
      startDelay: 300,
      loop: true,
      showCursor: false
    });
  } else if (typedTarget) {
    typedTarget.textContent = 'Technology Leader & Agentic AI Specialist';
  }

  var photo = document.querySelector('.hero__photo-wrapper');
  if (photo && !window.matchMedia('(hover: none), (pointer: coarse)').matches) {
    var hero = document.getElementById('hero');
    hero.addEventListener('mousemove', function (e) {
      var rect = hero.getBoundingClientRect();
      var relX = (e.clientX - rect.left) / rect.width - 0.5;
      var relY = (e.clientY - rect.top) / rect.height - 0.5;
      photo.style.transform = 'translate(' + (relX * 16) + 'px,' + (relY * 16) + 'px)';
    }, { passive: true });
    hero.addEventListener('mouseleave', function () {
      photo.style.transform = 'translate(0, 0)';
    });
  }
})();
