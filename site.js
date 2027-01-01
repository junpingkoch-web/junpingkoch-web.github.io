/* Junping Koch — Zero-Build Trilingual, Theme, Nav & Cookie Consent Controller */
(function () {
  'use strict';

  var LANG_KEY = 'siteLang';
  var THEME_KEY = 'siteTheme';
  var CONSENT_KEY = 'cookieConsent';
  var SUPPORTED_LANGS = ['de', 'en', 'zh'];

  function detectLang() {
    try {
      var saved = localStorage.getItem(LANG_KEY);
      if (saved && SUPPORTED_LANGS.indexOf(saved) !== -1) return saved;
    } catch (e) {}
    var nav = (navigator.language || navigator.userLanguage || '').toLowerCase();
    if (nav.indexOf('zh') === 0) return 'zh';
    if (nav.indexOf('en') === 0) return 'en';
    if (nav.indexOf('de') === 0) return 'de';
    return 'de';
  }

  function applyLang(lang, persist) {
    if (SUPPORTED_LANGS.indexOf(lang) === -1) lang = 'de';
    var root = document.documentElement;
    root.setAttribute('data-lang', lang);
    root.setAttribute('lang', lang);
    if (persist) {
      try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
    }
    var btns = document.querySelectorAll('.lang-btn[data-set-lang]');
    for (var i = 0; i < btns.length; i++) {
      var active = btns[i].getAttribute('data-set-lang') === lang;
      btns[i].classList.toggle('is-active', active);
      btns[i].setAttribute('aria-pressed', active ? 'true' : 'false');
    }
    var titleMeta = document.querySelector('meta[name="title-' + lang + '"]');
    if (titleMeta && titleMeta.getAttribute('content')) {
      document.title = titleMeta.getAttribute('content');
    }
  }

  function isCurrentlyDark() {
    var attr = document.documentElement.getAttribute('data-theme');
    if (attr === 'dark') return true;
    if (attr === 'light') return false;
    return !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
  }

  function applyTheme(theme, persist) {
    if (theme === 'dark' || theme === 'light') {
      document.documentElement.setAttribute('data-theme', theme);
      if (persist) {
        try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
      }
    }
    var toggle = document.getElementById('theme-toggle');
    if (toggle) {
      toggle.setAttribute('aria-pressed', isCurrentlyDark() ? 'true' : 'false');
    }
  }

  function initNav() {
    var nav = document.querySelector('.site-nav');
    var btn = document.getElementById('nav-menu-btn');
    if (!nav || !btn) return;
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    var links = nav.querySelectorAll('.nav-links a');
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener('click', function () {
        nav.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
      });
    }
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && nav.classList.contains('is-open')) {
        nav.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
        btn.focus();
      }
    });
  }

  function initCookieBanner() {
    if (typeof window.__tcfapi === 'function') return;
    var saved = null;
    try { saved = localStorage.getItem(CONSENT_KEY); } catch (e) {}
    if (saved === 'granted' || saved === 'denied') return;

    var banner = document.createElement('div');
    banner.className = 'cookie-banner';
    banner.setAttribute('role', 'region');
    banner.setAttribute('aria-label', 'Cookie settings');
    banner.innerHTML =
      '<div class="cookie-text">' +
        '<span data-lang="de">Diese Website nutzt Cookies für Statistik und Werbung.</span>' +
        '<span data-lang="en">This site uses cookies for analytics and ads.</span>' +
        '<span data-lang="zh">本站使用 Cookie 用于统计访问与展示广告。</span>' +
      '</div>' +
      '<div class="cookie-actions">' +
        '<button type="button" id="cc-reject" class="cookie-btn cookie-btn--reject">' +
          '<span data-lang="de">Nur essenziell</span>' +
          '<span data-lang="en">Essential only</span>' +
          '<span data-lang="zh">仅必要</span>' +
        '</button>' +
        '<button type="button" id="cc-accept" class="cookie-btn cookie-btn--accept">' +
          '<span data-lang="de">Akzeptieren</span>' +
          '<span data-lang="en">Accept</span>' +
          '<span data-lang="zh">接受</span>' +
        '</button>' +
      '</div>';
    document.body.appendChild(banner);

    function decide(granted) {
      try { localStorage.setItem(CONSENT_KEY, granted ? 'granted' : 'denied'); } catch (e) {}
      if (typeof window.__applyCookieConsent === 'function') {
        window.__applyCookieConsent(granted);
      } else if (typeof window.gtag === 'function') {
        var val = granted ? 'granted' : 'denied';
        window.gtag('consent', 'update', {
          ad_storage: val,
          ad_user_data: val,
          ad_personalization: val,
          analytics_storage: val
        });
      }
      banner.remove();
    }

    document.getElementById('cc-accept').addEventListener('click', function () { decide(true); });
    document.getElementById('cc-reject').addEventListener('click', function () { decide(false); });
  }

  function boot() {
    applyLang(detectLang(), false);
    var savedTheme = null;
    try { savedTheme = localStorage.getItem(THEME_KEY); } catch (e) {}
    applyTheme(savedTheme, false);

    var langBtns = document.querySelectorAll('.lang-btn[data-set-lang]');
    for (var i = 0; i < langBtns.length; i++) {
      langBtns[i].addEventListener('click', function () {
        applyLang(this.getAttribute('data-set-lang'), true);
      });
    }

    var themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', function () {
        applyTheme(isCurrentlyDark() ? 'light' : 'dark', true);
      });
    }

    initNav();
    initCookieBanner();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
