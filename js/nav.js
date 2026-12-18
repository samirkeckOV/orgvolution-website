// Desktop-Untermenüs: öffnen per Klick; schließen per Escape, Klick daneben oder Fokuswechsel.
(function () {
  var buttons = document.querySelectorAll('.desk-nav .dd > button');
  function set(b, open) {
    b.setAttribute('aria-expanded', String(open));
    document.getElementById(b.getAttribute('aria-controls')).hidden = !open;
  }
  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      var open = b.getAttribute('aria-expanded') !== 'true';
      buttons.forEach(function (o) { set(o, o === b && open); });
    });
    b.parentNode.addEventListener('focusout', function (e) {
      if (e.relatedTarget && !b.parentNode.contains(e.relatedTarget)) set(b, false);
    });
    b.parentNode.addEventListener('click', function (e) { if (e.target.closest('a')) set(b, false); });
  });
  document.addEventListener('click', function (e) {
    buttons.forEach(function (b) { if (!b.parentNode.contains(e.target)) set(b, false); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    buttons.forEach(function (b) {
      if (b.getAttribute('aria-expanded') === 'true') { set(b, false); b.focus(); }
    });
  });
})();
