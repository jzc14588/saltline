
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }

  const analyticsConsent = /(?:^|;\s*)cookie_consent=accepted(?:;|$)/.test(document.cookie)
    ? 'granted'
    : 'denied';
  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: analyticsConsent,
  });
  gtag('js', new Date());
  gtag('config', 'G-LF08F24M6X');
