// Visitor counts for the SafeClip pages, in the same Google Analytics property as the rest of yoahka.com.
// Google's own script always sets cookies, so it isn't used here: this sends the few counts itself, with a random
// number that's forgotten when the page closes. Nothing is stored in the browser, so every page view looks like
// a new visitor. This uses the address Google's script reports to, which Google doesn't document: if SafeClip
// pages stop showing up in Analytics, look here first.
// This is only for the website. The SafeClip extension itself has no analytics.
(function () {
  var ID = 'G-04GNC61G4Z';
  window.scTrack = function () {};
  if (location.protocol === 'file:' || /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname)) return;   // local testing

  var now = Math.floor(Date.now() / 1000), rand = Math.floor(Math.random() * 2147483647), n = 0, start = Date.now();
  window.scTrack = function (name) {
    try {
      n++;
      var p = { v: '2', tid: ID, cid: rand + '.' + now, sid: String(now), sct: '1', seg: '1', _p: String(rand), _s: String(n),
        ul: (navigator.language || '').toLowerCase(), sr: screen.width + 'x' + screen.height,
        dl: location.href.split('#')[0], dt: document.title, dr: document.referrer, npa: '1', en: name };
      if (n === 1) { p._fv = '1'; p._ss = '1'; } else p._et = String(Date.now() - start);
      fetch('https://www.google-analytics.com/g/collect?' + new URLSearchParams(p),
        { method: 'POST', mode: 'no-cors', credentials: 'omit', keepalive: true }).catch(function () {});
    } catch (e) { /* never break the page */ }
  };
  window.scTrack('page_view');
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="chromewebstore.google.com/detail/onnknodmllngbndfmedlnookbajfolpn"]');
    if (a) window.scTrack('safeclip_add_to_chrome');
  });
})();
