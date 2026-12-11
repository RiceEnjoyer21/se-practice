/* Project search (FR-14): client-side only, nothing is sent anywhere. */
(function () {
  'use strict';

  function currentLang() {
    return (window.PortfolioI18N && window.PortfolioI18N.currentLang()) || 'en';
  }

  function msg(form, key) {
    var region = form.querySelector('.search-message');
    if (!region) { return; }
    var text = window.PortfolioI18N ? window.PortfolioI18N.translate(key) : key;
    region.textContent = text || '';
  }

  function clearMessage(form) {
    var region = form.querySelector('.search-message');
    if (region) { region.textContent = ''; }
  }

  function showAll() {
    var cards = document.querySelectorAll('#project-list .project-card');
    for (var i = 0; i < cards.length; i++) {
      cards[i].hidden = false;
    }
  }

  function retranslateMessage() {
    var form = document.querySelector('.project-search');
    if (!form) { return; }
    var region = form.querySelector('.search-message');
    if (!region || !region.textContent) { return; }
    if (region.dataset.kind === 'none') {
      msg(form, 'proj.none');
    } else if (region.dataset.kind === 'hint') {
      msg(form, 'proj.hint');
    }
  }

  function init() {
    var form = document.querySelector('.project-search');
    if (!form) { return; }

    var input = form.querySelector('.search-input');
    var cards = document.querySelectorAll('#project-list .project-card');

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var query = input.value.trim();
      if (query.length < 2 || query.length > 30) {
        var region = form.querySelector('.search-message');
        if (region) { region.dataset.kind = 'hint'; }
        msg(form, 'proj.hint');
        /* R2 (review, corrected): drop the previous filter so the list matches
           the box, and return the focus to the field so the query can be fixed */
        showAll();
        input.focus();
        input.select();
        return;
      }
      var needle = query.toLowerCase();
      var visible = 0;
      for (var i = 0; i < cards.length; i++) {
        var haystack = cards[i].textContent.toLowerCase();
        var match = haystack.indexOf(needle) > -1;
        cards[i].hidden = !match;
        if (match) { visible++; }
      }
      var region = form.querySelector('.search-message');
      if (visible === 0) {
        if (region) { region.dataset.kind = 'none'; }
        msg(form, 'proj.none');
      } else {
        clearMessage(form);
      }
    });

    form.addEventListener('reset', function () {
      showAll();
      clearMessage(form);
    });

    document.addEventListener('i18n:applied', retranslateMessage);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
