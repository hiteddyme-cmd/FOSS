/* ==========================================================================
   FOSS — Global Search
   Searches Name, Description, Category, Tags, Platform, License, Type.
   ========================================================================== */

const FOSSSearch = (() => {
  function matches(r, qLower) {
    const haystacks = [
      r.name, r.description, r.category, r.subcategory, r.type, r.license, r.access,
      ...(r.tags || []), ...(r.platforms || [])
    ];
    return haystacks.some(h => h && String(h).toLowerCase().includes(qLower));
  }

  function score(r, qLower) {
    let s = 0;
    if (r.name && r.name.toLowerCase() === qLower) s += 100;
    else if (r.name && r.name.toLowerCase().startsWith(qLower)) s += 60;
    else if (r.name && r.name.toLowerCase().includes(qLower)) s += 30;
    if (r.tags && r.tags.some(t => t.toLowerCase() === qLower)) s += 25;
    if (r.category && r.category.toLowerCase().includes(qLower)) s += 15;
    if (r.description && r.description.toLowerCase().includes(qLower)) s += 8;
    if (r.featured) s += 5;
    return s;
  }

  function run(query) {
    const q = (query || '').trim().toLowerCase();
    if (!q) return [];
    return FOSSData.all()
      .filter(r => matches(r, q))
      .sort((a, b) => score(b, q) - score(a, q));
  }

  return { run };
})();

function getQueryParam(name) {
  return new URLSearchParams(window.location.search).get(name) || '';
}

async function initSearchPage() {
  await FOSSData.load();
  const q = getQueryParam('q');
  const input = document.querySelector('#search-page-input');
  if (input) input.value = q;

  const heading = document.querySelector('[data-search-heading]');

  let results = q ? FOSSSearch.run(q) : FOSSData.all();

  if (heading) {
    heading.textContent = q ? `Results for \u201C${q}\u201D` : 'Browse all resources';
  }

  const browse = new FOSSBrowse({
    getBase: () => results,
    mount: '[data-mount="results"]',
    countSel: '[data-search-count]',
    filtersSel: '.filters',
    sortSel: '#sort-select',
    facets: ['type', 'category', 'access', 'platforms', 'license'],
    pageSize: 15,
  });
  browse.init();

  const form = document.querySelector('#search-page-form');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const newQ = input.value.trim();
      const url = new URL(window.location.href);
      if (newQ) url.searchParams.set('q', newQ); else url.searchParams.delete('q');
      window.history.pushState({}, '', url);
      results = newQ ? FOSSSearch.run(newQ) : FOSSData.all();
      if (heading) heading.textContent = newQ ? `Results for \u201C${newQ}\u201D` : 'Browse all resources';
      browse.shown = browse.pageSize;
      browse.render();
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  if (document.body.dataset.page === 'search') initSearchPage();
});
