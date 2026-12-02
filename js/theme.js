/* ==========================================================================
   FOSS — Theme (Light / Dark / System)
   ========================================================================== */

const FOSSTheme = (() => {
  const KEY = 'foss-theme';
  const mq = window.matchMedia('(prefers-color-scheme: dark)');

  function resolved(pref) {
    if (pref === 'system') return mq.matches ? 'dark' : 'light';
    return pref;
  }

  function apply(pref) {
    document.documentElement.setAttribute('data-theme', resolved(pref));
    document.querySelectorAll('.theme-toggle button').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.theme === pref);
      btn.setAttribute('aria-pressed', btn.dataset.theme === pref ? 'true' : 'false');
    });
  }

  function get() {
    return localStorage.getItem(KEY) || 'system';
  }

  function set(pref) {
    localStorage.setItem(KEY, pref);
    apply(pref);
  }

  function init() {
    apply(get());
    mq.addEventListener('change', () => {
      if (get() === 'system') apply('system');
    });
    document.querySelectorAll('.theme-toggle button').forEach(btn => {
      btn.addEventListener('click', () => set(btn.dataset.theme));
    });
  }

  return { init, get, set };
})();

document.addEventListener('DOMContentLoaded', FOSSTheme.init);
