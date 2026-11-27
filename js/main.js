/**
 * Comportamiento del menú móvil.
 * El resto de la página es HTML y CSS puros: no hay más JS porque
 * no hace falta — mantiene la página rápida y funcionando aunque
 * JavaScript falle o esté desactivado.
 */
(function () {
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('navLinks');
  if (!toggle || !nav) return;

  function closeMenu() {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }

  function openMenu() {
    nav.classList.add('open');
    toggle.setAttribute('aria-expanded', 'true');
  }

  toggle.addEventListener('click', function () {
    var isOpen = nav.classList.contains('open');
    isOpen ? closeMenu() : openMenu();
  });

  // Cerrar al elegir un enlace o al presionar Escape.
  nav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMenu();
  });

  // Si la pantalla crece más allá del punto de quiebre móvil,
  // deja el menú en su estado de escritorio (siempre visible).
  window.matchMedia('(min-width: 900px)').addEventListener('change', function (e) {
    if (e.matches) closeMenu();
  });
})();
