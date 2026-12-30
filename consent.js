// Google Analytics and Microsoft Clarity start only when HubSpot's cookie banner reports consent.
// Where no banner applies (see the countries set in HubSpot, Privacy & Consent, Cookies), HubSpot reports
// consent at once. If HubSpot's script is blocked, nothing starts.
(function () {
  'use strict';
  var GA = 'G-S0K1G9R1XX', CLARITY = 'xbm9f6q1t6', started = false;
  window.dataLayer = window.dataLayer || [];
  // Pages may call gtag() at any time. Before consent the call is dropped, not queued.
  window.gtag = function () { if (started) window.dataLayer.push(arguments); };

  function load(src) {
    var s = document.createElement('script');
    s.async = true;
    s.src = src;
    document.head.appendChild(s);
  }

  function start() {
    if (started) return;
    started = true;
    window.gtag('js', new Date());
    window.gtag('config', GA);
    load('https://www.googletagmanager.com/gtag/js?id=' + GA);
    window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments); };
    window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' });
    load('https://www.clarity.ms/tag/' + CLARITY);
  }

  // Also clears cookies from visits before the banner existed.
  function clear() {
    document.cookie.split(';').forEach(function (pair) {
      var name = pair.split('=')[0].trim();
      if (!/^(_ga|_gid|_clck|_clsk)/.test(name)) return;
      ['', '; domain=' + location.hostname, '; domain=.' + location.hostname].forEach(function (domain) {
        document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + domain;
      });
    });
  }

  var hsp = window._hsp = window._hsp || [];
  hsp.push(['addPrivacyConsentListener', function (consent) {
    var analytics = consent && consent.categories && consent.categories.analytics;
    // With a choice per category, "allowed" alone does not mean that analytics was accepted.
    if (typeof analytics === 'boolean' ? analytics : consent && consent.allowed) return start();
    if (started) {
      window['ga-disable-' + GA] = true;
      window.clarity('consent', false);
    }
    clear();
    // Scripts that already run cannot be unloaded, so a withdrawn consent reloads the page.
    if (started) location.reload();
  }]);

  // The banner in the site's colours, at the bottom so that it does not cover the menu. Both buttons look the same.
  var style = document.createElement('style');
  style.textContent = [
    '#hs-eu-cookie-confirmation#hs-eu-cookie-confirmation { top: auto !important; bottom: 16px !important; left: 16px !important; right: 16px !important; width: auto !important; max-width: 760px !important; margin: 0 auto !important; transform: none !important; background: #1a1a1a !important; border: 1px solid #333 !important; border-radius: 12px !important; box-shadow: 0 8px 32px rgba(0, 0, 0, .6) !important; }',
    '#hs-eu-cookie-confirmation #hs-eu-cookie-confirmation-inner { background: none !important; padding: 18px 20px !important; max-width: none !important; }',
    '#hs-eu-cookie-confirmation #hs-eu-cookie-confirmation-inner, #hs-eu-cookie-confirmation #hs-eu-cookie-confirmation-inner p { color: #f0f0f0 !important; font: 14px/1.55 Inter, system-ui, sans-serif !important; }',
    '#hs-eu-cookie-confirmation #hs-eu-cookie-confirmation-inner a:not([role=button]) { color: #f5a623 !important; }',
    '#hs-eu-cookie-confirmation #hs-eu-confirmation-button, #hs-eu-cookie-confirmation #hs-eu-decline-button { background: #f5a623 !important; border: 1px solid #f5a623 !important; color: #0d0d0d !important; font: 600 14px/1.4 Inter, system-ui, sans-serif !important; border-radius: 6px !important; }',
    '#hs-eu-cookie-confirmation :focus-visible { outline: 2px solid #f0f0f0 !important; outline-offset: 2px !important; }'
  ].join('\n');
  document.head.appendChild(style);

  document.addEventListener('click', function (event) {
    if (event.target.closest && event.target.closest('[data-cookie-settings]')) window._hsp.push(['showBanner']);
  });
})();
