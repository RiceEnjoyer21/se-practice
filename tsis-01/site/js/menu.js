/* Burger menu for viewports under 1480 px (FR-01). */
(function () {
  'use strict';

  function init() {
    var button = document.querySelector('.burger');
    var nav = document.getElementById('site-nav');
    if (!button || !nav) { return; }

    function close() {
      nav.classList.remove('is-open');
      button.setAttribute('aria-expanded', 'false');
    }

    button.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      button.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    var links = nav.querySelectorAll('a');
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener('click', close);
    }

    document.addEventListener('keydown', function (e) {
      /* R8 (review): close only an open menu and give the focus back */
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        close();
        button.focus();
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
