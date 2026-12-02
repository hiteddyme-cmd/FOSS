/* ==========================================================================
   FOSS — Browse / Filter Engine
   One reusable controller powers every listing page: builds facet
   checkboxes from the actual dataset, applies them, sorts, paginates.
   ========================================================================== */

class FOSSBrowse {
  /**
   * @param {Object} opts
   * @param {Function} opts.getBase - () => Resource[] the unfiltered candidate set
   * @param {string} opts.mount - selector for the results grid
   * @param {string} opts.countSel - selector for the "Found N resources" text
   * @param {string} opts.filtersSel - selector for the filter panel container
   * @param {string} opts.sortSel - selector for the sort <select>
   * @param {string[]} opts.facets - which facets to build: 'category' | 'access' | 'platforms' | 'license' | 'type'
   * @param {number} opts.pageSize
   */
  constructor(opts) {
    this.getBase = opts.getBase;
    this.mount = opts.mount;
    this.countSel = opts.countSel;
    this.filtersSel = opts.filtersSel;
    this.sortSel = opts.sortSel;
    this.facets = opts.facets || ['category', 'access', 'platforms', 'license'];
    this.pageSize = opts.pageSize || 12;
    this.shown = this.pageSize;
    this.active = {}; // facet -> Set of selected values
    this.facets.forEach(f => this.active[f] = new Set());
  }

  facetLabel(f) {
    return { category: 'Category', access: 'Access', platforms: 'Platform', license: 'License', type: 'Type' }[f] || f;
  }

  fieldFor(f) {
    return f; // resource field name matches facet key
  }

  buildFacetPanel() {
    const container = document.querySelector(this.filtersSel);
    if (!container) return;
    const base = this.getBase();
    let html = '';
    this.facets.forEach(f => {
      const field = this.fieldFor(f);
      const counts = {};
      base.forEach(r => {
        const v = r[field];
        if (Array.isArray(v)) v.forEach(x => counts[x] = (counts[x] || 0) + 1);
        else if (v) counts[v] = (counts[v] || 0) + 1;
      });
      const values = Object.keys(counts).sort((a, b) => counts[b] - counts[a]);
      if (!values.length) return;
      html += `<h4>${this.facetLabel(f)}</h4><div class="filter-group" data-facet="${f}">`;
      values.forEach(v => {
        html += `
          <label class="filter-check">
            <input type="checkbox" value="${escapeHtml(v)}" data-facet="${f}">
            ${escapeHtml(v)}
            <span class="count">${counts[v]}</span>
          </label>`;
      });
      html += `</div>`;
    });
    container.insertAdjacentHTML('beforeend', html);

    container.addEventListener('change', e => {
      const cb = e.target;
      if (cb.tagName !== 'INPUT') return;
      const f = cb.dataset.facet;
      if (cb.checked) this.active[f].add(cb.value);
      else this.active[f].delete(cb.value);
      this.shown = this.pageSize;
      this.render();
    });

    const clearBtn = container.querySelector('.clear-filters');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        this.facets.forEach(f => this.active[f].clear());
        container.querySelectorAll('input[type=checkbox]').forEach(cb => cb.checked = false);
        this.shown = this.pageSize;
        this.render();
      });
    }
  }

  applyFilters(list) {
    return list.filter(r => {
      return this.facets.every(f => {
        const set = this.active[f];
        if (!set.size) return true;
        const field = this.fieldFor(f);
        const v = r[field];
        if (Array.isArray(v)) return v.some(x => set.has(x));
        return set.has(v);
      });
    });
  }

  applySort(list) {
    const sortEl = document.querySelector(this.sortSel);
    const mode = sortEl ? sortEl.value : 'relevance';
    const arr = [...list];
    if (mode === 'name-asc') arr.sort((a, b) => a.name.localeCompare(b.name));
    else if (mode === 'name-desc') arr.sort((a, b) => b.name.localeCompare(a.name));
    else if (mode === 'newest') arr.sort((a, b) => new Date(b.addedDate || 0) - new Date(a.addedDate || 0));
    else if (mode === 'trending') arr.sort((a, b) => (a.trending || 999) - (b.trending || 999));
    return arr;
  }

  render() {
    const base = this.getBase();
    let list = this.applyFilters(base);
    list = this.applySort(list);

    const countEl = document.querySelector(this.countSel);
    if (countEl) countEl.innerHTML = `Found <strong>${list.length}</strong> resource${list.length === 1 ? '' : 's'}`;

    const visible = list.slice(0, this.shown);
    renderCards(visible, this.mount, 'Try removing a filter or searching a different term.');

    const loadMoreWrap = document.querySelector('[data-load-more-wrap]');
    if (loadMoreWrap) loadMoreWrap.style.display = list.length > this.shown ? 'block' : 'none';
  }

  init() {
    this.buildFacetPanel();
    if (this.sortSel) {
      const sortEl = document.querySelector(this.sortSel);
      sortEl && sortEl.addEventListener('change', () => this.render());
    }
    const loadMoreBtn = document.querySelector('[data-load-more]');
    if (loadMoreBtn) {
      loadMoreBtn.addEventListener('click', () => {
        this.shown += this.pageSize;
        this.render();
      });
    }
    // mobile filter toggle
    const toggle = document.querySelector('.filter-toggle-mobile');
    const panel = document.querySelector(this.filtersSel);
    if (toggle && panel) {
      toggle.addEventListener('click', () => panel.classList.toggle('open'));
      const closeBtn = document.createElement('button');
      closeBtn.className = 'icon-btn';
      closeBtn.style.cssText = 'position:sticky;top:0;float:right;margin-bottom:12px;';
      closeBtn.innerHTML = icon('close');
      closeBtn.setAttribute('aria-label', 'Close filters');
      closeBtn.addEventListener('click', () => panel.classList.remove('open'));
      panel.prepend(closeBtn);
    }
    this.render();
  }
}
