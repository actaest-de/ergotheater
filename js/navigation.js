/* Keep the mobile menu usable when the legacy Bootstrap bundle is unavailable. */
(function () {
  'use strict';
  var button = document.querySelector('.navbar-toggler[aria-controls="navbar-2"]');
  var menu = document.getElementById('navbar-2');
  if (!button || !menu) return;
  function setOpen(open) {
    menu.classList.toggle('show', open);
    button.setAttribute('aria-expanded', String(open));
  }
  button.addEventListener('click', function (event) {
    if (window.jQuery && window.jQuery.fn && window.jQuery.fn.collapse) return;
    event.preventDefault();
    setOpen(button.getAttribute('aria-expanded') !== 'true');
  });
  menu.addEventListener('click', function (event) {
    if (window.jQuery && window.jQuery.fn && window.jQuery.fn.collapse) return;
    if (event.target.closest('a') && window.matchMedia('(max-width: 991.98px)').matches) setOpen(false);
  });
  document.addEventListener('keydown', function (event) {
    if (window.jQuery && window.jQuery.fn && window.jQuery.fn.collapse) return;
    if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      button.focus();
    }
  });
}());
