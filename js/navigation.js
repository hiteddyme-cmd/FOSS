/* ==========================================================================
   FOSS — Navigation (mobile drawer, header search)
   ========================================================================== */

(function () {
  function initDrawer() {
    const hamburger = document.querySelector('.hamburger');
    const drawer = document.querySelector('.mobile-drawer');
    if (!hamburger || !drawer) return;
    const closeBtn = drawer.querySelector('.close-drawer');
    const scrim = drawer.querySelector('.scrim');

    const open = () => { drawer.classList.add('open'); hamburger.setAttribute('aria-expanded', 'true'); };
    const close = () => { drawer.classList.remove('open'); hamburger.setAttribute('aria-expanded', 'false'); };

    hamburger.addEventListener('click', open);
    closeBtn && closeBtn.addEventListener('click', close);
    scrim && scrim.addEventListener('click', close);
    drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  }

  function initHeaderSearch() {
    document.querySelectorAll('.header-search').forEach(form => {
      form.addEventListener('submit', e => {
        e.preventDefault();
        const input = form.querySelector('input');
        const q = (input.value || '').trim();
        if (q) window.location.href = 'search.html?q=' + encodeURIComponent(q);
      });
    });
  }

  function markActiveNav() {
    const page = document.body.dataset.page;
    if (!page) return;
    document.querySelectorAll('.main-nav a, .mobile-drawer a').forEach(a => {
      if (a.dataset.nav === page) a.classList.add('active');
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initDrawer();
    initHeaderSearch();
    markActiveNav();
  });
})();
