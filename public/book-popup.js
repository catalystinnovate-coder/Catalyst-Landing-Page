/* Booking: every link marked data-book opens the Calendly pop-up. Calendly is loaded only when someone clicks.
   Without JavaScript the link simply opens the Calendly page. data-book carries the pillar so it can pre-fill the first question. */
(function () {
  var loading = null;
  var names = { build: 'Build', lead: 'Lead', grow: 'Grow', intensive: 'The Catalyst Intensive' };
  function load() {
    if (window.Calendly) return Promise.resolve();
    if (loading) return loading;
    loading = new Promise(function (resolve, reject) {
      var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'https://assets.calendly.com/assets/external/widget.css'; document.head.appendChild(l);
      var s = document.createElement('script'); s.src = 'https://assets.calendly.com/assets/external/widget.js'; s.async = true;
      s.onload = resolve; s.onerror = function () { loading = null; reject(); }; document.body.appendChild(s);
    });
    return loading;
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-book]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
    e.preventDefault();
    var q = ['hide_gdpr_banner=1', 'primary_color=006ce7'], svc = a.getAttribute('data-book');
    if (names[svc]) q.push('a1=' + encodeURIComponent(names[svc]));
    var url = a.href + (a.href.indexOf('?') > -1 ? '&' : '?') + q.join('&');
    load().then(function () { window.Calendly.initPopupWidget({ url: url }); }, function () { window.location.href = a.href; });
  });
})();
