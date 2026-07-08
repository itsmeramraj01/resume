/* =========================================================
   CAREER TIMELINE
   Reveals items as they scroll into view and lets each card
   expand/collapse its responsibilities, tech, and impact.
   ========================================================= */
(function () {
  var items = document.querySelectorAll('.timeline-item');
  if (!items.length) return;

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2, rootMargin: '0px 0px -80px 0px' });

    items.forEach(function (item) { io.observe(item); });
  } else {
    items.forEach(function (item) { item.classList.add('is-visible'); });
  }

  function toggleCard(content) {
    var isExpanded = content.classList.toggle('is-expanded');
    content.setAttribute('aria-expanded', String(isExpanded));
  }

  document.querySelectorAll('.timeline-item__content').forEach(function (content) {
    content.addEventListener('click', function () { toggleCard(content); });
    content.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleCard(content);
      }
    });
  });

  // Auto-expand the most recent role so visitors see full detail immediately
  var first = document.querySelector('.timeline-item__content');
  if (first) toggleCard(first);
})();
