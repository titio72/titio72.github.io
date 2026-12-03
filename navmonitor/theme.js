// Day / Night / Black colours, like the app. The choice is kept in this browser only.
(function () {
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem('navmonitor-theme'); } catch (e) { /* storage blocked */ }
  root.dataset.theme = /^(day|night|black)$/.test(saved) ? saved : 'day';

  document.addEventListener('DOMContentLoaded', function () {
    var buttons = document.querySelectorAll('.themes button');
    function show() {
      buttons.forEach(function (b) {
        b.setAttribute('aria-pressed', String(b.value === root.dataset.theme));
      });
    }
    buttons.forEach(function (b) {
      b.addEventListener('click', function () {
        root.dataset.theme = b.value;
        try { localStorage.setItem('navmonitor-theme', b.value); } catch (e) { /* storage blocked */ }
        show();
      });
    });
    show();
  });
})();
