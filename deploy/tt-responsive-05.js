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
  style.id = 'tt-responsive-05';
  style.textContent = css;
  document.head.appendChild(style);

  /* Video analysis page: chaaron tab ek hi row me (real TikTok jaisa),
     aur metric value (Total play time 1h:08m:13s) ek line me. */
  var TAB_LABELS = ['Inspiration', 'Overview', 'Viewers', 'Engagement'];
  function fixVideoAnalysis() {
    var els = document.querySelectorAll('button,a,div,span');
    var tabs = [];
    els.forEach(function (el) {
      var t = (el.textContent || '').trim();
      if (TAB_LABELS.indexOf(t) !== -1 && el.children.length === 0) tabs.push(el);
    });
    if (tabs.length >= 3) {
      var row = tabs[0].parentElement;
      // Upar wala flex container dhoondo jisme saare tab hon
      for (var i = 0; i < 4 && row; i++) {
        var inside = tabs.filter(function (t) { return row.contains(t); }).length;
        if (inside >= 3) break;
        row = row.parentElement;
      }
      if (row) {
        row.style.setProperty('flex-wrap', 'nowrap', 'important');
        row.style.setProperty('display', 'flex', 'important');
        row.style.setProperty('width', '100%', 'important');
        row.style.setProperty('gap', '0', 'important');
        row.style.setProperty('overflow-x', 'visible', 'important');
        tabs.forEach(function (t) {
          var cell = t;
          while (cell.parentElement && cell.parentElement !== row) cell = cell.parentElement;
          cell.style.setProperty('flex', '1 1 0', 'important');
          cell.style.setProperty('min-width', '0', 'important');
          cell.style.setProperty('padding-left', '2px', 'important');
          cell.style.setProperty('padding-right', '2px', 'important');
          t.style.setProperty('white-space', 'nowrap', 'important');
          t.style.setProperty('font-size', '14px', 'important');
          t.style.setProperty('text-align', 'center', 'important');
        });
      }
    }
    // Metric cards ki badi value ek line me
    document.querySelectorAll('div,span,p').forEach(function (el) {
      if (el.children.length !== 0) return;
      var t = (el.textContent || '').trim();
      if (/^\d+h:\d+m:\d+s$/.test(t) || /^\d+:\d+m:\d+s$/.test(t)) {
        el.style.setProperty('white-space', 'nowrap', 'important');
        el.style.setProperty('font-size', 'clamp(18px,5.6vw,26px)', 'important');
      }
    });
  }
  fixVideoAnalysis();
  setInterval(fixVideoAnalysis, 800);
})();
