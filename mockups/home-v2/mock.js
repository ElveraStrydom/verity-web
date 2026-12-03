/* Verity home v2 — MOCKUP ONLY. Scroll-in fade, mock cookie banner. No network. */
(function () {
  var root = document.documentElement;
  root.classList.add('js');

  var items = document.querySelectorAll('.reveal');
  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (calm || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  }

  // Mock cookie banner: both buttons just close it. Nothing is stored, nothing loads.
  var banner = document.getElementById('cookie');
  if (banner) {
    banner.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-cookie]');
      if (b) { banner.hidden = true; }
    });
  }
})();
