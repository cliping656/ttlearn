'use strict';
/* TikTok editor iPhone responsive fix (iPhone 17 Pro Max / Dynamic Island).
   Injected via nginx sub_filter like key-ui. No app code changed. */
(function () {
  // 1) Full-screen on iPhone: cover the notch / Dynamic Island safe areas.
  var meta = document.querySelector('meta[name="viewport"]');
  if (!meta) {
    meta = document.createElement('meta');
    meta.name = 'viewport';
    document.head.appendChild(meta);
  }
  meta.setAttribute('content', 'width=device-width, initial-scale=1, viewport-fit=cover');

  var css = [
    'html{background:#000000;-webkit-text-size-adjust:100%;}',
    'body{background:#000000 !important;width:100%;max-width:100vw;overflow-x:hidden;}',
    'img,video{max-width:100%;}',
    /* Bottom nav / tab bar: keep above the iPhone home indicator */
    'nav,[class*="bottom-nav"],[class*="tab-bar"]{padding-bottom:env(safe-area-inset-bottom,0px);}',
    /* Top bars: keep below Dynamic Island */
    'header,[class*="top-bar"],[class*="app-bar"]{padding-top:env(safe-area-inset-top,0px);}',
    /* Analytics metric cards: 2 columns must fit 390-440px screens */
    /* iPhone 17 Pro Max: 512px shell poori width le */
    '@media (max-width:560px){',
    '.max-w-lg{max-width:100vw !important;width:100% !important;}',
    /* Tab/chip wali row kat-ti thi (Followe, Custom) - ab wrap hogi, sab dikhega */
    '[class*="overflow-x-auto"],[class*="overflow-x-scroll"],[class*="scrollbar-hide"]{flex-wrap:wrap !important;overflow-x:visible !important;row-gap:6px;}',
    '.overflow-x-auto>div{flex-wrap:wrap !important;white-space:normal !important;gap:14px !important;}',
    'body>*{max-width:100vw;}',
    '}',
    '@media (max-width:480px){',
    '[class*="grid"]{max-width:100vw;}',
    'table{display:block;overflow-x:auto;-webkit-overflow-scrolling:touch;}',
    '}'
  ].join('\n');

  var style = document.createElement('style');
  style.id = 'tt-responsive-04';
  style.textContent = css;
  document.head.appendChild(style);
})();
