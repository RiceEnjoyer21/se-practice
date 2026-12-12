/* Language switching (FR-07).
   Priority: ?lang= > localStorage("lang") > browser language > "en".
   No reload: texts are replaced in place, the visitor stays in the same section. */
(function () {
  'use strict';

  var STORAGE_KEY = 'lang';
  var SUPPORTED = ['kk', 'ru', 'en'];
  var FALLBACK = 'en';

  function dict(code) {
    return (window.I18N && window.I18N[code]) || null;
  }

  function normalize(code) {
    code = String(code || '').toLowerCase();
    if (code.indexOf('-') > -1) { code = code.split('-')[0]; }
    return SUPPORTED.indexOf(code) > -1 ? code : null;
  }

  function storageGet() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      return null;
    }
  }

  function storageSet(code) {
    try {
      localStorage.setItem(STORAGE_KEY, code);
    } catch (e) {
      /* localStorage unavailable: keep working via ?lang= */
    }
  }

  function fromUrl() {
    try {
      var q = new URLSearchParams(window.location.search);
      return normalize(q.get('lang'));
    } catch (e) {
      return null;
    }
  }

  function fromBrowser() {
    var candidates = [];
    if (navigator.language) { candidates.push(navigator.language); }
    if (navigator.languages) { candidates = candidates.concat(navigator.languages); }
    for (var i = 0; i < candidates.length; i++) {
      var match = normalize(candidates[i]);
      if (match) { return match; }
    }
    return null;
  }

  function detect() {
    return fromUrl() || normalize(storageGet()) || fromBrowser() || FALLBACK;
  }

  function translate(key, dictCode) {
    var d = dict(dictCode);
    if (d && Object.prototype.hasOwnProperty.call(d, key)) { return d[key]; }
    var fb = dict(FALLBACK);
    if (fb && Object.prototype.hasOwnProperty.call(fb, key)) { return fb[key]; }
    return null;
  }

  function currentLang() {
    return document.documentElement.getAttribute('lang') || FALLBACK;
  }

  function apply(code) {
    document.documentElement.setAttribute('lang', code);

    var title = document.querySelector('title[data-i18n-title]');
    if (title) {
      var t = translate(title.getAttribute('data-i18n-title'), code);
      if (t) { title.textContent = t; }
    }

    var desc = document.querySelector('meta[name="description"][data-i18n-content]');
    if (desc) {
      var d = translate(desc.getAttribute('data-i18n-content'), code);
      if (d) { desc.setAttribute('content', d); }
    }

    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-i18n');
      var text = translate(key, code);
      if (text !== null) {
        if (nodes[i].hasAttribute('data-year')) {
          text = text.replace('{year}', String(new Date().getFullYear()));
        }
        nodes[i].textContent = text;
      }
    }

    var attrs = document.querySelectorAll('[data-i18n-attr]');
    for (var j = 0; j < attrs.length; j++) {
      var spec = attrs[j].getAttribute('data-i18n-attr').split(':', 2);
      var attrName = spec[0];
      var attrKey = spec[1];
      var value = translate(attrKey, code);
      if (value !== null) { attrs[j].setAttribute(attrName, value); }
    }

    var buttons = document.querySelectorAll('.lang-switch [data-lang]');
    for (var k = 0; k < buttons.length; k++) {
      var active = buttons[k].getAttribute('data-lang') === code;
      buttons[k].setAttribute('aria-pressed', active ? 'true' : 'false');
    }

    /* R1 (review): carry the language in links between the two pages, so it
       survives even when localStorage is blocked (AC-03). */
    var pageLinks = document.querySelectorAll('a[href]');
    for (var p = 0; p < pageLinks.length; p++) {
      var href = pageLinks[p].getAttribute('href');
      var m = /^(index|privacy)\.html(\?[^#]*)?(#.*)?$/.exec(href);
      if (m) {
        pageLinks[p].setAttribute('href', m[1] + '.html?lang=' + code + (m[3] || ''));
      }
    }

    document.dispatchEvent(new CustomEvent('i18n:applied', { detail: { lang: code } }));
  }

  function updateUrl(code) {
    try {
      var url = new URL(window.location.href);
      url.searchParams.set('lang', code);
      window.history.replaceState(null, '', url);
    } catch (e) {
      /* history API unavailable: keep current URL */
    }
  }

  function bindSwitch() {
    var buttons = document.querySelectorAll('.lang-switch [data-lang]');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener('click', function () {
        var code = this.getAttribute('data-lang');
        storageSet(code);
        apply(code);
        updateUrl(code);
      });
    }
  }

  window.PortfolioI18N = {
    init: function () {
      var code = detect();
      if (!fromUrl() && storageGet() !== code) { storageSet(code); }
      apply(code);
      updateUrl(code);
      bindSwitch();
    },
    currentLang: currentLang,
    translate: function (key) { return translate(key, currentLang()); }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', window.PortfolioI18N.init);
  } else {
    window.PortfolioI18N.init();
  }
})();
