/* Basic GA4 page views for the two owner-selected public pages only.
 * Enhanced Measurement is disabled in the GA4 property.
 * No form, phone-click, custom user ID, or advertising events are configured.
 */
(() => {
  'use strict';
  const allowed = new Map([
    ['/', ['/', 'Home']],
    ['/index.html', ['/', 'Home']],
    ['/about', ['/about.html', 'About Us']],
    ['/about/', ['/about.html', 'About Us']],
    ['/about.html', ['/about.html', 'About Us']]
  ]);
  const page = allowed.get(window.location.pathname);
  if (window.location.protocol !== 'https:' ||
      window.location.hostname !== 'wonderkidsbehavioral.com' ||
      !page || window.location.search || window.location.hash ||
      navigator.globalPrivacyControl === true ||
      navigator.doNotTrack === '1' || window.doNotTrack === '1') return;

  // Avoid attributing a visit to a previous therapy or intake page.
  if (document.referrer) {
    try {
      const previous = new URL(document.referrer);
      if (previous.search || previous.hash ||
          (previous.origin === window.location.origin && !allowed.has(previous.pathname))) return;
    } catch (_) { return; }
  }

  const id = 'G-BEHNQ47SXS';
  const location = 'https://wonderkidsbehavioral.com' + page[0];
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('set', {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    page_location: location,
    page_title: page[1],
    page_referrer: ''
  });
  window.gtag('js', new Date());
  window.gtag('config', id, {
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    page_location: location,
    page_title: page[1],
    page_referrer: ''
  });
  window.gtag('event', 'page_view', {
    send_to: id,
    page_location: location,
    page_title: page[1],
    page_referrer: ''
  });

  const script = document.createElement('script');
  script.async = true;
  script.referrerPolicy = 'no-referrer';
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
  document.head.appendChild(script);
})();
