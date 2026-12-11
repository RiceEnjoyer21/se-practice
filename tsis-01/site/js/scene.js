/* Random neon-flicker timing for the saloon sign (decorative only), and
   autoplay of the muted featured video while it is visible.
   The flicker only toggles a class; under prefers-reduced-motion the CSS side
   ignores it, and the video does not autoplay at all. */
(function () {
  'use strict';

  function flickerLoop() {
    var neon = document.querySelector('.sign-svg .neon');
    if (!neon) { return; }
    var delay = 2500 + Math.random() * 6000;
    setTimeout(function () {
      neon.classList.add('is-flicker');
      setTimeout(function () {
        neon.classList.remove('is-flicker');
        flickerLoop();
      }, 350 + Math.random() * 500);
    }, delay);
  }

  /* Tester feedback (§7.4): the muted featured video plays by itself, but only
     while it is on screen, so its 2.5 MB are not part of the first load
     (preload="none", NFR-01). Never under prefers-reduced-motion; the controls
     stay, so the visitor can always pause it (WCAG 2.2.2). */
  function autoplayVideos() {
    var reduce = window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) { return; }
    var videos = document.querySelectorAll('.featured-media video');
    var observer = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        var v = entries[i].target;
        if (entries[i].isIntersecting) {
          if (!v.dataset.userPaused) {
            var p = v.play();
            if (p && p.catch) { p.catch(function () {}); }
          }
        } else if (!v.paused) {
          v.dataset.auto = '1';
          v.pause();
        }
      }
    }, { threshold: 0.5 });
    for (var j = 0; j < videos.length; j++) {
      videos[j].muted = true;
      /* A pause the visitor makes stays: scrolling back does not restart it. */
      videos[j].addEventListener('pause', function (e) {
        var v = e.target;
        if (v.dataset.auto) { delete v.dataset.auto; } else { v.dataset.userPaused = '1'; }
      });
      videos[j].addEventListener('play', function (e) { delete e.target.dataset.userPaused; });
      observer.observe(videos[j]);
    }
  }

  function init() {
    flickerLoop();
    autoplayVideos();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
