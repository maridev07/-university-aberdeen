/* Hero slider: arrows, dots, keyboard. No autoplay (better for accessibility and performance). */
(function () {
  var root = document.querySelector('[data-slider]');
  if (!root) return;
  var slides = root.querySelectorAll('.slide');
  var dots = document.querySelectorAll('.dots .dot');
  var current = 0;

  function show(i) {
    current = (i + slides.length) % slides.length;
    slides.forEach(function (s, n) {
      s.hidden = n !== current;
      s.classList.toggle('is-active', n === current);
    });
    dots.forEach(function (d, n) {
      if (n === current) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current');
    });
  }
  root.querySelector('.slider-btn--prev').addEventListener('click', function () { show(current - 1); });
  root.querySelector('.slider-btn--next').addEventListener('click', function () { show(current + 1); });
  dots.forEach(function (d, n) { d.addEventListener('click', function () { show(n); }); });
  root.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });
})();
