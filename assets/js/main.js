/* Shared behaviour: mobile menu + optional video embed */
(function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('primary-nav');
  if (toggle && nav) {
    var setOpen = function (open) {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open);
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) { setOpen(false); toggle.focus(); }
    });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
  }

  // Video: only active when a real embeddable URL is added to data-video-src
  var video = document.querySelector('[data-video]');
  if (video && video.dataset.videoSrc) {
    video.tabIndex = 0;
    video.setAttribute('role', 'button');
    video.setAttribute('aria-label', 'Play video about Aberdeen Mumbai');
    var play = function () {
      var f = document.createElement('iframe');
      f.src = video.dataset.videoSrc + (video.dataset.videoSrc.indexOf('?') > -1 ? '&' : '?') + 'autoplay=1';
      f.title = 'Discover Aberdeen Mumbai video';
      f.allow = 'autoplay; encrypted-media; picture-in-picture';
      f.allowFullscreen = true;
      video.innerHTML = '';
      video.removeAttribute('role');
      video.appendChild(f);
    };
    video.addEventListener('click', play);
    video.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); play(); } });
  }
})();
