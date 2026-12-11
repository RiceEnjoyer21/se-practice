/* Random neon-flicker timing for the saloon sign (decorative only).
   All motion is CSS; this only toggles a class at random intervals.
   Under prefers-reduced-motion the CSS side ignores it entirely. */
(function () {
  'use strict';

  function flickerLoop() {
    var neon = document.querySelector('.scene-svg .neon');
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

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', flickerLoop);
  } else {
    flickerLoop();
  }
})();
